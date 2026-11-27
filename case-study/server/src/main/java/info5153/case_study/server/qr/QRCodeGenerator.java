package info5153.case_study.server.qr;

import java.io.ByteArrayOutputStream;
import java.io.IOException;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.MultiFormatWriter;
import com.google.zxing.WriterException;
import com.google.zxing.client.j2se.MatrixToImageConfig;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.google.zxing.common.BitMatrix;

import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;

@Component
public class QRCodeGenerator {

    public QRCodeGenerator() {
    }

    public static byte[] generateQRCode(String content) throws WriterException, IOException {
        BitMatrix matrix = new MultiFormatWriter().encode(content, BarcodeFormat.QR_CODE, 256, 256);
        ByteArrayOutputStream output = new ByteArrayOutputStream();
        MatrixToImageWriter.writeToStream(
                matrix, MediaType.IMAGE_PNG.getSubtype(), output, new MatrixToImageConfig());
        return output.toByteArray();
    }
}
