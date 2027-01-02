package com.hackathon.participation.entities;

import com.hackathon.participation.enums.PaymentStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@NoArgsConstructor
@Getter
@Setter

/*
Field	Java datatype	Constraints
paymentId	Long	Primary key, auto increment
amount	BigDecimal	Not null, precision 10, scale 2
gatewayOrderId	String	Not null, unique, length 200
gatewayPaymentId	String	Nullable, unique, length 200
status	PaymentStatus	Not null, default CREATED
paidAt	LocalDateTime	Nullable
createdAt	LocalDateTime	Creation timestamp
registration	Registration	Not null, foreign key
 */

@Entity
@Table(name = "payments")
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "payment_id")
    private Long paymentId;

    // Avoids the rounding errors of double
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal amount;

    @Column(name = "gateway_order_id", nullable = false, unique = true, length = 200)
    private String gatewayOrderId;

    @Column(name = "gateway_payment_id", unique = true, length = 200)
    private String gatewayPaymentId;

    @Column(nullable = false)
    @Enumerated(value = EnumType.STRING)
    private PaymentStatus status = PaymentStatus.CREATED;

    @Column(name = "paid_at")
    private LocalDateTime paidAt;

    @CreationTimestamp
    @Column(name = "created_at")
    private LocalDateTime createdAt;

    // One registration can have multiple payment attempts
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "registration_id", nullable = false)
    private Registration registration;

}