package info5153.case_study.server;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import info5153.case_study.server.po.PurchaseOrder;
import info5153.case_study.server.po.PurchaseOrderDAO;
import info5153.case_study.server.po.PurchaseOrderLineItem;
import info5153.case_study.server.po.PurchaseOrderPDFGenerator;
import info5153.case_study.server.po.PurchaseOrderRepository;
import info5153.case_study.server.product.ProductRepository;
import info5153.case_study.server.vendor.VendorRepository;

@SpringBootTest
class ServerApplicationTests {

	@Autowired
	private PurchaseOrderDAO purchaseOrderDAO;

	@Autowired
	private PurchaseOrderRepository purchaseOrderRepository;

	@Autowired
	private VendorRepository vendorRepository;

	@Autowired
	private ProductRepository productRepository;

	@Test
	void contextLoads() {
	}

	@Test
	void createsPurchaseOrderWithLineItems() throws Exception {
		PurchaseOrderLineItem firstItem = new PurchaseOrderLineItem();
		firstItem.setProductId("P-01");
		firstItem.setQuantity(10);
		PurchaseOrderLineItem secondItem = new PurchaseOrderLineItem();
		secondItem.setProductId("P-02");
		secondItem.setQuantity(5);

		PurchaseOrder purchaseOrder = new PurchaseOrder();
		purchaseOrder.setVendorId(4);
		purchaseOrder.setItems(List.of(firstItem, secondItem));

		PurchaseOrder created = purchaseOrderDAO.create(purchaseOrder);

		assertTrue(created.getID() > 0);
		assertEquals(4, created.getVendorId());
		assertEquals(2, created.getItems().size());
		assertTrue(created.getItems().stream().allMatch(item -> item.getPoId() == created.getID()));
		assertTrue(created.getItems().stream().allMatch(item -> item.getID() > 0));
		assertNotNull(created.getDate());
		assertTrue(purchaseOrderRepository.findByVendorId(4).stream()
				.anyMatch(order -> order.getID() == created.getID()));

		ByteArrayInputStream pdf = PurchaseOrderPDFGenerator.generatePurchaseOrder(
				created.getID(), purchaseOrderRepository, vendorRepository, productRepository);
		assertEquals("%PDF-", new String(pdf.readNBytes(5), StandardCharsets.US_ASCII));
	}
}
