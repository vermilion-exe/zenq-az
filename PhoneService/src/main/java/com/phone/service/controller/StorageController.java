package com.phone.service.controller;

import com.phone.service.service.StorageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/v1/zeng/storage")
@RequiredArgsConstructor
public class StorageController {

    private final StorageService storageService;

    @PostMapping(value = "/upload", consumes = "multipart/form-data")
    public List<String> uploadFile(@RequestHeader("Authorization") String token, @RequestParam("files") List<MultipartFile> files) {
        return storageService.uploadFiles(files);
    }

    @GetMapping("/download/{fileName}")
    public ResponseEntity<byte[]> downloadFile(@PathVariable("fileName") String fileName) {
        return ResponseEntity.status(HttpStatus.OK).contentType(MediaType.valueOf("image/png")).body((storageService.downloadFile(fileName)));
    }

}
