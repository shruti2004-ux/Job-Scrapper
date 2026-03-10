package com.jobscraper.controller;

import com.jobscraper.dto.UserDTO;
import com.jobscraper.model.Resume;
import com.jobscraper.service.ProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "*")
public class ProfileController {
    
    @Autowired
    private ProfileService profileService;
    
    @GetMapping
    public ResponseEntity<UserDTO> getProfile(Authentication authentication) {
        String email = ((UserDetails) authentication.getPrincipal()).getUsername();
        return ResponseEntity.ok(profileService.getProfile(email));
    }
    
    @PatchMapping
    public ResponseEntity<UserDTO> updateProfile(
            @RequestBody UpdateProfileRequest request,
            Authentication authentication) {
        String email = ((UserDetails) authentication.getPrincipal()).getUsername();
        UserDTO user = profileService.updateProfile(email, request.getFullName(), request.getEmail());
        return ResponseEntity.ok(user);
    }
    
    @PostMapping(value = "/upload-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<MapResponse> uploadProfileImage(
            @RequestParam("file") MultipartFile file,
            Authentication authentication) throws IOException {
        String email = ((UserDetails) authentication.getPrincipal()).getUsername();
        String imagePath = profileService.uploadProfileImage(email, file);
        return ResponseEntity.ok(new MapResponse("message", "Profile image uploaded successfully", "image_path", imagePath));
    }
    
    @DeleteMapping("/image")
    public ResponseEntity<MapResponse> deleteProfileImage(Authentication authentication) throws IOException {
        String email = ((UserDetails) authentication.getPrincipal()).getUsername();
        profileService.deleteProfileImage(email);
        return ResponseEntity.ok(new MapResponse("message", "Profile image deleted successfully"));
    }
    
    @PostMapping(value = "/resume", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Resume> uploadResume(
            @RequestParam("file") MultipartFile file,
            Authentication authentication) throws IOException {
        String email = ((UserDetails) authentication.getPrincipal()).getUsername();
        Resume resume = profileService.uploadResume(email, file);
        return ResponseEntity.ok(resume);
    }
    
    @GetMapping("/resumes")
    public ResponseEntity<List<Resume>> getResumes(Authentication authentication) {
        String email = ((UserDetails) authentication.getPrincipal()).getUsername();
        return ResponseEntity.ok(profileService.getUserResumes(email));
    }
    
    @DeleteMapping("/resume/{id}")
    public ResponseEntity<Void> deleteResume(
            @PathVariable Long id,
            Authentication authentication) throws IOException {
        String email = ((UserDetails) authentication.getPrincipal()).getUsername();
        profileService.deleteResume(email, id);
        return ResponseEntity.noContent().build();
    }
    
    public static class UpdateProfileRequest {
        private String fullName;
        private String email;
        
        public String getFullName() { return fullName; }
        public void setFullName(String fullName) { this.fullName = fullName; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
    }
    
    public static class MapResponse {
        private String message;
        private String imagePath;
        
        public MapResponse(String message, String value) {
            this.message = value;
        }
        
        public MapResponse(String message, String value, String imagePath, String path) {
            this.message = value;
            this.imagePath = path;
        }
        
        public String getMessage() { return message; }
        public String getImage_path() { return imagePath; }
    }
}
