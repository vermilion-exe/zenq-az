package com.phone.service.service.impl;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.phone.service.client.MessagingClientExternal;
import com.phone.service.config.JwtService;
import com.phone.service.dto.request.RequestData;
import com.phone.service.dto.request.RequestPhone;
import com.phone.service.dto.response.ResponseCreate;
import com.phone.service.dto.response.ResponsePage;
import com.phone.service.dto.response.ResponsePhone;
import com.phone.service.entity.Brand;
import com.phone.service.entity.Model;
import com.phone.service.entity.Phone;
import com.phone.service.entity.User;
import com.phone.service.enums.AdvertState;
import com.phone.service.enums.Role;
import com.phone.service.enums.SortByType;
import com.phone.service.mapping.PhoneMapping;
import com.phone.service.repository.*;
import com.phone.service.service.PhoneService;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
public class PhoneServiceImpl implements PhoneService {

    private final PhoneRepository phoneRepository;
    private final PhoneMapping phoneMapping;
    private final JwtService jwtService;
    private final BrandRepository brandRepository;
    private final ModelRepository modelRepository;
    private final UserRepository userRepository;
    private final DistrictRepository districtRepository;
    private final MessagingClientExternal messagingClientExternal;

    @Override
    @Cacheable(value = "phones", key = "#root.methodName + '-' + #brandIds + '-' + #modelIds + '-' + #ramSizeIds + '-' + #storageSizeIds + '-' + #displayIds + '-' + #districtId + '-' + #minPrice + '-' + #maxPrice + '-' + #sortByType + '-' + #searchQuery + '-' + #limit + '-' + #page")
    public ResponsePage getAllPhones(List<Long> brandIds, List<Long> modelIds, List<Long> ramSizeIds, List<Long> storageSizeIds, List<Long> displayIds, Long districtId, Double minPrice, Double maxPrice, String sortByType, String searchQuery, Integer limit, Integer page) {
        List<Long> phoneIds = phoneRepository.findAllIdsWithFilter(brandIds, modelIds, ramSizeIds, storageSizeIds, displayIds, districtId, minPrice, maxPrice);

        ObjectMapper mapper = new ObjectMapper();
        List<ResponsePhone> responsePhones = phoneIds.stream().map(id -> {
            String json = phoneRepository.mapPhoneToDto(id);
            try {
                return mapper.readValue(json, ResponsePhone.class);
            } catch (Exception e) {
                return null;
            }
        }).filter(Objects::nonNull).toList();

        int totalCount = responsePhones.size();

        if(sortByType!=null)
            responsePhones = sortPhones(responsePhones, sortByType);

        if(searchQuery!=null)
            responsePhones = applySearchQuery(responsePhones, searchQuery);

        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) responsePhones.size() / limit);
        responsePhones = responsePhones.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return ResponsePage.builder().phones(responsePhones).totalCount(totalCount).nextCursor(nextCursor).build();
    }

    private List<ResponsePhone> sortPhones(List<ResponsePhone> phones, String sortByType) {
        List<ResponsePhone> result = new ArrayList<>(phones);

        switch (SortByType.valueOf(sortByType)) {
            case PRICE_ASC:
                result.sort(Comparator.comparing(ResponsePhone::getPrice));
                break;
            case PRICE_DESC:
                result.sort(Comparator.comparing(ResponsePhone::getPrice).reversed());
                break;
            case DATE_ASC:
                result.sort(Comparator.comparing(ResponsePhone::getDateCreated));
                break;
            case DATE_DESC:
                result.sort(Comparator.comparing(ResponsePhone::getDateCreated).reversed());
                break;
            default:
                break;
        }

        return result;
    }

    private List<ResponsePhone> applySearchQuery(List<ResponsePhone> phones, String searchQuery) {
         return phones.
                stream().
                filter(phone ->
                        phone.getModel().getName().contains(searchQuery) ||
                        phone.getBrand().getName().contains(searchQuery)
                ).toList();
    }

    @Override
    public List<ResponsePhone> mapPhonesToDto(List<Long> ids) {
        ObjectMapper mapper = new ObjectMapper();
        return ids.stream().map(id -> {
            String json = phoneRepository.mapPhoneToDto(id);
            try {
                return mapper.readValue(json, ResponsePhone.class);
            } catch (Exception e) {
                return null;
            }
        }).filter(Objects::nonNull).toList();
    }

    @Override
    public ResponsePage getAllPhonesToday(Integer limit, Integer page) {
        List<Long> phoneIds = phoneRepository.findAllTodayIds();

        List<ResponsePhone> responsePhones = mapPhonesToDto(phoneIds);

        int totalCount = responsePhones.size();

        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) responsePhones.size() / limit);
        responsePhones = responsePhones.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return ResponsePage.builder().phones(responsePhones)
                .totalCount(totalCount)
                .nextCursor(nextCursor).build();
    }

    @Override
    //@Cacheable(value = "phones", key = "#root.methodName + '-' + #token + '-' + #id")
    public ResponsePhone getById(String token, Long id) {
        Phone phone = phoneRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Phone not found"));

        if (token == null && !phone.getState().equals(AdvertState.APPROVED))
            throw new RuntimeException("Cannot view this advert!");
        else if (token != null) {
            User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            if (!phone
                    .getState().equals(AdvertState.APPROVED) &&
                    !phone.getUserId().equals(user.getId()))
                throw new RuntimeException("Cannot view this advert!");
        }

        String json = phoneRepository.mapPhoneToDto(id);
        ObjectMapper mapper = new ObjectMapper();
        try {
            return mapper.readValue(json, ResponsePhone.class);
        } catch (Exception e) {
            return null;
        }
    }

    @Override
    @Cacheable(value = "phones", key = "#root.methodName + '-' + #token + '-' + #limit + '-' + #page")
    public ResponsePage getAllAdminPhones(String token, Integer limit, Integer page) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if(!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("Unauthorized access!");

        List<Long> phoneIds = phoneRepository.findAllPendingIds();

        ObjectMapper mapper = new ObjectMapper();
        List<ResponsePhone> responsePhones = phoneIds.stream().map(id -> {
            String json = phoneRepository.mapPhoneToDto(id);
            try {
                return mapper.readValue(json, ResponsePhone.class);
            } catch (Exception e) {
                return null;
            }
        }).filter(Objects::nonNull).toList();

        int totalCount = responsePhones.size();

        int offset = (page - 1) * limit;
        int lastPage = (int) Math.ceil((double) responsePhones.size() / limit);
        responsePhones = responsePhones.stream().skip(offset).limit(limit).toList();
        Integer nextCursor = lastPage > page ? page + 1 : null;

        return ResponsePage.builder().phones(responsePhones).totalCount(totalCount).nextCursor(nextCursor).build();
    }

    @Override
    //@Cacheable(value = "phones", key = "#root.methodName + '-' + #token + '-' + #id")
    public ResponsePhone getByIdAdmin(String token, Long id) {
        if (!phoneRepository.existsById(id))
            throw new RuntimeException("Phone not found");

        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if(!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("Unauthorized access!");

        String json = phoneRepository.mapPhoneToDto(id);
        ObjectMapper mapper = new ObjectMapper();
        try {
            return mapper.readValue(json, ResponsePhone.class);
        } catch (Exception e) {
            return null;
        }
    }

    @Override
    @CacheEvict(value = "phones", allEntries = true)
    public ResponseCreate createPhone(String token, RequestPhone request) {
        UUID userId = jwtService.getTokenInfo(token).getUserId();
        Phone mappedPhone = phoneMapping.toEntity(request);

        if(request.getId()!=null) {
            Phone oldPhone = phoneRepository.findById(request.getId()).orElse(null);
            if(oldPhone!=null)
                if(!userId.equals(oldPhone.getUserId()))
                    throw new RuntimeException("You can't update this phone");
            else {
                mappedPhone.setDateCreated(oldPhone.getDateCreated());
                mappedPhone.setDateUpdated(new Date());
            }
        }

        mappedPhone.setUserId(userId);
        Optional<Brand> brand = brandRepository.findById(request.getBrandId());
        if(brand.isEmpty())
            throw new RuntimeException("Brand not found");
        Optional<Model> model = modelRepository.findById(request.getModelId());
        if(model.isEmpty())
            throw new RuntimeException("Model not found");
        else if(!model.get().getBrand().getId().equals(brand.get().getId()))
            throw new RuntimeException("Model not found for this brand");

        mappedPhone.setDistrict(districtRepository.findById(request.getDistrictId())
                .orElseThrow(() -> new RuntimeException("District not found")));

        mappedPhone.setModel(model.get());

        mappedPhone.setState(AdvertState.PENDING);

        Phone savedPhone = phoneRepository.save(mappedPhone);

        return new ResponseCreate(savedPhone.getId());
    }

    @Override
    @CacheEvict(value = "phones", allEntries = true)
    public void deletePhoneById(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Phone phone = phoneRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Phone not found"));

        if(!phone.getUserId().equals(user.getId()) && !user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("You can't delete this phone");

        phoneRepository.delete(phone);
    }

    @Override
    @CacheEvict(value = "phones", allEntries = true)
    public void approvePhone(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Phone phone = fetchPhoneAdmin(user, id);

        phone.setState(AdvertState.APPROVED);
        phoneRepository.save(phone);

        User phoneOwner = userRepository.findById(phone.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        messagingClientExternal.sendPostResult(phoneOwner.getPhoneNumber(), phone.getId(), true);
    }

    @Override
    @CacheEvict(value = "phones", allEntries = true)
    public void rejectPhone(String token, Long id) {
        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Phone phone = fetchPhoneAdmin(user, id);

        phone.setState(AdvertState.REJECTED);
        phoneRepository.save(phone);

        User phoneOwner = userRepository.findById(phone.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        messagingClientExternal.sendPostResult(phoneOwner.getPhoneNumber(), phone.getId(), false);
    }

    private Phone fetchPhoneAdmin(User user, Long id) {
        if(!user.getRole().equals(Role.ADMIN))
            throw new RuntimeException("You can't update this phone");

        return phoneRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Phone not found"));
    }

//    @Override
//    public void toggleStatus(String token, Long id) {
//        User user = userRepository.findByPhoneNumber(jwtService.getTokenInfo(token).getPhoneNumber())
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        if(!user.getRole().equals(Role.ADMIN))
//            throw new RuntimeException("You can't update this phone");
//
//        Phone phone = phoneRepository.findById(id)
//                .orElseThrow(() -> new RuntimeException("Phone not found"));
//
//        //phone.setIsActive(!phone.getIsActive());
//        phoneRepository.save(phone);
//    }

//    @Override
//    public void parseData(RequestData data) {
//        for (String phone : data.getPhones()) {
//            if(phone.startsWith("iPhone")) {
//                phone = phone.substring(7);
//                saveModel(1L, phone);
//            }
//            else if (phone.startsWith("Samsung")) {
//                phone = phone.substring(8);
//                saveModel(2L, phone);
//            }
//            else if (phone.startsWith("Google")) {
//                phone = phone.substring(7);
//                saveModel(4L, phone);
//            }
//            else if (phone.startsWith("Xiaomi")) {
//                phone = phone.substring(7);
//                saveModel(5L, phone);
//            }
//            else if (phone.startsWith("Huawei")) {
//                phone = phone.substring(7);
//                saveModel(6L, phone);
//            }
//            else if (phone.startsWith("OnePlus")) {
//                phone = phone.substring(8);
//                saveModel(3L, phone);
//            }
//            else if (phone.startsWith("Xperia")) {
//                saveModel(7L, phone);
//            }
//            else if (phone.startsWith("Nokia")) {
//                phone = phone.substring(6);
//                saveModel(8L, phone);
//            }
//            else if (phone.startsWith("Oppo")) {
//                phone = phone.substring(5);
//                saveModel(9L, phone);
//            }
//            else if (phone.startsWith("POCO")) {
//                phone = phone.substring(5);
//                saveModel(10L, phone);
//            }
//            else if (phone.startsWith("Nothing")) {
//                phone = phone.substring(8);
//                saveModel(11L, phone);
//            }
//            else if (phone.startsWith("TCL")) {
//                phone = phone.substring(4);
//                saveModel(12L, phone);
//            }
//            else if (phone.startsWith("Moto")) {
//                saveModel(13L, phone);
//            }
//            else if (phone.startsWith("Infinix")) {
//                phone = phone.substring(8);
//                saveModel(14L, phone);
//            }
//            else if (phone.startsWith("Tecno")) {
//                phone = phone.substring(6);
//                saveModel(15L, phone);
//            }
//            else if (phone.startsWith("Asus")) {
//                phone = phone.substring(5);
//                saveModel(16L, phone);
//            }
//            else if (phone.startsWith("Vivo")) {
//                phone = phone.substring(5);
//                saveModel(17L, phone);
//            }
//            else if (phone.startsWith("Itel")) {
//                phone = phone.substring(5);
//                saveModel(18L, phone);
//            }
//            else if (phone.startsWith("Honor")) {
//                phone = phone.substring(6);
//                saveModel(19L, phone);
//            }
//            else if (phone.startsWith("Blackview")) {
//                phone = phone.substring(10);
//                saveModel(20L, phone);
//            }
//        }
//    }

    @Override
    public void parseData(RequestData data) {
        for (String val : data.getPhones()) {
            System.out.printf("INSERT INTO phonedb_data.district (name) VALUES ('%s');%n", val);
        }
    }

    private void saveModel(long brandId, String name) {
        Model model = new Model();
        Optional<Brand> brand = brandRepository.findById(brandId);
        if(brand.isEmpty())
            throw new RuntimeException("Brand not found");
        model.setBrand(brand.get());
        model.setName(name);
        modelRepository.save(model);
    }

    @Override
    @Cacheable(value = "phones", key = "T(String).format('%s-%s-%s', #root.methodName, #userId, #state)")
    public ResponsePage getUserPhonesByState(UUID userId, AdvertState state) {
        List<Long> phones = phoneRepository.findAllIdsByUserIdAndState(userId, state);
        ObjectMapper mapper = new ObjectMapper();
        return new ResponsePage(phones.stream().map(phoneId -> {
            try {
                return mapper.readValue(phoneRepository.mapPhoneToDto(phoneId), ResponsePhone.class);
            } catch (Exception e) {
                return null;
            }
        }).filter(Objects::nonNull).toList(), 0, 0);
    }

}
