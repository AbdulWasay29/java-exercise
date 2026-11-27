package info5153.case_study.server.po;

import java.time.LocalDateTime;

import info5153.case_study.server.product.Product;
import info5153.case_study.server.product.ProductRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

@Component
public class PurchaseOrderDAO {

    private final ProductRepository productRepository;

    public PurchaseOrderDAO(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @PersistenceContext
    private EntityManager entityManager;

    @Transactional
    public PurchaseOrder create(PurchaseOrder purchaseOrder) {
        purchaseOrder.setDate(LocalDateTime.now());
        entityManager.persist(purchaseOrder);

        for (PurchaseOrderLineItem item : purchaseOrder.getItems()) {
            if (item.getQuantity() < 0) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Product quantity cannot be negative");
            }

            item.setPoId(purchaseOrder.getID());
            entityManager.persist(item);

            Product product = productRepository.findById(item.getProductId())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND, "Purchase order product not found"));
            product.setQoh(Math.max(0, product.getQoh() - item.getQuantity()));
            if (product.getQoh() <= product.getRop()) {
                product.setQoo(product.getQoo() + product.getEoq());
            }
            productRepository.save(product);
        }

        entityManager.flush();
        entityManager.refresh(purchaseOrder);
        return purchaseOrder;
    }
}
