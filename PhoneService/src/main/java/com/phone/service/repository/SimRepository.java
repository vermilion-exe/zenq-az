package com.phone.service.repository;

import com.phone.service.entity.Sim;
import com.phone.service.enums.AdvertState;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.UUID;

public interface SimRepository extends JpaRepository<Sim, Long> {

    @Modifying
    @CacheEvict(value = "sims", allEntries = true)
    @Query("UPDATE Sim s SET s.state = 'EXPIRED' WHERE CURRENT_DATE - s.dateCreated = 1 MONTH AND s.state = 'APPROVED'")
    void expireAdverts();

    @Query("SELECT DISTINCT s.id FROM Sim s WHERE (:providerId IS NULL OR s.simProvider.id = :providerId) AND (:districtId IS NULL OR s.district.id = :districtId) AND s.price >= :minPrice AND s.price <= :maxPrice AND s.state = 'APPROVED'")
    List<Long> findAllIds(Long providerId, Long districtId, Double minPrice, Double maxPrice);

    @Query("SELECT DISTINCT s.id FROM Sim s WHERE s.state = 'PENDING'")
    List<Long> findAllPendingIds();

    @Query("SELECT DISTINCT s.id FROM Sim s WHERE s.state = 'APPROVED' AND FUNCTION('DATE', s.dateCreated) = CURRENT_DATE")
    List<Long> findAllTodayIds();

    @Query(value = "CALL \"map_sim_to_dto\"(:id, null)", nativeQuery = true)
    String mapSimToDto(Long id);

    @Query("SELECT DISTINCT s.id FROM Sim s WHERE s.userId = :userId AND s.state = :state")
    List<Long> findAllIdsByUserIdAndState(UUID userId, AdvertState state);

}
