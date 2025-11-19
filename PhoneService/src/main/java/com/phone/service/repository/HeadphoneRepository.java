package com.phone.service.repository;

import com.phone.service.entity.Headphones;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HeadphoneRepository extends JpaRepository<Headphones, Long> {

    @Query("SELECT DISTINCT h.id FROM Headphones h WHERE h.isActive")
    List<Long> findAllIds();

    @Query(value = "CALL map_headphone_to_dto(:id)", nativeQuery = true)
    String mapHeadphoneToDto(Long id);

}
