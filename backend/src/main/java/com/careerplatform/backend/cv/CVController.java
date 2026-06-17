package com.careerplatform.backend.cv;

import com.careerplatform.backend.user.User;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.careerplatform.backend.ai.OllamaService;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/cv")
@RequiredArgsConstructor
public class CVController {

    private final CVService cvService;
    private final OllamaService ollamaService;

    @PostMapping("/upload")
    public ResponseEntity<CV> uploadCV(
            @RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal User user
    ) throws IOException {
        CV cv = cvService.uploadCV(file, user);
        return ResponseEntity.ok(cv);
    }

    @GetMapping("/my-cvs")
    public ResponseEntity<List<CV>> getMyCVs(
            @AuthenticationPrincipal User user
    ) {
        List<CV> cvs = cvService.getUserCVs(user.getId());
        return ResponseEntity.ok(cvs);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CV> getCVById(@PathVariable String id) {
        return ResponseEntity.ok(cvService.getCVById(id));
    }
    @PostMapping("/{id}/analyze")
public ResponseEntity<String> analyzeCV(
        @PathVariable String id,
        @AuthenticationPrincipal User user
) {
    CV cv = cvService.getCVById(id);
    String analysis = ollamaService.analyzeCV(cv.getParsedText());
    return ResponseEntity.ok(analysis);
}
}