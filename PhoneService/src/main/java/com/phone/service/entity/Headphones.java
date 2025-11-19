package com.phone.service.entity;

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
@Table(name = "Headphones", schema = "phonedb_data")
public class Headphones {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column
    private Long id;

    @ManyToOne
    @JoinColumn(name = "model_id")
    private Model model;

    @Column
    private String color;

    @Column(name = "connection_type")
    private String connectionType;

    @Column(name = "bluetooth_version")
    private String bluetoothVersion;

    @ManyToOne
    @JoinColumn(name = "district_id")
    private District district;

    @Column
    private Double price;

    @Column(name = "is_active")
    private Boolean isActive;

    @Column(name = "date_created")
    private Date dateCreated;

    @Column(name = "date_updated")
    private Date dateUpdated;

    @Column(name = "user_id")
    private UUID userId;

    @PrePersist
    protected void onCreate() {
        dateCreated = new Date();
    }

    @PreUpdate
    protected void onUpdate() {
        dateUpdated = new Date();
    }

}
