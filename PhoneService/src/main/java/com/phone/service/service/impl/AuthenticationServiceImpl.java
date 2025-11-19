package com.phone.service.service.impl;

import com.phone.service.client.MessagingClientExternal;
import com.phone.service.config.JwtService;
import com.phone.service.dto.request.RequestAuthentication;
import com.phone.service.dto.request.RequestChangePassword;
import com.phone.service.dto.request.RequestConfirmCode;
import com.phone.service.dto.request.RequestRegistration;
import com.phone.service.dto.response.ResponseAuthentication;
import com.phone.service.dto.response.ResponseTokenInfo;
import com.phone.service.dto.response.ResponseUser;
import com.phone.service.dto.response.ResponseUserAdverts;
import com.phone.service.entity.Token;
import com.phone.service.entity.User;
import com.phone.service.entity.Wishlist;
import com.phone.service.entity.WishlistItem;
import com.phone.service.enums.AdvertState;
import com.phone.service.enums.AdvertType;
import com.phone.service.enums.Role;
import com.phone.service.enums.TokenType;
import com.phone.service.exception.NotFoundException;
import com.phone.service.repository.*;
import com.phone.service.service.*;
import lombok.RequiredArgsConstructor;
import org.checkerframework.checker.units.qual.A;
import org.springframework.data.crossstore.ChangeSetPersister;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Service
@RequiredArgsConstructor
public class AuthenticationServiceImpl implements AuthenticationService {

    private final UserRepository userRepository;
    private final TokenRepository tokenRepository;
    private final WishlistRepository wishlistRepository;
    private final PhoneService phoneService;
    private final TabletService tabletService;
    private final SimService simService;
    private final AccessoryService accessoryService;
    private final LaptopService laptopService;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;
    private final MessagingClientExternal messagingClient;

    private Long sendCode(String phoneNumber) {
        // Todo: implement sending code to the phone number
        Long code = generateConfirmCode();
        messagingClient.sendOTP(phoneNumber, code);
        return code;
    }

    @Override
    public void register(RequestRegistration request) {
        userRepository.findByPhoneNumber(request.getPhoneNumber()).ifPresent(user -> {
            throw new RuntimeException("User with this phone number already exists");
        });

        //Long confirmCode = generateConfirmCode();
        User user = new User();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setPhoneNumber(request.getPhoneNumber());
        user.setRole(Role.USER);

        Long confirmCode = sendCode(request.getPhoneNumber());
        user.setCode(confirmCode);
        user.setCodeSentAt(LocalDateTime.now());
        userRepository.save(user);
//        if(savedUser.getId() != null) {
//            var jwtToken = jwtService.generateToken(savedUser);
//            var refreshToken = jwtService.generateRefreshToken(savedUser);
//            saveUserToken(savedUser, jwtToken);
//
//            return ResponseAuthentication.builder().accessToken(jwtToken).refreshToken(refreshToken).build();
//        }
    }

    @Override
    public void authenticate(RequestAuthentication request) {
        Optional<User> userOptional = userRepository.findByPhoneNumber(request.getPhoneNumber());
        if(userOptional.isEmpty()) {
            throw new RuntimeException("User not found");
        }

        User user = userOptional.get();
        if(!user.getActive()) {
            throw new RuntimeException("User is not active");
        }

        ZoneId zoneId = ZoneId.systemDefault();
        LocalDateTime codeSentAt = user.getCodeSentAt().atZone(zoneId).toLocalDateTime();
        LocalDateTime now = LocalDateTime.now(zoneId);
        if(codeSentAt.plusMinutes(5).isAfter(now)) {
            throw new RuntimeException("Use the code within 5 minutes");
        }

        Long confirmCode = sendCode(request.getPhoneNumber());
        user.setCode(confirmCode);
        user.setCodeSentAt(LocalDateTime.now());
        userRepository.save(user);

        //authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.getPhoneNumber(), request.getPassword()));

//        var jwtToken = jwtService.generateToken(user);
//        var refreshToken = jwtService.generateRefreshToken(user);
//        revokeAllPreviousTokens(user);
//        saveUserToken(user, jwtToken);
//
//        return ResponseAuthentication.builder().accessToken(jwtToken).refreshToken(refreshToken).userId(user.getId()).build();
    }

    private void saveUserToken(User user, String jwtToken) {
        var token = Token.builder().token(jwtToken).user(user).tokenType(TokenType.BEARER).expired(false).revoked(false).build();
        tokenRepository.save(token);
    }

    private Long generateConfirmCode() {
        SecureRandom random = new SecureRandom();
        StringBuilder confirmationCode = new StringBuilder();
        confirmationCode.append(random.nextInt(9) + 1);
        confirmationCode.append(IntStream.range(1, 6).mapToObj(i -> String.valueOf(random.nextInt(10))).collect(Collectors.joining()));
        while (confirmationCode.length() < 6) {
            confirmationCode.append("0");
        }
        return Long.parseLong(confirmationCode.toString());
    }

    @Override
    public ResponseAuthentication confirmUser(RequestConfirmCode confirmCode) {
        Optional<User> userOptional = userRepository.findByPhoneNumber(confirmCode.getPhoneNumber());
        if(userOptional.isEmpty()) {
            throw new RuntimeException("User not found");
        }

        User user = userOptional.get();
        if(!user.getCode().equals(confirmCode.getConfirmCode()))
            throw new RuntimeException("Invalid code");

        if(!user.getActive()) {
            user.setActive(true);
            userRepository.save(user);
        }

        var jwtToken = jwtService.generateToken(user);
        var refreshToken = jwtService.generateRefreshToken(user);
        revokeAllPreviousTokens(user);
        saveUserToken(user, jwtToken);

        return ResponseAuthentication.builder().accessToken(jwtToken).refreshToken(refreshToken).userId(user.getId()).build();
    }

    @Override
    public ResponseAuthentication refreshToken(String refreshToken) {
        if(refreshToken == null || !refreshToken.startsWith("Bearer ")) {
            throw new RuntimeException("Invalid refresh token");
        }

        String phoneNumber = jwtService.extractPhoneNumber(refreshToken);
        Optional<User> user = userRepository.findByPhoneNumber(phoneNumber);
        if(user.isEmpty())
            throw new RuntimeException("User not found");

        var jwtToken = jwtService.generateToken(user.get());
        var newRefreshToken = jwtService.generateRefreshToken(user.get());
        revokeAllPreviousTokens(user.get());
        saveUserToken(user.get(), jwtToken);
        return ResponseAuthentication.builder().accessToken(jwtToken).refreshToken(newRefreshToken).userId(user.get().getId()).build();
    }

    @Override
    public void logout(String token) {
        ResponseTokenInfo tokenInfo = jwtService.getTokenInfo(token);
        User user = userRepository.findById(tokenInfo.getUserId())
                .orElseThrow();
        revokeAllPreviousTokens(user);
    }

    private void revokeAllPreviousTokens(User user) {
        tokenRepository.findAllValidTokensByUser(user.getId()).forEach(token -> {
            token.setRevoked(true);
            tokenRepository.save(token);
        });
    }

    @Override
    public Boolean changePassword(RequestChangePassword changePassword) {
        Optional<User> userOptional = userRepository.findByPhoneNumber(changePassword.getPhoneNumber());
        if(userOptional.isEmpty()) {
            throw new RuntimeException("User not found");
        }

        User user = userOptional.get();
        if(user.getCode().equals(changePassword.getConfirmCode()) && changePassword.getNewPassword().equals(changePassword.getConfirmPassword())) {
            if(passwordEncoder.matches(changePassword.getNewPassword(), user.getPassword())) {
                throw new RuntimeException("New password must be different from the old one");
            }
            user.setPassword(passwordEncoder.encode(changePassword.getNewPassword()));
            userRepository.save(user);
            return true;
        }

        return false;
    }

    @Override
    public ResponseUser getProfileInfo(String token) {
        UUID userId = jwtService.getTokenInfo(token).getUserId();
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseUser.builder()
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .phoneNumber(user.getPhoneNumber())
                .build();
    }

    @Override
    public List<String> getAdvertStates() {
        return AdvertState.getAllValues();
    }

    @Override
    public List<String> getAdvertTypes() {
        return AdvertType.getAllValues();
    }

    @Override
    public ResponseUserAdverts getUserAdverts(String token, String state) {
        ResponseUserAdverts responseUserAdverts = new ResponseUserAdverts();
        UUID userId = jwtService.getTokenInfo(token).getUserId();
        AdvertState advertState = AdvertState.valueOf(state);
        responseUserAdverts.setPhones(phoneService.getUserPhonesByState(userId, advertState).getPhones());
        responseUserAdverts.setTablets(tabletService.getUserTabletsByState(userId, advertState).getTablets());
        responseUserAdverts.setSims(simService.getUserSimsByState(userId, advertState).getSims());
        responseUserAdverts.setAccessories(accessoryService.getUserAccessoriesByState(userId, advertState).getAccessories());
        responseUserAdverts.setLaptops(laptopService.getUserLaptopsByState(userId, advertState).getLaptops());

        return responseUserAdverts;
    }

    @Override
    public ResponseUserAdverts getWishlist(String token) {
        UUID userId = jwtService.getTokenInfo(token).getUserId();
        Wishlist wishlist = wishlistRepository.findByUserId(userId)
                .orElseThrow(() -> new NotFoundException("Wishlist not found"));

        ResponseUserAdverts responseUserAdverts = new ResponseUserAdverts();
        responseUserAdverts.setPhones(phoneService.mapPhonesToDto(wishlist.getItems().stream()
                .filter(item -> item.getAdvertType().equals(AdvertType.PHONE)).map(WishlistItem::getAdvertId).collect(Collectors.toList())));
        responseUserAdverts.setTablets(tabletService.mapTabletsToDto(wishlist.getItems().stream()
                .filter(item -> item.getAdvertType().equals(AdvertType.TABLET)).map(WishlistItem::getAdvertId).collect(Collectors.toList())));
        responseUserAdverts.setAccessories(accessoryService.mapAccessoriesToDto(wishlist.getItems().stream()
                .filter(item -> item.getAdvertType().equals(AdvertType.ACCESSORY)).map(WishlistItem::getAdvertId).collect(Collectors.toList())));
        responseUserAdverts.setSims(simService.mapSimsToDto(wishlist.getItems().stream()
                .filter(item -> item.getAdvertType().equals(AdvertType.SIM)).map(WishlistItem::getAdvertId).collect(Collectors.toList())));
        responseUserAdverts.setLaptops(laptopService.mapLaptopsToDto(wishlist.getItems().stream()
                .filter(item -> item.getAdvertType().equals(AdvertType.LAPTOP)).map(WishlistItem::getAdvertId).collect(Collectors.toList())));

        return responseUserAdverts;
    }

    @Override
    public void addToWishlist(String token, Long advertId, String advertType) {
        UUID userId = jwtService.getTokenInfo(token).getUserId();
        Wishlist wishlist = wishlistRepository.findByUserId(userId)
                .orElse(new Wishlist(userId));

        if (!isApprovedAdvert(token, advertId, AdvertType.valueOf(advertType)))
            throw new NotFoundException("Cannot add advert to wishlist");

        if(wishlist.getItems()==null)
            wishlist.setItems(new ArrayList<>());

        if (wishlist.getItems().stream().anyMatch(item -> item.getAdvertId().equals(advertId) &&
                item.getAdvertType().equals(AdvertType.valueOf(advertType))))
            throw new RuntimeException("Item already in wishlist");

        WishlistItem wishlistItem = new WishlistItem();
        wishlistItem.setAdvertId(advertId);
        wishlistItem.setAdvertType(AdvertType.valueOf(advertType));
        wishlistItem.setWishlist(wishlist);

        wishlist.getItems().add(wishlistItem);
        wishlistRepository.save(wishlist);
    }

    private boolean isApprovedAdvert(String token, Long advertId, AdvertType advertType) {
        return switch (advertType) {
            case PHONE -> phoneService.getById(token, advertId) != null;
            case TABLET -> tabletService.getById(token, advertId) != null;
            case SIM -> simService.getSimById(token, advertId) != null;
            case ACCESSORY -> accessoryService.getAccessoryById(token, advertId) != null;
            default -> false;
        };
    }

    @Override
    public void removeFromWishlist(String token, Long advertId, String advertType) {
        UUID userId = jwtService.getTokenInfo(token).getUserId();
        Wishlist wishlist = wishlistRepository.findByUserId(userId)
                .orElseThrow(() -> new NotFoundException("Wishlist not found"));
        if (wishlist.getItems() == null)
            throw new NotFoundException("Item not found in wishlist");

        WishlistItem wishlistItem = wishlist.getItems().stream()
                .filter(item -> item.getAdvertId().equals(advertId) && item.getAdvertType().equals(AdvertType.valueOf(advertType)))
                .findFirst()
                .orElseThrow(() -> new NotFoundException("Item not found in wishlist"));

        wishlist.getItems().remove(wishlistItem);
        wishlistRepository.save(wishlist);
    }

}
