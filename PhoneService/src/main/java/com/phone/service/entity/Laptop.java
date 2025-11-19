package com.phone.service.entity;

import com.phone.service.enums.AdvertState;
import com.phone.service.utils.DateUtils;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Date;
import java.util.List;
import java.util.UUID;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Table(name = "Laptop", schema = "phonedb_data")
public class Laptop {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "brand_id", nullable = false)
    private Brand brand;

    @Column
    private String model;

    @ElementCollection
    @Column(name = "image_url")
    private List<String> imageUrls;

    @ManyToOne
    @JoinColumn(name = "display_id")
    private Display display;

    @Column
    private String color;

    @Column
    private String os;

    @ManyToOne
    @JoinColumn(name = "battery_id")
    private Battery battery;

    @ManyToOne
    @JoinColumn(name = "memory_id")
    private Memory mainMemory;

    @ManyToOne
    @JoinColumn(name = "ram_id")
    private Memory ram;

    @ManyToOne
    @JoinColumn(name = "cpu_id")
    private CPU cpu;

    @ManyToOne
    @JoinColumn(name = "gpu_id")
    private GPU gpu;

    @ManyToOne
    @JoinColumn(name = "district_id")
    private District district;

    @Column
    private String comment;

    @Column
    private Double price;

    @Column
    private String condition;

    @Enumerated(EnumType.STRING)
    @Column
    private AdvertState state;

    @Column
    private Date dateCreated;

    @Column
    private Date dateUpdated;

    @Column(name = "user_id")
    private UUID userId;

    @OneToOne
    @JoinColumn(name = "subscription_id")
    private Subscription subscription;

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
