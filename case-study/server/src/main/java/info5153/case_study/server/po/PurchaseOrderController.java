package info5153.case_study.server.po;

import java.io.ByteArrayInputStream;
import java.io.IOException;

import info5153.case_study.server.product.ProductRepository;
import info5153.case_study.server.vendor.VendorRepository;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.google.zxing.WriterException;

@CrossOrigin
@RestController
public class PurchaseOrderController {

    private final PurchaseOrderDAO purchaseOrderDAO;
    private final PurchaseOrderRepository purchaseOrderRepository;
    private final VendorRepository vendorRepository;
    private final ProductRepository productRepository;

    public PurchaseOrderController(
            PurchaseOrderDAO purchaseOrderDAO,
            PurchaseOrderRepository purchaseOrderRepository,
            VendorRepository vendorRepository,
            ProductRepository productRepository) {
        this.purchaseOrderDAO = purchaseOrderDAO;
        this.purchaseOrderRepository = purchaseOrderRepository;
        this.vendorRepository = vendorRepository;
        this.productRepository = productRepository;
    }

    @GetMapping("/api/purchase-orders/{vendorId}")
    public ResponseEntity<Iterable<PurchaseOrder>> findByVendorId(@PathVariable long vendorId) {
        return new ResponseEntity<>(purchaseOrderRepository.findByVendorId(vendorId), HttpStatus.OK);
    }

    @PostMapping("/api/purchase-orders")
    public ResponseEntity<PurchaseOrder> addOne(@RequestBody PurchaseOrder purchaseOrder) {
        return new ResponseEntity<>(purchaseOrderDAO.create(purchaseOrder), HttpStatus.OK);
    }

    @GetMapping(value = "/api/purchase-orders/pdf/{id}", produces = MediaType.APPLICATION_PDF_VALUE)
    public ResponseEntity<InputStreamResource> purchaseOrderPDF(@PathVariable Long id)
            throws IOException, WriterException {
        ByteArrayInputStream pdf = PurchaseOrderPDFGenerator.generatePurchaseOrder(
                id, purchaseOrderRepository, vendorRepository, productRepository);
        HttpHeaders headers = new HttpHeaders();
        headers.setContentDisposition(ContentDisposition.inline().filename("purchase_order_" + id + ".pdf").build());

        return ResponseEntity.ok()
                .headers(headers)
                .contentType(MediaType.APPLICATION_PDF)
                .body(new InputStreamResource(pdf));
    }
}
