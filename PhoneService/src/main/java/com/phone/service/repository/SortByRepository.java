package com.phone.service.repository;

import com.phone.service.entity.SortBy;
import com.phone.service.enums.SortByType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SortByRepository extends JpaRepository<SortBy, Long> {

    SortByType findTypeById(Long id);

}
