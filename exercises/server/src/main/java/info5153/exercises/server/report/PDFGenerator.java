package info5153.exercises.server.report;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.math.BigDecimal;
import java.net.URL;
import java.text.NumberFormat;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.google.zxing.WriterException;
import com.itextpdf.io.font.constants.StandardFonts;
import com.itextpdf.io.image.ImageDataFactory;
import com.itextpdf.kernel.colors.ColorConstants;
import com.itextpdf.kernel.font.PdfFont;
import com.itextpdf.kernel.font.PdfFontFactory;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Cell;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.element.Image;
import com.itextpdf.layout.element.Table;
import com.itextpdf.layout.properties.HorizontalAlignment;
import com.itextpdf.layout.properties.TextAlignment;
import com.itextpdf.layout.properties.UnitValue;

import info5153.exercises.server.employee.Employee;
import info5153.exercises.server.employee.EmployeeRepository;
import info5153.exercises.server.expense.Expense;
import info5153.exercises.server.expense.ExpenseRepository;
import info5153.exercises.server.qr.QRCodeGenerator;

public final class PDFGenerator {

    private static final DateTimeFormatter DATE_FORMAT = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

    private PDFGenerator() {
    }

    public static ByteArrayInputStream generateReport(
            String id,
            EmployeeRepository employeeRepository,
            ExpenseRepository expenseRepository,
            ReportRepository reportRepository) throws IOException, WriterException {
        long reportId = Long.parseLong(id);
        Report report = reportRepository.findById(reportId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Report not found"));
        Employee employee = employeeRepository.findById(report.getEmployeeId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Report employee not found"));

        ByteArrayOutputStream output = new ByteArrayOutputStream();
        PdfWriter writer = new PdfWriter(output);
        PdfDocument pdf = new PdfDocument(writer);
        Document document = new Document(pdf);
        PdfFont font = PdfFontFactory.createFont(StandardFonts.HELVETICA);
        NumberFormat currency = NumberFormat.getCurrencyInstance(Locale.US);

        URL logoUrl = PDFGenerator.class.getResource("/static/images/logo.png");
        if (logoUrl == null) {
            throw new IOException("Report logo not found at /static/images/logo.png");
        }
        Image logo = new Image(ImageDataFactory.create(logoUrl))
                .setMaxHeight(64)
                .setHorizontalAlignment(HorizontalAlignment.CENTER);
        document.add(logo);

        String reportDate = report.getDate() == null ? "" : DATE_FORMAT.format(report.getDate());
        String summary = "Report ID #" + reportId + "\n";
        document.add(new Paragraph("Report ID #" + reportId)
                .setFont(font)
                .setFontSize(16)
                .simulateBold()
                .setTextAlignment(TextAlignment.CENTER));

        String employeeInfo = "Employee: " + employee.getFirstName() + " " + employee.getLastName()
                + " (" + employee.getEmail() + ")";
        summary += employeeInfo + "\n";
        document.add(new Paragraph(employeeInfo)
                .setFont(font)
                .setFontSize(12)
                .setTextAlignment(TextAlignment.CENTER));

        Table table = new Table(UnitValue.createPercentArray(new float[] { 1, 2, 4, 2 }))
                .useAllAvailableWidth();
        addCell(table, "ID", font, true, TextAlignment.CENTER);
        addCell(table, "Date Incurred", font, true, TextAlignment.CENTER);
        addCell(table, "Description", font, true, TextAlignment.CENTER);
        addCell(table, "Amount", font, true, TextAlignment.CENTER);

        BigDecimal total = BigDecimal.ZERO;
        for (ReportItem item : report.getItems()) {
            Expense expense = expenseRepository.findById(item.getExpenseId())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND, "Report expense not found"));
            total = total.add(expense.getAmount());

            addCell(table, Long.toString(expense.getId()), font, false, TextAlignment.CENTER);
            addCell(table, expense.getDate().toString(), font, false, TextAlignment.CENTER);
            addCell(table, expense.getDescription(), font, false, TextAlignment.LEFT);
            addCell(table, currency.format(expense.getAmount()), font, false, TextAlignment.RIGHT);
        }
        summary += currency.format(total) + "\n" + reportDate;

        Cell totalLabel = new Cell(1, 3)
                .add(new Paragraph("Total:").setFont(font).simulateBold())
                .setTextAlignment(TextAlignment.RIGHT);
        table.addCell(totalLabel);
        Cell totalValue = new Cell()
                .add(new Paragraph(currency.format(total)).setFont(font).simulateBold())
                .setTextAlignment(TextAlignment.RIGHT)
                .setBackgroundColor(ColorConstants.YELLOW);
        table.addCell(totalValue);
        document.add(table);

        if (!reportDate.isEmpty()) {
            document.add(new Paragraph(reportDate)
                    .setFont(font)
                    .setTextAlignment(TextAlignment.CENTER));
        }

        Image qrCode = new Image(ImageDataFactory.create(QRCodeGenerator.generateQRCode(summary)))
                .scaleAbsolute(128, 128)
                .setHorizontalAlignment(HorizontalAlignment.CENTER);
        document.add(qrCode);

        document.close();
        return new ByteArrayInputStream(output.toByteArray());
    }

    private static void addCell(
            Table table,
            String value,
            PdfFont font,
            boolean bold,
            TextAlignment alignment) {
        Paragraph paragraph = new Paragraph(value).setFont(font).setFontSize(12);
        if (bold) {
            paragraph.simulateBold();
        }
        table.addCell(new Cell().add(paragraph).setTextAlignment(alignment));
    }
}
