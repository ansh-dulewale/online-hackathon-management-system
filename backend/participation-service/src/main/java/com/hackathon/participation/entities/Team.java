package com.hackathon.participation.entities;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@NoArgsConstructor
@Getter
@Setter

/*
Field	Java datatype	Constraints
teamId	Long	Primary key, auto increment
hackathonId	Long	Not null
teamName	String	Not null, length 100
teamLogoUrl	String	Nullable, length 500
createdBy	Long	Not null
createdAt	LocalDateTime	Creation timestamp
 */

@Table(name = "teams", uniqueConstraints = {
        // Two teams cannot have the same name in the same hackathon.
        @UniqueConstraint(name = "uq_team_hackathon_name", columnNames = {"hackathon_id", "team_name"}),

        // Needed by the composite foreign key in team_members
        @UniqueConstraint(name = "uq_team_hackathon_id", columnNames = {"team_id", "hackathon_id"})
})
@Entity
public class Team {
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Id
    @Column(name = "team_id")
    private Long teamId;

    @Column(name = "hackathon_id", nullable = false)
    private Long hackathonId;

    @Column(name = "team_name", nullable = false, length = 100)
    private String teamName;

    @Column(name = "team_logo_url", length = 500)
    private String teamLogoUrl;

    @Column(name = "created_by",nullable = false)
    private Long createdBy;

    @CreationTimestamp
    @Column(name = "created_at")
    private  LocalDateTime createdAt;
}
