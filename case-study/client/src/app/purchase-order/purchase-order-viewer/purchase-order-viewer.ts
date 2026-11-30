import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { Product } from '@app/product/product';
import { ProductService } from '@app/product/product.service';
import { Vendor } from '@app/vendor/vendor';
import { VendorService } from '@app/vendor/vendor.service';
import { PurchaseOrder } from '../purchase-order';
import { PurchaseOrderLineItem } from '../purchase-order-line-item';
import { PurchaseOrderService } from '../purchase-order.service';

const TAX_RATE = 0.13;

@Component({
  selector: 'app-purchase-order-viewer',
  imports: [
    CurrencyPipe,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatOptionModule,
    MatSelectModule,
    MatTableModule
  ],
  templateUrl: './purchase-order-viewer.html',
  styleUrl: './purchase-order-viewer.scss'
})
export class PurchaseOrderViewer implements OnInit {
  readonly vendors = signal<Vendor[]>([]);
  readonly purchaseOrders = signal<PurchaseOrder[]>([]);
  readonly products = signal<Product[]>([]);
  readonly selectedOrder = signal<PurchaseOrder | null>(null);
  readonly tableColumns = ['product', 'quantity', 'cost', 'lineTotal'];
  errorMessage = '';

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
    this.productService.getAll().subscribe({
      next: (products) => this.products.set(products),
      error: (error: Error) => {
        this.errorMessage = `Unable to load products: ${error.message}`;
      }
    });
  }

  onVendorChange(selection: MatSelectChange): void {
    const vendorId = Number(selection.value);
    this.purchaseOrders.set([]);
    this.selectedOrder.set(null);
    this.errorMessage = '';

    if (!Number.isInteger(vendorId) || vendorId <= 0) {
      return;
    }

    this.purchaseOrderService.getAllByVendorId(vendorId).subscribe({
      next: (purchaseOrders) => this.purchaseOrders.set(purchaseOrders),
      error: (error: Error) => {
        this.errorMessage = `Unable to load this vendor's purchase orders: ${error.message}`;
      }
    });
  }

  onOrderChange(selection: MatSelectChange): void {
    const orderId = Number(selection.value);
    const order = this.purchaseOrders().find(
      (purchaseOrder) => (purchaseOrder.id ?? purchaseOrder.ID) === orderId
    );
    this.selectedOrder.set(order ?? null);
  }

  productFor(productId: string): Product | undefined {
    return this.products().find((product) => product.id === productId);
  }

  lineTotal(item: PurchaseOrderLineItem): number {
    return (this.productFor(item.productId)?.cost ?? 0) * item.quantity;
  }

  subtotal(): number {
    return this.selectedOrder()?.items.reduce((sum, item) => sum + this.lineTotal(item), 0) ?? 0;
  }

  tax(): number {
    return this.subtotal() * TAX_RATE;
  }

  total(): number {
    return this.subtotal() + this.tax();
  }

  displayDate(date: string): string {
    return new Date(date.replace('@', 'T')).toLocaleString();
  }

  orderId(order: PurchaseOrder): number {
    return order.id ?? order.ID ?? 0;
  }

  viewPDF(): void {
    const order = this.selectedOrder();
    if (order) {
      window.open(`${this.purchaseOrderService.apiURL()}/purchase-orders/pdf/${this.orderId(order)}`, '_blank');
    }
  }
}
