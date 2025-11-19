package com.phone.service.entity;

import com.phone.service.enums.AdvertType;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Table(name = "Wishlist_Item", schema = "phonedb_data")
public class WishlistItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column
    private Long id;

    @ManyToOne
    @JoinColumn(name = "wishlist_id")
    private Wishlist wishlist;

    @Column(name = "advert_id")
    private Long advertId;

    @Enumerated(EnumType.STRING)
    @Column(name = "advert_type")
    private AdvertType advertType;

}
