package com.phone.service.entity;

import com.phone.service.enums.AdvertState;
import com.phone.service.utils.DateUtils;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Date;
import java.util.UUID;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Table(name = "Sim", schema = "phonedb_data")
public class Sim {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column
    private Long id;

    @Column
    private String number;

    @Column
    private String comment;

    @Column
    private Double price;

    @ManyToOne
    @JoinColumn(name = "district_id")
    private District district;

    @Column(name = "user_id")
    private UUID userId;

    @Enumerated(EnumType.STRING)
    @Column
    private AdvertState state;

    @Temporal(TemporalType.TIMESTAMP)
    @Column
    private Date dateCreated;

    @ManyToOne
    @JoinColumn(name = "sim_provider_id")
    private SimProvider simProvider;

    @PrePersist
    public void prePersist() {
        dateCreated = DateUtils.toBakuTimezone(new Date());
        if (state == null) {
            state = AdvertState.PENDING;
        }
    }

    @PreUpdate
    public void preUpdate() {
        dateCreated = DateUtils.toBakuTimezone(new Date());
    }

}
