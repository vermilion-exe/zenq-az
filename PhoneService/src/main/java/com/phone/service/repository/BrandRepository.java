package com.phone.service.repository;

import com.phone.service.entity.Brand;
import com.phone.service.enums.BrandType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BrandRepository extends JpaRepository<Brand, Long> {

    List<Brand> findAllByType(BrandType type);

}
