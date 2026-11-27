package info5153.case_study.server;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;
import javax.imageio.ImageIO;
import java.util.List;

import com.google.zxing.BinaryBitmap;
import com.google.zxing.MultiFormatReader;
import com.google.zxing.client.j2se.BufferedImageLuminanceSource;
import com.google.zxing.common.HybridBinarizer;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import info5153.case_study.server.po.PurchaseOrder;
import info5153.case_study.server.po.PurchaseOrderDAO;
import info5153.case_study.server.po.PurchaseOrderLineItem;
import info5153.case_study.server.po.PurchaseOrderPDFGenerator;
import info5153.case_study.server.po.PurchaseOrderRepository;
import info5153.case_study.server.product.Product;
import info5153.case_study.server.product.ProductRepository;
import info5153.case_study.server.vendor.VendorRepository;
import info5153.case_study.server.qr.QRCodeGenerator;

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

	@Autowired
	private QRCodeGenerator qrCodeGenerator;

	@Test
	void contextLoads() {
	}

	@Test
	@Transactional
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

	@Test
	@Transactional
	void updatesInventoryAndAddsReorderQuantityAtReorderPoint() {
		Product product = productRepository.findById("P-01").orElseThrow();
		product.setRop(2);
		product.setEoq(10);
		product.setQoh(5);
		product.setQoo(1);
		productRepository.save(product);

		createPurchaseOrder("P-01", 1);
		product = productRepository.findById("P-01").orElseThrow();
		assertEquals(4, product.getQoh());
		assertEquals(1, product.getQoo());

		createPurchaseOrder("P-01", 2);
		product = productRepository.findById("P-01").orElseThrow();
		assertEquals(2, product.getQoh());
		assertEquals(11, product.getQoo());

		createPurchaseOrder("P-01", 3);
		product = productRepository.findById("P-01").orElseThrow();
		assertEquals(0, product.getQoh());
		assertEquals(21, product.getQoo());
	}

	private void createPurchaseOrder(String productId, int quantity) {
		PurchaseOrderLineItem item = new PurchaseOrderLineItem();
		item.setProductId(productId);
		item.setQuantity(quantity);

		PurchaseOrder order = new PurchaseOrder();
		order.setVendorId(4);
		order.setItems(List.of(item));
		purchaseOrderDAO.create(order);
	}

	@Test
	void generatesDecodableQRCode() throws Exception {
		byte[] png = qrCodeGenerator.generateQRCode("purchase-order-summary");
		BufferedImage image = ImageIO.read(new ByteArrayInputStream(png));
		String decoded = new MultiFormatReader()
				.decode(new BinaryBitmap(new HybridBinarizer(new BufferedImageLuminanceSource(image))))
				.getText();
		assertEquals("purchase-order-summary", decoded);
	}
}
