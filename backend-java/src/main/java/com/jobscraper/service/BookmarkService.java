package com.jobscraper.service;

import com.jobscraper.model.Bookmark;
import com.jobscraper.model.Job;
import com.jobscraper.model.User;
import com.jobscraper.repository.BookmarkRepository;
import com.jobscraper.repository.JobRepository;
import com.jobscraper.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class BookmarkService {
    
    @Autowired
    private BookmarkRepository bookmarkRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private JobRepository jobRepository;
    
    @Transactional
    public Bookmark createBookmark(Long userId, Long jobId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));
        Job job = jobRepository.findById(jobId)
            .orElseThrow(() -> new RuntimeException("Job not found"));
        
        Optional<Bookmark> existing = bookmarkRepository.findByUserIdAndJobId(userId, jobId);
        if (existing.isPresent()) {
            throw new RuntimeException("Job already bookmarked");
        }
        
        Bookmark bookmark = new Bookmark();
        bookmark.setUser(user);
        bookmark.setJob(job);
        
        return bookmarkRepository.save(bookmark);
    }
    
    public List<Bookmark> getUserBookmarks(Long userId) {
        return bookmarkRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }
    
    @Transactional
    public void deleteBookmark(Long id) {
        bookmarkRepository.deleteById(id);
    }
    
    @Transactional
    public void deleteBookmarkByJobId(Long userId, Long jobId) {
        Optional<Bookmark> bookmark = bookmarkRepository.findByUserIdAndJobId(userId, jobId);
        bookmark.ifPresent(bookmarkRepository::delete);
    }
}
