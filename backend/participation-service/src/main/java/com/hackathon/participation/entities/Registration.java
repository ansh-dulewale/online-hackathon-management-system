package com.hackathon.participation.entities;

import com.hackathon.participation.enums.RegistrationStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

/*
Field	Java datatype	Constraints
registrationId	Long	Primary key, auto increment
userId	Long	Not null
hackathonId	Long	Not null
status	Enum	Not null, default PENDING_PAYMENT
registeredAt	LocalDateTime	Default current date and time
 */

@Getter
@Setter
@NoArgsConstructor

@Entity

// Renaming the table name and adding Composite unique constraint
@Table(
        name = "registrations",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uq_user_hackathon",
                        // IDs owned by other services (Auth and Hackathon)
                        columnNames = {"user_id", "hackathon_id"}
                )
        }
)

public class Registration {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "registration_id")
    private Long  registrationId;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "hackathon_id", nullable = false)
    private Long hackathonId;

    @Enumerated(value = EnumType.STRING)
    @Column(nullable = false)
    private RegistrationStatus status = RegistrationStatus.PENDING_PAYMENT;

    @CreationTimestamp
    @Column(name = "registered_at")
    private LocalDateTime registeredAt;
}