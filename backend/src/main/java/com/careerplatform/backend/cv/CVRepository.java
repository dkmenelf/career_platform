package com.careerplatform.backend.cv;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CVRepository extends JpaRepository<CV, String> {
    List<CV> findByUserId(String userId);
}