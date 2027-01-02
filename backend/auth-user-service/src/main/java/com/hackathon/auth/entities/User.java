package com.hackathon.auth.entities;

import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;

import com.hackathon.auth.enums.AuthProvider;
import com.hackathon.auth.enums.Role;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "users")
@Getter @Setter @EqualsAndHashCode
@NoArgsConstructor
public class User {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "user_id")
	private Long userId;
	
	@Column(nullable = false, length = 100)
	private String name;
	
	@Column(nullable = false, unique = true, length = 150)
	private String email;
	
	@Column(name = "password_hash", length = 150)
	private String passwordHash;
	
	@Enumerated(EnumType.STRING)
	@Column(name = "auth_provider", nullable = false)
	private AuthProvider authProvider = AuthProvider.LOCAL;
	
	@Column(name = "google_id", unique = true, length = 100)
	private String googleId;
	
	@Column(name = "reset_token_hash", length = 150)
	private String resetTokenHash;
	
	@Column(name = "reset_token_expires_at")
	private LocalDateTime resetTokenExpiresAt;
	
	@Enumerated(EnumType.STRING)
	@Column(nullable = false)
	private Role role;
	
	@Column(name = "profile_image_url", length = 500)
	private String profileImageUrl;
	
	@Column(length = 150)
	private String college;
	
	@Column(columnDefinition = "TEXT")
	private String skills;
	
    @Column(name = "github_url", length = 500)
    private String githubUrl;

    @Column(name = "linkedin_url", length = 500)
    private String linkedinUrl;
    
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
	
	
}
