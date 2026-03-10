package com.jobscraper.service;

import com.jobscraper.model.Job;
import com.jobscraper.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class JobService {
    
    @Autowired
    private JobRepository jobRepository;
    
    public Page<Job> getJobs(String keyword, String location, String platform, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return jobRepository.searchJobs(keyword, location, platform, pageable);
    }
    
    public Optional<Job> getJobById(Long id) {
        return jobRepository.findById(id);
    }
    
    @Transactional
    public Job saveJob(Job job) {
        Optional<Job> existing = jobRepository.findByJobLink(job.getJobLink());
        if (existing.isPresent()) {
            return existing.get();
        }
        return jobRepository.save(job);
    }
    
    @Transactional
    public List<Job> saveJobs(List<Job> jobs) {
        return jobs.stream()
            .map(this::saveJob)
            .toList();
    }
}
