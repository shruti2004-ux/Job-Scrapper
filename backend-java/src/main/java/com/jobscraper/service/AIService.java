package com.jobscraper.service;

import com.jobscraper.model.Resume;
import com.jobscraper.model.User;
import com.jobscraper.repository.ResumeRepository;
import com.jobscraper.repository.UserRepository;
import org.apache.tika.Tika;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AIService {
    
    @Value("${openai.api-key:}")
    private String openaiApiKey;

    @Autowired
    private ResumeRepository resumeRepository;

    @Autowired
    private UserRepository userRepository;

    private final Tika tika = new Tika();
    
    public Map<String, Object> summarizeJobDescription(String jobDescription) {
        // Simplified implementation - in production, integrate with OpenAI
        Map<String, Object> result = new HashMap<>();
        result.put("summary", "AI-generated summary of job description. Key requirements and skills extracted.");
        result.put("key_requirements", List.of("Experience in relevant field", "Strong communication skills"));
        result.put("skills", List.of("Java", "Spring Boot", "PostgreSQL"));
        return result;
    }
    
    public Map<String, Object> matchResumeToJob(String resumeText, String jobDescription) {
        // Simplified implementation - in production, integrate with OpenAI
        Map<String, Object> result = new HashMap<>();
        result.put("match_score", 75.0);
        result.put("strengths", List.of("Relevant experience", "Matching skills"));
        result.put("improvements", List.of("Add more project details", "Highlight achievements"));
        result.put("courses", List.of(
                "Advanced Java & Spring Boot",
                "System Design Fundamentals",
                "Data Structures & Algorithms Refresher"
        ));
        return result;
    }

    /**
     * Analyze an already uploaded resume file for the current user against a job description.
     */
    public Map<String, Object> analyzeStoredResume(Long resumeId, String userEmail, String jobDescription) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Resume resume = resumeRepository.findById(resumeId)
                .orElseThrow(() -> new RuntimeException("Resume not found"));

        if (!resume.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You do not have access to this resume");
        }

        String resumeText = extractTextFromFile(resume.getFilePath());
        return matchResumeToJob(resumeText, jobDescription);
    }
    
    public Map<String, Object> recommendJobs(String userProfile, List<String> recentApplications, List<Long> availableJobIds) {
        // Simplified implementation
        Map<String, Object> result = new HashMap<>();
        result.put("job_ids", availableJobIds.subList(0, Math.min(10, availableJobIds.size())));
        result.put("reason", "Based on your profile and application history");
        return result;
    }

    private String extractTextFromFile(String filePath) {
        try {
            File file = new File(filePath);
            if (!file.exists()) {
                throw new RuntimeException("Resume file not found on disk");
            }
            return tika.parseToString(file);
        } catch (IOException e) {
            throw new RuntimeException("Failed to read resume file", e);
        } catch (Exception e) {
            throw new RuntimeException("Failed to extract text from resume", e);
        }
    }
}
