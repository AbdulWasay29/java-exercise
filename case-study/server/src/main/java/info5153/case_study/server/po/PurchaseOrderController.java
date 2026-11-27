package info5153.case_study.server.po;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin
@RestController
public class PurchaseOrderController {

    private final PurchaseOrderDAO purchaseOrderDAO;
    private final PurchaseOrderRepository purchaseOrderRepository;

    public PurchaseOrderController(
            PurchaseOrderDAO purchaseOrderDAO,
            PurchaseOrderRepository purchaseOrderRepository) {
        this.purchaseOrderDAO = purchaseOrderDAO;
        this.purchaseOrderRepository = purchaseOrderRepository;
    }

    @GetMapping("/api/purchase-orders/{vendorId}")
    public ResponseEntity<Iterable<PurchaseOrder>> findByVendorId(@PathVariable long vendorId) {
        return new ResponseEntity<>(purchaseOrderRepository.findByVendorId(vendorId), HttpStatus.OK);
    }

    @PostMapping("/api/purchase-orders")
    public ResponseEntity<PurchaseOrder> addOne(@RequestBody PurchaseOrder purchaseOrder) {
        return new ResponseEntity<>(purchaseOrderDAO.create(purchaseOrder), HttpStatus.OK);
    }
}
