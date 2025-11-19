package com.phone.service.repository;

import com.phone.service.entity.Accessory;
import com.phone.service.enums.AccessoryType;
import com.phone.service.enums.AdvertState;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface AccessoryRepository extends JpaRepository<Accessory, Long> {

    @Query("SELECT DISTINCT a.id FROM Accessory a WHERE (:type IS NULL OR a.type = :type) AND (:districtId IS NULL OR a.district.id=:districtId) AND a.price >= :minPrice AND a.price <= :maxPrice AND a.state = 'APPROVED'")
    List<Long> findAllIds(AccessoryType type, Long districtId, Double minPrice, Double maxPrice);

    @Query("SELECT DISTINCT a.id FROM Accessory a WHERE a.state = 'PENDING'")
    List<Long> findAllPendingIds();

    @Query("SELECT DISTINCT a.id FROM Accessory a WHERE a.state = 'APPROVED' AND FUNCTION('DATE', a.dateCreated) = CURRENT_DATE")
    List<Long> findAllTodayIds();

    @Query(value = "CALL map_accessory_to_dto(:id, null)", nativeQuery = true)
    String mapAccessoryToDto(Long id);

    @Modifying
    @CacheEvict(value = "accessories", allEntries = true)
    @Query("UPDATE Accessory a SET a.state = 'EXPIRED' WHERE CURRENT_DATE - a.dateCreated = 1 MONTH AND a.state = 'APPROVED'")
    void expireAdverts();

    @Query("SELECT DISTINCT a.id FROM Accessory a WHERE a.userId = :userId AND a.state = :state")
    List<Long> findAllIdsByUserIdAndState(UUID userId, AdvertState state);

}
