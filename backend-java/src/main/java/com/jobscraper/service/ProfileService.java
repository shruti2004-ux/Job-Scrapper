package com.jobscraper.service;

import com.jobscraper.dto.UserDTO;
import com.jobscraper.model.Resume;
import com.jobscraper.model.User;
import com.jobscraper.repository.ResumeRepository;
import com.jobscraper.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

@Service
public class ProfileService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ResumeRepository resumeRepository;
    
    @Value("${file.upload-dir}")
    private String uploadDir;
    
    public UserDTO getProfile(String email) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        return convertToDTO(user);
    }
    
    @Transactional
    public UserDTO updateProfile(String email, String fullName, String newEmail) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (fullName != null) {
            user.setFullName(fullName);
        }
        if (newEmail != null && !newEmail.equals(email)) {
            if (userRepository.existsByEmail(newEmail)) {
                throw new RuntimeException("Email already registered");
            }
            user.setEmail(newEmail);
        }
        
        user = userRepository.save(user);
        return convertToDTO(user);
    }
    
    @Transactional
    public String uploadProfileImage(String email, MultipartFile file) throws IOException {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (!file.getContentType().startsWith("image/")) {
            throw new RuntimeException("File must be an image");
        }
        
        Path uploadPath = Paths.get(uploadDir + "/profile_images");
        Files.createDirectories(uploadPath);
        
        String filename = user.getId() + "_" + UUID.randomUUID() + 
                         getFileExtension(file.getOriginalFilename());
        Path filePath = uploadPath.resolve(filename);
        
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
        
        if (user.getProfileImage() != null) {
            Path oldPath = Paths.get(user.getProfileImage());
            if (Files.exists(oldPath)) {
                Files.delete(oldPath);
            }
        }
        
        user.setProfileImage(filePath.toString());
        userRepository.save(user);
        
        return filePath.toString();
    }
    
    @Transactional
    public void deleteProfileImage(String email) throws IOException {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (user.getProfileImage() != null) {
            Path imagePath = Paths.get(user.getProfileImage());
            if (Files.exists(imagePath)) {
                Files.delete(imagePath);
            }
            user.setProfileImage(null);
            userRepository.save(user);
        }
    }
    
    @Transactional
    public Resume uploadResume(String email, MultipartFile file) throws IOException {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        String contentType = file.getContentType();
        if (contentType == null || 
            (!contentType.equals("application/pdf") && 
             !contentType.equals("application/msword") &&
             !contentType.equals("application/vnd.openxmlformats-officedocument.wordprocessingml.document"))) {
            throw new RuntimeException("File must be a PDF or DOC/DOCX");
        }
        
        Path uploadPath = Paths.get(uploadDir + "/resumes");
        Files.createDirectories(uploadPath);
        
        String filename = user.getId() + "_" + UUID.randomUUID() + 
                         getFileExtension(file.getOriginalFilename());
        Path filePath = uploadPath.resolve(filename);
        
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
        
        Resume resume = new Resume();
        resume.setUser(user);
        resume.setFilePath(filePath.toString());
        resume.setFileName(file.getOriginalFilename());
        resume.setFileSize(file.getSize());
        
        return resumeRepository.save(resume);
    }
    
    public List<Resume> getUserResumes(String email) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        return resumeRepository.findByUserIdOrderByUploadedAtDesc(user.getId());
    }
    
    @Transactional
    public void deleteResume(String email, Long resumeId) throws IOException {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        Resume resume = resumeRepository.findById(resumeId)
            .orElseThrow(() -> new RuntimeException("Resume not found"));
        
        if (!resume.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized");
        }
        
        Path filePath = Paths.get(resume.getFilePath());
        if (Files.exists(filePath)) {
            Files.delete(filePath);
        }
        
        resumeRepository.delete(resume);
    }
    
    private UserDTO convertToDTO(User user) {
        return new UserDTO(
            user.getId(),
            user.getEmail(),
            user.getUsername(),
            user.getFullName(),
            user.getProfileImage(),
            user.getIsActive(),
            user.getCreatedAt()
        );
    }
    
    private String getFileExtension(String filename) {
        if (filename == null || !filename.contains(".")) {
            return "";
        }
        return filename.substring(filename.lastIndexOf("."));
    }
}
