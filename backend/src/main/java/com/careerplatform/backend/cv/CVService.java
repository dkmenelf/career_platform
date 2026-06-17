package com.careerplatform.backend.cv;

import com.careerplatform.backend.user.User;
import lombok.RequiredArgsConstructor;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import org.apache.pdfbox.Loader;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CVService {

    private final CVRepository cvRepository;

    // Dosyaların kaydedileceği klasör
    private static final String UPLOAD_DIR = "uploads/cvs/";

    public CV uploadCV(MultipartFile file, User user) throws IOException {

        // 1. Sadece PDF kabul et
        if (!file.getContentType().equals("application/pdf")) {
            throw new RuntimeException("Sadece PDF dosyası yükleyebilirsiniz");
        }

        // 2. uploads/cvs/ klasörünü oluştur (yoksa)
        Path uploadPath = Paths.get(UPLOAD_DIR);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        // 3. Dosyayı benzersiz isimle kaydet
        String uniqueFileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path filePath = uploadPath.resolve(uniqueFileName);
        Files.copy(file.getInputStream(), filePath);

        // 4. PDFBox ile metni çıkar
        String parsedText = extractTextFromPDF(filePath.toFile());

        // 5. Veritabanına kaydet
        CV cv = CV.builder()
                .user(user)
                .fileName(file.getOriginalFilename())
                .filePath(filePath.toString())
                .parsedText(parsedText)
                .build();

        return cvRepository.save(cv);
    }

private String extractTextFromPDF(File file) throws IOException {
    try (PDDocument document = Loader.loadPDF(file)) {
        PDFTextStripper stripper = new PDFTextStripper();
        return stripper.getText(document);
    }
}

    public List<CV> getUserCVs(String userId) {
        return cvRepository.findByUserId(userId);
    }

    public CV getCVById(String cvId) {
        return cvRepository.findById(cvId)
                .orElseThrow(() -> new RuntimeException("CV bulunamadı"));
    }
}