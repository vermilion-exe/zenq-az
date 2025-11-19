package com.phone.service.entity;

import com.phone.service.enums.AccessoryType;
import com.phone.service.enums.AdvertState;
import com.phone.service.utils.DateUtils;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.Date;
import java.util.List;
import java.util.UUID;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Table(name = "Accessory", schema = "phonedb_data")
public class Accessory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column
    private Long id;

    @Column
    private String name;

    @ElementCollection
    @Column(name = "image_url")
    private List<String> imageUrls;

    @Column
    private Double price;

    @Column
    private String comment;

    @Enumerated(EnumType.STRING)
    @Column
    private AccessoryType type;

    @ManyToOne
    @JoinColumn(name = "district_id")
    private District district;

    @Enumerated(EnumType.STRING)
    @Column
    private AdvertState state;

    @Column(name = "date_created")
    private Date dateCreated;

    @Column(name = "date_updated")
    private Date dateUpdated;

    @Column(name = "user_id")
    private UUID userId;

    @PrePersist
    protected void onCreate() {
        dateCreated = DateUtils.toBakuTimezone(new Date());
        if (state == null) {
            state = AdvertState.PENDING;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        dateUpdated = DateUtils.toBakuTimezone(new Date());
    }

}
