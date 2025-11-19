package com.phone.service.entity;

import com.phone.service.enums.TokenType;
import jakarta.persistence.*;
import lombok.*;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Getter
@Setter
@Table(name = "Token", schema = "phonedb_data")
public class Token {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column
    private Long id;

    @Column(unique = true, columnDefinition = "TEXT")
    private String token;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private TokenType tokenType = TokenType.BEARER;

    @Column
    private Boolean revoked;

    @Column
    private Boolean expired;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

}
