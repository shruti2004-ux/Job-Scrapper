package com.jobscraper.service;

import com.jobscraper.model.Job;
import com.jobscraper.scraper.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ScraperService {
    
    @Autowired
    private JobService jobService;
    
    @Autowired
    private LinkedInScraper linkedInScraper;
    
    @Autowired
    private NaukriScraper naukriScraper;
    
    @Autowired
    private InternshalaScraper internshalaScraper;
    
    @Autowired
    private UnstopScraper unstopScraper;
    
    public List<Job> scrapeJobs(String keyword, String location, List<String> platforms) {
        List<Job> allJobs = new ArrayList<>();
        
        if (platforms == null || platforms.isEmpty()) {
            platforms = List.of("linkedin", "naukri", "internshala", "unstop");
        }
        
        for (String platform : platforms) {
            try {
                List<Job> jobs = switch (platform.toLowerCase()) {
                    case "linkedin" -> linkedInScraper.scrape(keyword, location);
                    case "naukri" -> naukriScraper.scrape(keyword, location);
                    case "internshala" -> internshalaScraper.scrape(keyword, location);
                    case "unstop" -> unstopScraper.scrape(keyword, location);
                    default -> new ArrayList<>();
                };
                allJobs.addAll(jobs);
            } catch (Exception e) {
                System.err.println("Error scraping " + platform + ": " + e.getMessage());
            }
        }
        
        return jobService.saveJobs(allJobs);
    }
}
