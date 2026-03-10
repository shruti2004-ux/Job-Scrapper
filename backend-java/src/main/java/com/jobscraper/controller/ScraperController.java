package com.jobscraper.controller;

import com.jobscraper.model.Job;
import com.jobscraper.service.ScraperService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/scraper")
@CrossOrigin(origins = "*")
public class ScraperController {
    
    @Autowired
    private ScraperService scraperService;
    
    @PostMapping("/scrape")
    public ResponseEntity<List<Job>> scrapeJobs(
            @RequestBody ScrapeRequest request,
            Authentication authentication) {
        List<Job> jobs = scraperService.scrapeJobs(
            request.getKeyword(),
            request.getLocation(),
            request.getPlatforms()
        );
        return ResponseEntity.ok(jobs);
    }
    
    public static class ScrapeRequest {
        private String keyword;
        private String location;
        private List<String> platforms;
        
        public String getKeyword() { return keyword; }
        public void setKeyword(String keyword) { this.keyword = keyword; }
        public String getLocation() { return location; }
        public void setLocation(String location) { this.location = location; }
        public List<String> getPlatforms() { return platforms; }
        public void setPlatforms(List<String> platforms) { this.platforms = platforms; }
    }
}
