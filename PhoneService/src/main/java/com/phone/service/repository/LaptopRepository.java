package com.phone.service.repository;

import com.phone.service.entity.Laptop;
import com.phone.service.enums.AdvertState;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface LaptopRepository extends JpaRepository<Laptop, Long> {

    @Query("SELECT l.id FROM Laptop l " +
           "WHERE (:districtId IS NULL OR l.district.id = :districtId) " +
           "AND (:brandIds IS NULL OR l.brand.id IN :brandIds) " +
           "AND (:ramSizeIds IS NULL OR l.ram.id IN :ramSizeIds) " +
           "AND (:storageSizeIds IS NULL OR l.mainMemory.id IN :storageSizeIds) " +
           "AND (:displayIds IS NULL OR l.display.id IN :displayIds) " +
           "AND (:cpuIds IS NULL OR l.cpu.id IN :cpuIds) " +
           "AND (:gpuIds IS NULL OR l.gpu.id IN :gpuIds) " +
           "AND (:minPrice IS NULL OR l.price >= :minPrice) " +
           "AND (:maxPrice IS NULL OR l.price <= :maxPrice)" +
           "AND l.state = 'APPROVED'")
    List<Long> findAllLaptopIdsWithFilter(Long districtId, List<Long> brandIds, List<Long> ramSizeIds, List<Long> storageSizeIds, List<Long> displayIds, List<Long> cpuIds, List<Long> gpuIds, Double minPrice, Double maxPrice);

    @Query("SELECT l.id FROM Laptop l WHERE FUNCTION('DATE', l.dateCreated) = FUNCTION('CURRENT_DATE')")
    List<Long> findAllTodayIds();

    @Query(value = "CALL \"map_laptop_to_dto\"(:id, null)", nativeQuery = true)
    String mapLaptopToDto(Long id);

    @Query("SELECT l.id FROM Laptop l WHERE l.userId = :userId AND l.state = :state")
    List<Long> findAllByUserIdAndState(UUID userId, AdvertState state);

}
