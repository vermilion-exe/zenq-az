package com.phone.service.repository;

import com.phone.service.entity.Tablet;
import com.phone.service.enums.AdvertState;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface TabletRepository extends JpaRepository<Tablet, Long> {

    @Query("SELECT DISTINCT t.id FROM Tablet t WHERE (:brandIds IS null OR t.model.brand.id IN :brandIds) AND (:modelIds IS null OR t.model.id IN :modelIds) AND (:ramSizeIds IS null OR t.ram.id IN :ramSizeIds) AND (:storageSizeIds IS null OR t.mainMemory.id IN :storageSizeIds) AND (:displayIds IS null OR t.display.id IN :displayIds) AND (:districtId IS NULL OR t.district.id = :districtId) AND t.price >= :minPrice AND t.price <= :maxPrice AND t.state = 'APPROVED'")
    List<Long> findAllIdsWithFilter(List<Long> brandIds, List<Long> modelIds, List<Long> ramSizeIds, List<Long> storageSizeIds, List<Long> displayIds, Long districtId, Double minPrice, Double maxPrice);

    @Query("SELECT DISTINCT t.id FROM Tablet t WHERE t.state = 'PENDING'")
    List<Long> findAllPendingIds();

    @Query("SELECT DISTINCT t.id FROM Tablet t WHERE t.state = 'APPROVED' AND FUNCTION('DATE', t.dateCreated) = CURRENT_DATE")
    List<Long> findAllTodayIds();

    @Query(value = "CALL \"map_tablet_to_dto\"(:id, null)", nativeQuery = true)
    String mapTabletToDto(Long id);

    @Modifying
    @CacheEvict(value = "tablets", allEntries = true)
    @Query("UPDATE Tablet t SET t.state = 'EXPIRED' WHERE CURRENT_DATE - t.dateCreated = 1 MONTH AND t.state = 'APPROVED'")
    void expireAdverts();

    @Query("SELECT DISTINCT t.id FROM Tablet t WHERE t.userId = :userId AND t.state = :state")
    List<Long> findAllIdsByUserIdAndState(UUID userId, AdvertState state);

}
