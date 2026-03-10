package com.jobscraper.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "jobs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Job {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String title;
    
    @Column(nullable = false)
    private String company;
    
    private String location;
    
    @Column(nullable = false)
    private String platform;
    
    @Column(nullable = false, unique = true)
    private String jobLink;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private String salary;
    
    private String experience;
    
    @CreationTimestamp
    private LocalDateTime scrapedAt;
    
    private String keyword;
    
    private String searchLocation;
    
    @OneToMany(mappedBy = "job", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Application> applications;
    
    @OneToMany(mappedBy = "job", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Bookmark> bookmarks;
}
