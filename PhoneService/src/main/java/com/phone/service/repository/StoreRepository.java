package com.phone.service.repository;

import com.phone.service.entity.Store;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface StoreRepository extends JpaRepository<Store, UUID> {

    @Query("SELECT DISTINCT s.id FROM Store s")
    List<UUID> findAllStoreIds();

    @Query(value = "CALL \"map_store_to_dto\"(:id, null)", nativeQuery = true)
    String mapStoreToDto(UUID id);

}
