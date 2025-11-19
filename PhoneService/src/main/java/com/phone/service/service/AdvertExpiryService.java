package com.phone.service.service;

import com.phone.service.repository.AccessoryRepository;
import com.phone.service.repository.PhoneRepository;
import com.phone.service.repository.SimRepository;
import com.phone.service.repository.TabletRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdvertExpiryService {

    private final PhoneRepository phoneRepository;
    private final TabletRepository tabletRepository;
    private final SimRepository simRepository;
    private final AccessoryRepository accessoryRepository;

    @Scheduled(cron = "0 0 0 * * *")
    @Transactional
    public void expireAdverts() {
        phoneRepository.expireAdverts();
        tabletRepository.expireAdverts();
        simRepository.expireAdverts();
        accessoryRepository.expireAdverts();
    }

}
