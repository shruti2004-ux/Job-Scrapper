package com.jobscraper.service;

import com.jobscraper.model.Application;
import com.jobscraper.model.Job;
import com.jobscraper.model.User;
import com.jobscraper.repository.ApplicationRepository;
import com.jobscraper.repository.JobRepository;
import com.jobscraper.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class ApplicationService {
    
    @Autowired
    private ApplicationRepository applicationRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private JobRepository jobRepository;
    
    @Transactional
    public Application createApplication(Long userId, Long jobId, String status, String notes) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));
        Job job = jobRepository.findById(jobId)
            .orElseThrow(() -> new RuntimeException("Job not found"));
        
        Optional<Application> existing = applicationRepository.findByUserIdAndJobId(userId, jobId);
        if (existing.isPresent()) {
            throw new RuntimeException("Application already exists");
        }
        
        Application application = new Application();
        application.setUser(user);
        application.setJob(job);
        application.setStatus(status != null ? status : "Applied");
        application.setNotes(notes);
        
        return applicationRepository.save(application);
    }
    
    public List<Application> getUserApplications(Long userId) {
        return applicationRepository.findByUserIdOrderByAppliedAtDesc(userId);
    }
    
    public Optional<Application> getApplication(Long id) {
        return applicationRepository.findById(id);
    }
    
    @Transactional
    public Application updateApplication(Long id, String status, String notes) {
        Application application = applicationRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Application not found"));
        
        if (status != null) {
            application.setStatus(status);
        }
        if (notes != null) {
            application.setNotes(notes);
        }
        
        return applicationRepository.save(application);
    }
    
    @Transactional
    public void deleteApplication(Long id) {
        applicationRepository.deleteById(id);
    }
}
