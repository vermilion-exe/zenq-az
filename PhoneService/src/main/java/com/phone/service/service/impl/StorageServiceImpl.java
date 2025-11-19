package com.phone.service.service.impl;

import com.phone.service.properties.MinioProperties;
import com.phone.service.service.StorageService;
import io.minio.GetObjectArgs;
import io.minio.MinioClient;
import io.minio.PutObjectArgs;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class StorageServiceImpl implements StorageService {

    private final MinioClient minioClient;
    private final MinioProperties minioProperties;

    @Autowired
    public StorageServiceImpl(MinioProperties minioProperties) {
        this.minioProperties = minioProperties;
        minioClient = MinioClient.builder()
                .endpoint(minioProperties.getEndpoint())
                .credentials(minioProperties.getAccessKey(), minioProperties.getSecretKey())
                .build();
    }

    @Override
    public List<String> uploadFiles(List<MultipartFile> files) {
        return files.stream().map(file -> {
            try {
                // handle spaces in file name
                String fileName = Objects.requireNonNull(file.getOriginalFilename())
                        .replace(" ", "_");
                String storedFileName = UUID.randomUUID() + fileName;
                InputStream inputStream = file.getInputStream();

                minioClient.putObject(
                        PutObjectArgs.builder()
                                .bucket(minioProperties.getBucketName())
                                .object(storedFileName)
                                .stream(inputStream, inputStream.available(), -1)
                                .contentType(file.getContentType())
                                .build()
                );

                return minioProperties.getDownloadPath() + storedFileName;
            }
            catch (Exception e) {
                System.out.println("Error occurred while uploading file");
                return null;
            }
        }).toList();
    }

    @Override
    public byte[] downloadFile(String fileName) {
        try {
            return minioClient.getObject(
                    GetObjectArgs.builder()
                            .bucket(minioProperties.getBucketName())
                            .object(fileName)
                            .build()
            ).readAllBytes();
        }
        catch (Exception e) {
            System.out.println("Error occurred while downloading file");
        }
        return null;
    }

}
