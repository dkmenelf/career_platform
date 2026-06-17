package com.careerplatform.backend.cv;

import com.careerplatform.backend.user.User;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/cv")
@RequiredArgsConstructor
public class CVController {

    private final CVService cvService;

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
}