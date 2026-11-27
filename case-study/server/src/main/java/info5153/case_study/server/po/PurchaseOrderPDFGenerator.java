package info5153.case_study.server.po;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.math.BigDecimal;
import java.text.NumberFormat;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.itextpdf.io.font.constants.StandardFonts;
import com.itextpdf.kernel.colors.ColorConstants;
import com.itextpdf.kernel.font.PdfFont;
import com.itextpdf.kernel.font.PdfFontFactory;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Cell;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.element.Table;
import com.itextpdf.layout.properties.TextAlignment;
import com.itextpdf.layout.properties.UnitValue;

import info5153.case_study.server.product.Product;
import info5153.case_study.server.product.ProductRepository;
import info5153.case_study.server.vendor.Vendor;
import info5153.case_study.server.vendor.VendorRepository;

public final class PurchaseOrderPDFGenerator {

    private static final BigDecimal TAX_RATE = new BigDecimal("0.13");
    private static final DateTimeFormatter DATE_FORMAT = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

    private PurchaseOrderPDFGenerator() {
    }

    public static ByteArrayInputStream generatePurchaseOrder(
            long id,
            PurchaseOrderRepository purchaseOrderRepository,
            VendorRepository vendorRepository,
            ProductRepository productRepository) throws IOException {
        PurchaseOrder order = purchaseOrderRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Purchase order not found"));
        Vendor vendor = vendorRepository.findById(order.getVendorId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Purchase order vendor not found"));

        ByteArrayOutputStream output = new ByteArrayOutputStream();
        PdfWriter writer = new PdfWriter(output);
        PdfDocument pdf = new PdfDocument(writer);
        Document document = new Document(pdf);
        PdfFont font = PdfFontFactory.createFont(StandardFonts.HELVETICA);
        NumberFormat currency = NumberFormat.getCurrencyInstance(Locale.US);

        document.add(new Paragraph("Purchase Order #" + id)
                .setFont(font)
                .setFontSize(16)
                .simulateBold()
                .setTextAlignment(TextAlignment.CENTER));
        document.add(new Paragraph("Vendor: " + vendor.getName() + " (" + vendor.getType() + ")")
                .setFont(font)
                .setFontSize(12)
                .setTextAlignment(TextAlignment.CENTER));
        document.add(new Paragraph(String.format("%s, %s, %s %s",
                vendor.getAddress(), vendor.getCity(), vendor.getProvince(), vendor.getPostalCode()))
                .setFont(font)
                .setFontSize(10)
                .setTextAlignment(TextAlignment.CENTER));

        Table table = new Table(UnitValue.createPercentArray(new float[] { 3, 2, 2 }))
                .useAllAvailableWidth();
        addCell(table, "Product ID", font, true, TextAlignment.CENTER);
        addCell(table, "Quantity", font, true, TextAlignment.CENTER);
        addCell(table, "Cost", font, true, TextAlignment.CENTER);

        BigDecimal subtotal = BigDecimal.ZERO;
        for (PurchaseOrderLineItem item : order.getItems()) {
            Product product = productRepository.findById(item.getProductId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Purchase order product not found"));
            BigDecimal lineTotal = product.getCost().multiply(BigDecimal.valueOf(item.getQuantity()));
            subtotal = subtotal.add(lineTotal);

            addCell(table, item.getProductId(), font, false, TextAlignment.CENTER);
            addCell(table, Integer.toString(item.getQuantity()), font, false, TextAlignment.CENTER);
            addCell(table, currency.format(lineTotal), font, false, TextAlignment.RIGHT);
        }

        BigDecimal tax = subtotal.multiply(TAX_RATE);
        BigDecimal total = subtotal.add(tax);
        addCell(table, "", font, false, TextAlignment.LEFT);
        addCell(table, "Subtotal", font, false, TextAlignment.RIGHT);
        addCell(table, currency.format(subtotal), font, false, TextAlignment.RIGHT);
        addCell(table, "", font, false, TextAlignment.LEFT);
        addCell(table, "Tax (13%)", font, false, TextAlignment.RIGHT);
        addCell(table, currency.format(tax), font, false, TextAlignment.RIGHT);
        Cell totalLabel = new Cell(1, 2)
                .add(new Paragraph("Total").setFont(font).simulateBold())
                .setTextAlignment(TextAlignment.RIGHT);
        table.addCell(totalLabel);
        table.addCell(new Cell()
                .add(new Paragraph(currency.format(total)).setFont(font).simulateBold())
                .setTextAlignment(TextAlignment.RIGHT)
                .setBackgroundColor(ColorConstants.YELLOW));
        document.add(table);

        if (order.getDate() != null) {
            document.add(new Paragraph(DATE_FORMAT.format(order.getDate()))
                    .setFont(font)
                    .setTextAlignment(TextAlignment.CENTER));
        }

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
