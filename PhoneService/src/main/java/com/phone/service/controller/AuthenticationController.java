package com.phone.service.controller;

import com.phone.service.dto.request.RequestAuthentication;
import com.phone.service.dto.request.RequestChangePassword;
import com.phone.service.dto.request.RequestConfirmCode;
import com.phone.service.dto.request.RequestRegistration;
import com.phone.service.dto.response.ResponseAuthentication;
import com.phone.service.dto.response.ResponseUser;
import com.phone.service.dto.response.ResponseUserAdverts;
import com.phone.service.enums.AdvertState;
import com.phone.service.service.AuthenticationService;
import lombok.RequiredArgsConstructor;
import lombok.SneakyThrows;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/zeng/auth")
@RequiredArgsConstructor
public class AuthenticationController {

    private final AuthenticationService service;

//    @GetMapping("/send-code")
//    public ResponseEntity<Boolean> sendCode(@RequestParam("phoneNumber") String phoneNumber) {
//        return ResponseEntity.ok(service.sendCode(phoneNumber));
//    }

    @PostMapping("/register")
    public void register(@RequestBody RequestRegistration request) {
         service.register(request);
    }

    @PostMapping("/authenticate")
    public void authenticate(@RequestBody RequestAuthentication request) {
        service.authenticate(request);
    }

    @PostMapping("/confirm")
    public ResponseEntity<ResponseAuthentication> confirmUser(@RequestBody RequestConfirmCode confirmCode) {
        return ResponseEntity.ok(service.confirmUser(confirmCode));
    }

    @SneakyThrows
    @PostMapping("/refresh-token")
    public ResponseEntity<ResponseAuthentication> refreshToken(@RequestHeader("refreshToken") String refreshToken) {
        return ResponseEntity.ok(service.refreshToken(refreshToken));
    }

    @PostMapping("/logout")
    public void logout(@RequestHeader("Authorization") String token) {
        service.logout(token);
    }

    @PostMapping("/password/change")
    public ResponseEntity<Boolean> changePassword(@RequestBody RequestChangePassword changePassword) {
        return ResponseEntity.ok(service.changePassword(changePassword));
    }

    @GetMapping
    public ResponseUser getProfileInfo(@RequestHeader("Authorization") String token) {
        return service.getProfileInfo(token);
    }

    @GetMapping("/advert-states")
    public List<String> getAdvertStates() {
        return service.getAdvertStates();
    }

    @GetMapping("/adverts")
    public ResponseUserAdverts getUserAdverts(@RequestHeader("Authorization") String token,
                                              @RequestParam(defaultValue = "APPROVED") String state) {
        return service.getUserAdverts(token, state);
    }

    @GetMapping("/advert-types")
    public List<String> getAdvertTypes() {
        return service.getAdvertTypes();
    }

    @GetMapping("/wishlist")
    public ResponseUserAdverts getWishlist(@RequestHeader("Authorization") String token) {
        return service.getWishlist(token);
    }

    @PostMapping("/wishlist/{id}")
    public void addToWishlist(@RequestHeader("Authorization") String token,
                             @PathVariable Long id,
                             @RequestParam String advertType) {
        service.addToWishlist(token, id, advertType);
    }

    @DeleteMapping("/wishlist/{id}")
    public void removeFromWishlist(@RequestHeader("Authorization") String token,
                                  @PathVariable Long id,
                                  @RequestParam String advertType) {
        service.removeFromWishlist(token, id, advertType);
    }

}
