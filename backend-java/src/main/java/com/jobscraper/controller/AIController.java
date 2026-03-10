package com.jobscraper.controller;

import com.jobscraper.service.AIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "*")
public class AIController {
    
    @Autowired
    private AIService aiService;
    
    @PostMapping("/job-summary")
    public ResponseEntity<Map<String, Object>> getJobSummary(
            @RequestBody JobSummaryRequest request,
            Authentication authentication) {
        return ResponseEntity.ok(aiService.summarizeJobDescription(request.getJobDescription()));
    }
    
    @PostMapping("/resume-match")
    public ResponseEntity<Map<String, Object>> getResumeMatch(
            @RequestBody ResumeMatchRequest request,
            Authentication authentication) {
        return ResponseEntity.ok(aiService.matchResumeToJob(request.getResumeText(), request.getJobDescription()));
    }

    @PostMapping("/resume-match/stored")
    public ResponseEntity<Map<String, Object>> getStoredResumeMatch(
            @RequestBody StoredResumeMatchRequest request,
            Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(aiService.analyzeStoredResume(request.getResumeId(), email, request.getJobDescription()));
    }
    
    public static class JobSummaryRequest {
        private String jobDescription;
        public String getJobDescription() { return jobDescription; }
        public void setJobDescription(String jobDescription) { this.jobDescription = jobDescription; }
    }
    
    public static class ResumeMatchRequest {
        private String resumeText;
        private String jobDescription;
        public String getResumeText() { return resumeText; }
        public void setResumeText(String resumeText) { this.resumeText = resumeText; }
        public String getJobDescription() { return jobDescription; }
        public void setJobDescription(String jobDescription) { this.jobDescription = jobDescription; }
    }

    public static class StoredResumeMatchRequest {
        private Long resumeId;
        private String jobDescription;
        public Long getResumeId() { return resumeId; }
        public void setResumeId(Long resumeId) { this.resumeId = resumeId; }
        public String getJobDescription() { return jobDescription; }
        public void setJobDescription(String jobDescription) { this.jobDescription = jobDescription; }
    }
}
