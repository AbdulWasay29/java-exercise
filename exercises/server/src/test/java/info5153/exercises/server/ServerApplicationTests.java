package info5153.exercises.server;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;
import java.awt.image.BufferedImage;
import javax.imageio.ImageIO;
import java.util.List;

import com.google.zxing.BinaryBitmap;
import com.google.zxing.MultiFormatReader;
import com.google.zxing.client.j2se.BufferedImageLuminanceSource;
import com.google.zxing.common.HybridBinarizer;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import info5153.exercises.server.report.Report;
import info5153.exercises.server.report.ReportDAO;
import info5153.exercises.server.report.ReportItem;
import info5153.exercises.server.report.PDFGenerator;
import info5153.exercises.server.report.ReportRepository;
import info5153.exercises.server.employee.EmployeeRepository;
import info5153.exercises.server.expense.Expense;
import info5153.exercises.server.expense.ExpenseRepository;
import info5153.exercises.server.qr.QRCodeGenerator;

@SpringBootTest
class ServerApplicationTests {

	@Autowired
	private ReportDAO reportDAO;

	@Autowired
	private ExpenseRepository expenseRepository;

	@Autowired
	private EmployeeRepository employeeRepository;

	@Autowired
	private ReportRepository reportRepository;

	@Test
	void contextLoads() {
	}

	@Test
	void createsExpenseReportWithItems() {
		ReportItem firstItem = new ReportItem();
		firstItem.setExpenseId(1);
		ReportItem secondItem = new ReportItem();
		secondItem.setExpenseId(2);

		Report report = new Report();
		report.setEmployeeId(6);
		report.setItems(List.of(firstItem, secondItem));

		Report created = reportDAO.create(report);

		assertTrue(created.getId() > 0);
		assertEquals(6, created.getEmployeeId());
		assertEquals(2, created.getItems().size());
		assertTrue(created.getItems().stream().allMatch(item -> item.getReportId() == created.getId()));
		assertTrue(created.getItems().stream().allMatch(item -> item.getId() > 0));
		assertNotNull(created.getDate());
	}

	@Test
	void findsExpensesByEmployeeId() {
		List<Expense> employeeExpenses = expenseRepository.findByEmployeeId(1L);

		assertEquals(3, employeeExpenses.size());
		assertTrue(employeeExpenses.stream().allMatch(expense -> expense.getEmployeeId() == 1));
	}

	@Test
	void generatesPdfForReport() throws Exception {
		ReportItem item = new ReportItem();
		item.setExpenseId(6);

		Report report = new Report();
		report.setEmployeeId(6);
		report.setItems(List.of(item));
		Report created = reportDAO.create(report);

		ByteArrayInputStream pdf = PDFGenerator.generateReport(
				Long.toString(created.getId()), employeeRepository, expenseRepository, reportRepository);
		byte[] header = pdf.readNBytes(5);

		assertEquals("%PDF-", new String(header, StandardCharsets.US_ASCII));
	}

	@Test
	void generatesDecodableQRCode() throws Exception {
		byte[] png = QRCodeGenerator.generateQRCode("abcdef");
		BufferedImage image = ImageIO.read(new ByteArrayInputStream(png));
		String decoded = new MultiFormatReader()
				.decode(new BinaryBitmap(new HybridBinarizer(new BufferedImageLuminanceSource(image))))
				.getText();

		assertEquals("abcdef", decoded);
	}

}
