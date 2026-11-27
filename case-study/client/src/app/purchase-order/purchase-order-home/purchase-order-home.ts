import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { finalize, Subscription } from 'rxjs';
import { Product } from '@app/product/product';
import { ProductService } from '@app/product/product.service';
import { Vendor } from '@app/vendor/vendor';
import { VendorService } from '@app/vendor/vendor.service';
import { PurchaseOrderLineItem } from '@app/purchase-order/purchase-order-line-item';
import { PurchaseOrder } from '@app/purchase-order/purchase-order';
import { PurchaseOrderService } from '@app/purchase-order/purchase-order.service';

const TAX_RATE = 0.13;

@Component({
  selector: 'app-purchase-order-home',
  imports: [
    CurrencyPipe,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTableModule
  ],
  templateUrl: './purchase-order-home.html',
  styleUrl: './purchase-order-home.scss'
})
export class PurchaseOrderHome implements OnInit {
  readonly vendors = signal<Vendor[]>([]);
  readonly vendorProducts = signal<Product[]>([]);
  readonly purchaseOrderTable = new MatTableDataSource<PurchaseOrderLineItem>();
  readonly tableColumns = ['product', 'quantity', 'cost', 'lineTotal'];
  selectedVendorId: number | null = null;
  selectedProductId = '';
  quantity = 1;
  productsLoading = false;
  submitting = false;
  errorMessage = '';
  successMessage = '';
  createdOrderId: number | null = null;
  createdOrderDate = '';
  private productsRequest?: Subscription;

  constructor(
    private readonly vendorService: VendorService,
    private readonly productService: ProductService,
    private readonly purchaseOrderService: PurchaseOrderService
  ) {}

  ngOnInit(): void {
    this.vendorService.getAll().subscribe({
      next: (vendors) => this.vendors.set(vendors),
      error: (error: Error) => {
        this.errorMessage = `Unable to load vendors: ${error.message}`;
      }
    });
  }

  onVendorChange(vendorId: number | null): void {
    this.selectedVendorId = vendorId;
    this.vendorProducts.set([]);
    this.purchaseOrderTable.data = [];
    this.productsRequest?.unsubscribe();
    this.productsLoading = false;
    this.selectedProductId = '';
    this.quantity = 1;
    this.successMessage = '';
    this.createdOrderId = null;
    this.createdOrderDate = '';
    this.errorMessage = '';

    if (vendorId === null) {
      return;
    }

    this.productsLoading = true;
    this.productsRequest = this.productService
      .getByVendorId(vendorId)
      .pipe(finalize(() => (this.productsLoading = false)))
      .subscribe({
        next: (products) => this.vendorProducts.set(products),
        error: (error: Error) => {
          this.errorMessage = `Unable to load this vendor's products: ${error.message}`;
        }
      });
  }

  updateLineItem(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.selectedVendorId === null) {
      this.errorMessage = 'Select a vendor before adding products.';
      return;
    }

    const product = this.vendorProducts().find((item) => item.id === this.selectedProductId);
    if (!product) {
      this.errorMessage = 'Select a product from the selected vendor.';
      return;
    }

    if (!Number.isInteger(this.quantity) || this.quantity < 0) {
      this.errorMessage = 'Quantity must be a whole number greater than or equal to 0.';
      return;
    }

    const items = this.purchaseOrderTable.data.filter((item) => item.productId !== product.id);
    if (this.quantity > 0) {
      items.push({ id: 0, poId: 0, productId: product.id, quantity: this.quantity });
    }
    this.purchaseOrderTable.data = items;
    this.selectedProductId = '';
    this.quantity = 1;
  }

  productFor(productId: string): Product | undefined {
    return this.vendorProducts().find((product) => product.id === productId);
  }

  subtotal(): number {
    return this.purchaseOrderTable.data.reduce((sum, item) => {
      return sum + (this.productFor(item.productId)?.cost ?? 0) * item.quantity;
    }, 0);
  }

  tax(): number {
    return this.subtotal() * TAX_RATE;
  }

  total(): number {
    return this.subtotal() + this.tax();
  }

  completePurchaseOrder(): void {
    if (this.selectedVendorId === null || this.purchaseOrderTable.data.length === 0) {
      this.errorMessage = 'Select a vendor and add at least one product.';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';
    this.createdOrderId = null;
    this.createdOrderDate = '';
    this.submitting = true;

    const purchaseOrder: PurchaseOrder = {
      id: 0,
      vendorId: this.selectedVendorId,
      items: this.purchaseOrderTable.data.map((item) => ({ ...item, id: 0, poId: 0 })),
      date: this.currentDate()
    };

    this.purchaseOrderService.create(purchaseOrder).subscribe({
      next: (created) => {
        const id = created.id ?? created.ID;
        if (id === undefined || id === null || !created.date) {
          this.errorMessage = 'The server created the purchase order but did not return its ID and creation date.';
          return;
        }

        this.createdOrderId = id;
        this.createdOrderDate = this.displayDate(created.date);
        this.successMessage = 'Purchase order created successfully.';
        this.clearPurchaseOrder();
      },
      error: (error: Error) => {
        this.errorMessage = `Unable to create the purchase order: ${error.message}`;
        this.submitting = false;
      },
      complete: () => {
        this.submitting = false;
      }
    });
  }

  private clearPurchaseOrder(): void {
    this.selectedVendorId = null;
    this.selectedProductId = '';
    this.quantity = 1;
    this.vendorProducts.set([]);
    this.purchaseOrderTable.data = [];
  }

  viewPDF(): void {
    if (this.createdOrderId === null) {
      return;
    }
    window.open(`${this.purchaseOrderService.apiURL()}/purchase-orders/pdf/${this.createdOrderId}`, '_blank');
  }

  private currentDate(): string {
    const now = new Date();
    const pad = (value: number) => String(value).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}@${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  }

  private displayDate(date: string): string {
    return new Date(date.replace('@', 'T')).toLocaleString();
  }
}
