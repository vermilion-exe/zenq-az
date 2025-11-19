package com.phone.service.repository;

import com.phone.service.entity.GPU;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GpuRepository extends JpaRepository<GPU, Long> {
}
