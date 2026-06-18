package com.careerplatform.backend.admin;

import com.careerplatform.backend.cv.CV;
import com.careerplatform.backend.cv.CVRepository;
import com.careerplatform.backend.user.User;
import com.careerplatform.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final UserRepository userRepository;
    private final CVRepository cvRepository;

    @GetMapping("/users")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @GetMapping("/cvs")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<CV>> getAllCVs() {
        return ResponseEntity.ok(cvRepository.findAll());
    }

    @GetMapping("/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AdminStats> getStats() {
        long userCount = userRepository.count();
        long cvCount = cvRepository.count();
        return ResponseEntity.ok(new AdminStats(userCount, cvCount));
    }

    record AdminStats(long totalUsers, long totalCVs) {}
}