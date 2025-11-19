package com.phone.service.service;

import com.phone.service.dto.request.RequestAuthentication;
import com.phone.service.dto.request.RequestChangePassword;
import com.phone.service.dto.request.RequestConfirmCode;
import com.phone.service.dto.request.RequestRegistration;
import com.phone.service.dto.response.ResponseAuthentication;
import com.phone.service.dto.response.ResponseUser;
import com.phone.service.dto.response.ResponseUserAdverts;
import org.springframework.http.ResponseEntity;

import java.util.List;

public interface AuthenticationService {

    void register(RequestRegistration request);
    void authenticate(RequestAuthentication request);
    ResponseAuthentication confirmUser(RequestConfirmCode confirmCode);
    ResponseAuthentication refreshToken(String refreshToken);
    void logout(String token);
    Boolean changePassword(RequestChangePassword changePassword);
    ResponseUser getProfileInfo(String token);
    List<String> getAdvertStates();
    List<String> getAdvertTypes();
    ResponseUserAdverts getUserAdverts(String token, String state);
    ResponseUserAdverts getWishlist(String token);
    void addToWishlist(String token, Long advertId, String advertType);
    void removeFromWishlist(String token, Long advertId, String advertType);

}
