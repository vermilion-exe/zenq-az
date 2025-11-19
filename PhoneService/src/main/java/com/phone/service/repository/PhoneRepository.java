package com.phone.service.repository;

import com.phone.service.entity.Phone;
import com.phone.service.enums.AdvertState;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface PhoneRepository extends JpaRepository<Phone, Long> {

    @Query("SELECT DISTINCT p.id FROM Phone p WHERE (:brandIds IS null OR p.model.brand.id IN :brandIds) AND (:modelIds IS null OR p.model.id IN :modelIds) AND (:ramSizeIds IS null OR p.ram.id IN :ramSizeIds) AND (:storageSizeIds IS null OR p.mainMemory.id IN :storageSizeIds) AND (:displayIds IS null OR p.display.id IN :displayIds) AND (:districtId IS NULL OR p.district.id = :districtId) AND p.price >= :minPrice AND p.price <= :maxPrice AND p.state = 'APPROVED'")
    List<Long> findAllIdsWithFilter(List<Long> brandIds, List<Long> modelIds, List<Long> ramSizeIds, List<Long> storageSizeIds, List<Long> displayIds, Long districtId, Double minPrice, Double maxPrice);

    @Query("SELECT DISTINCT p.id FROM Phone p WHERE p.state = 'PENDING'")
    List<Long> findAllPendingIds();

    @Query("SELECT DISTINCT p.id FROM Phone p WHERE p.state = 'APPROVED' AND FUNCTION('DATE', p.dateCreated) = CURRENT_DATE")
    List<Long> findAllTodayIds();

    @Query(value = "CALL \"map_phone_to_dto\"(:id, null)", nativeQuery = true)
    String mapPhoneToDto(Long id);

    @Modifying
    @CacheEvict(value = "phones", allEntries = true)
    @Query("UPDATE Phone p SET p.state = 'EXPIRED' WHERE CURRENT_DATE - p.dateCreated = 1 MONTH AND p.state = 'APPROVED'")
    void expireAdverts();

    @Query("SELECT DISTINCT p.id FROM Phone p WHERE p.userId = :userId AND p.state = :state")
    List<Long> findAllIdsByUserIdAndState(UUID userId, AdvertState state);

}
