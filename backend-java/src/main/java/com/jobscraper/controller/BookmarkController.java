package com.jobscraper.controller;

import com.jobscraper.model.Bookmark;
import com.jobscraper.model.User;
import com.jobscraper.repository.UserRepository;
import com.jobscraper.service.BookmarkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookmarks")
@CrossOrigin(origins = "*")
public class BookmarkController {
    
    @Autowired
    private BookmarkService bookmarkService;
    
    @Autowired
    private UserRepository userRepository;
    
    @PostMapping
    public ResponseEntity<Bookmark> createBookmark(
            @RequestBody BookmarkRequest request,
            Authentication authentication) {
        String email = ((UserDetails) authentication.getPrincipal()).getUsername();
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        Bookmark bookmark = bookmarkService.createBookmark(user.getId(), request.getJobId());
        return ResponseEntity.ok(bookmark);
    }
    
    @GetMapping
    public ResponseEntity<List<Bookmark>> getBookmarks(Authentication authentication) {
        String email = ((UserDetails) authentication.getPrincipal()).getUsername();
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        return ResponseEntity.ok(bookmarkService.getUserBookmarks(user.getId()));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBookmark(@PathVariable Long id) {
        bookmarkService.deleteBookmark(id);
        return ResponseEntity.noContent().build();
    }
    
    @DeleteMapping("/job/{jobId}")
    public ResponseEntity<Void> deleteBookmarkByJob(
            @PathVariable Long jobId,
            Authentication authentication) {
        String email = ((UserDetails) authentication.getPrincipal()).getUsername();
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        bookmarkService.deleteBookmarkByJobId(user.getId(), jobId);
        return ResponseEntity.noContent().build();
    }
    
    public static class BookmarkRequest {
        private Long jobId;
        
        public Long getJobId() { return jobId; }
        public void setJobId(Long jobId) { this.jobId = jobId; }
    }
}
