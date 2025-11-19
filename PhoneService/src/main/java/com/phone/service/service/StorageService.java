package com.phone.service.service;

import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface StorageService {

    List<String> uploadFiles(List<MultipartFile> files);
    byte[] downloadFile(String fileName);

}
