package com.phone.service.service.impl;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.phone.service.config.JwtService;
import com.phone.service.dto.request.RequestLaptop;
import com.phone.service.dto.response.ResponseCreate;
import com.phone.service.dto.response.ResponseLaptop;
import com.phone.service.dto.response.ResponseLaptopPage;
import com.phone.service.entity.Brand;
import com.phone.service.entity.District;
import com.phone.service.entity.Laptop;
import com.phone.service.entity.User;
import com.phone.service.enums.AdvertState;
import com.phone.service.enums.Role;
import com.phone.service.enums.SortByType;
import com.phone.service.mapping.LaptopMapping;
import com.phone.service.repository.BrandRepository;
import com.phone.service.repository.DistrictRepository;
import com.phone.service.repository.LaptopRepository;
import com.phone.service.repository.UserRepository;
import com.phone.service.service.LaptopService;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class LaptopServiceImpl implements LaptopService {

    private final LaptopRepository laptopRepository;
    private final UserRepository userRepository;
    private final BrandRepository brandRepository;
    private final DistrictRepository districtRepository;
    private final LaptopMapping laptopMapping;
    private final JwtService jwtService;

    @Override
    @Cacheable(value = "laptops", key = "#root.methodName + '-' + #brandIds + '-' + #ramSizeIds + '-' + #storageSizeIds + '-' + #displayIds + '-' + #cpuIds + '-' + #gpuIds + '-' + #districtId + '-' + #minPrice + '-' + #maxPrice + '-' + #sortByType + '-' + #searchQuery + '-' + #limit + '-' + #page")
    public ResponseLaptopPage getAllLaptops(Long districtId, List<Long> brandIds, List<Long> ramSizeIds, List<Long> storageSizeIds, List<Long> displayIds, List<Long> cpuIds, List<Long> gpuIds, Double minPrice, Double maxPrice, String sortByType, int limit, int page, String searchQuery) {
        List<Long> ids = laptopRepository.findAllLaptopIdsWithFilter(districtId, brandIds, ramSizeIds, storageSizeIds, displayIds, cpuIds, gpuIds, minPrice, maxPrice);

        ObjectMapper mapper = new ObjectMapper();
        List<ResponseLaptop> responseLaptops = ids.stream().map(id -> {
            String json = laptopRepository.mapLaptopToDto(id);
            try {
                return mapper.readValue(json, ResponseLaptop.class);
            } catch (Exception e) {
                System.out.println("Error mapping laptop to DTO: " + e.getMessage());
                return null;
            }
        }).filter(Objects::nonNull).toList();

        if (searchQuery != null && !searchQuery.isEmpty())
            responseLaptops = applySearchQuery(responseLaptops, searchQuery);

        int totalCount = responseLaptops.size();

        if (sortByType != null)
            responseLaptops = sortLaptops(responseLaptops, sortByType);

        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) responseLaptops.size() / limit);
        responseLaptops = responseLaptops.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return ResponseLaptopPage.builder().laptops(responseLaptops).totalCount(totalCount).nextPage(nextCursor).build();
    }

    public List<ResponseLaptop> applySearchQuery(List<ResponseLaptop> laptops, String searchQuery) {
        String lowerCaseQuery = searchQuery.toLowerCase();
        return laptops.stream()
                .filter(laptop -> laptop.getModel().toLowerCase().contains(lowerCaseQuery) ||
                                  laptop.getComment().toLowerCase().contains(lowerCaseQuery) ||
                                  laptop.getBrand().getName().toLowerCase().contains(lowerCaseQuery))
                .toList();
    }

    public List<ResponseLaptop> sortLaptops(List<ResponseLaptop> laptops, String sortByType) {
        SortByType sortType;
        try {
            sortType = SortByType.valueOf(sortByType.toUpperCase());
        } catch (IllegalArgumentException e) {
            return laptops; // Invalid sort type, return unsorted
        }

        return switch (sortType) {
            case PRICE_ASC -> laptops.stream()
                    .sorted(Comparator.comparingDouble(ResponseLaptop::getPrice))
                    .toList();
            case PRICE_DESC -> laptops.stream()
                    .sorted((l1, l2) -> Double.compare(l2.getPrice(), l1.getPrice()))
                    .toList();
            case DATE_DESC -> laptops.stream()
                    .sorted((l1, l2) -> l2.getDateCreated().compareTo(l1.getDateCreated()))
                    .toList();
            case DATE_ASC -> laptops.stream()
                    .sorted(Comparator.comparing(ResponseLaptop::getDateCreated))
                    .toList();
            default -> laptops; // Unknown sort type, return unsorted
        };
    }

    public ResponseLaptop mapLaptopToDto(Long id) {
        String json = laptopRepository.mapLaptopToDto(id);
        ObjectMapper mapper = new ObjectMapper();
        try {
            return mapper.readValue(json, ResponseLaptop.class);
        } catch (Exception e) {
            System.out.println("Error mapping laptop to DTO: " + e.getMessage());
            return null;
        }
    }

    @Override
    public List<ResponseLaptop> mapLaptopsToDto(List<Long> ids) {
        return ids.stream().map(this::mapLaptopToDto).toList();
    }

    @Override
    @Cacheable(value = "laptops", key = "#root.methodName + '-' + #limit + '-' + #page")
    public ResponseLaptopPage getAllLaptopsToday(int limit, int page) {
        List<Long> ids = laptopRepository.findAllTodayIds();

        List<ResponseLaptop> responseLaptops = ids.stream()
                .map(this::mapLaptopToDto).toList();

        int totalCount = responseLaptops.size();
        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) responseLaptops.size() / limit);
        responseLaptops = responseLaptops.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return ResponseLaptopPage.builder().laptops(responseLaptops).totalCount(totalCount).nextPage(nextCursor).build();
    }

    @Override
    public ResponseLaptop getLaptopById(String token, Long id) {
        Laptop laptop = laptopRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Laptop not found"));

        if (!laptop.getState().equals(AdvertState.APPROVED)) {
            User user = userRepository.findByPhoneNumber(jwtService.extractPhoneNumber(token))
                    .orElseThrow(() -> new RuntimeException("User not found"));

            if (!laptop.getUserId().equals(user.getId())) {
                throw new RuntimeException("Access denied");
            }
        }

        return mapLaptopToDto(id);
    }

    @Override
    @Cacheable(value = "laptops", key = "#root.methodName + '-' + #token + '-' + #limit + '-' + #page")
    public ResponseLaptopPage getAllAdminLaptops(String token, int limit, int page) {
        User user = userRepository.findByPhoneNumber(jwtService.extractPhoneNumber(token))
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getRole().equals(Role.ADMIN)) {
            throw new RuntimeException("Access denied");
        }

        List<Long> ids = laptopRepository.findAll().stream().filter(laptop -> laptop.getState()
                .equals(AdvertState.PENDING)).map(Laptop::getId).toList();

        List<ResponseLaptop> responseLaptops = ids.stream()
                .map(this::mapLaptopToDto).toList();

        int totalCount = responseLaptops.size();
        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) responseLaptops.size() / limit);
        responseLaptops = responseLaptops.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return ResponseLaptopPage.builder().laptops(responseLaptops).totalCount(totalCount).nextPage(nextCursor).build();
    }

    @Override
    public ResponseLaptop getLaptopByIdAdmin(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.extractPhoneNumber(token))
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getRole().equals(Role.ADMIN)) {
            throw new RuntimeException("Access denied");
        }

        return mapLaptopToDto(id);
    }

    @Override
    @Cacheable(value = "laptops", key = "T(String).format('%s-%s-%s', #root.methodName, #userId, #state)")
    public ResponseLaptopPage getUserLaptopsByState(UUID userId, AdvertState state) {
        List<Long> ids = laptopRepository.findAllByUserIdAndState(userId, state);

        List<ResponseLaptop> responseLaptops = ids.stream()
                .map(this::mapLaptopToDto).toList();

        return ResponseLaptopPage.builder().laptops(responseLaptops).totalCount(responseLaptops.size()).nextPage(null).build();
    }

    @Override
    @CacheEvict(value = "laptops", allEntries = true)
    public ResponseCreate createLaptop(String token, RequestLaptop requestLaptop) {
        UUID userId = jwtService.getTokenInfo(token).getUserId();
        Laptop mappedLaptop = laptopMapping.toEntity(requestLaptop);

        if (requestLaptop.getId() != null) {
            Laptop oldLaptop = laptopRepository.findById(requestLaptop.getId())
                    .orElseThrow(() -> new RuntimeException("Laptop not found"));
            if (!oldLaptop.getUserId().equals(userId)) {
                throw new RuntimeException("Access denied");
            }
            else {
                mappedLaptop.setDateCreated(oldLaptop.getDateCreated());
                mappedLaptop.setDateUpdated(oldLaptop.getDateUpdated());
            }
        }

        Brand brand = brandRepository.findById(requestLaptop.getBrandId())
                .orElseThrow(() -> new RuntimeException("Brand not found"));

        mappedLaptop.setBrand(brand);

        District district = districtRepository.findById(requestLaptop.getDistrictId())
                .orElseThrow(() -> new RuntimeException("District not found"));

        mappedLaptop.setDistrict(district);

        mappedLaptop.setUserId(userId);
        mappedLaptop.setState(AdvertState.PENDING);

        Laptop savedLaptop = laptopRepository.save(mappedLaptop);

        return new ResponseCreate(savedLaptop.getId());
    }

    @Override
    @CacheEvict(value = "laptops", allEntries = true)
    public void deleteLaptop(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.extractPhoneNumber(token))
                .orElseThrow(() -> new RuntimeException("User not found"));
        Laptop laptop = laptopRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Laptop not found"));

        if (!user.getRole().equals(Role.ADMIN) && !laptop.getUserId().equals(user.getId()))
            throw new RuntimeException("Access denied");

        laptopRepository.deleteById(id);
    }

    @Override
    @CacheEvict(value = "laptops", allEntries = true)
    public void approveLaptop(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.extractPhoneNumber(token))
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("Access denied");

        Laptop laptop = laptopRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Laptop not found"));

        laptop.setState(AdvertState.APPROVED);
        laptopRepository.save(laptop);
    }

    @Override
    @CacheEvict(value = "laptops", allEntries = true)
    public void rejectLaptop(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.extractPhoneNumber(token))
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("Access denied");

        Laptop laptop = laptopRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Laptop not found"));

        laptop.setState(AdvertState.REJECTED);
        laptopRepository.save(laptop);
    }

}
