package com.phone.service.repository;

import com.phone.service.entity.Memory;
import com.phone.service.enums.MemoryType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MemoryRepository extends JpaRepository<Memory, Long> {

    List<Memory> findAllByType(MemoryType type);

}
