package com.example.backend.service;



import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.Collections;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.google.api.client.googleapis.javanet.GoogleNetHttpTransport;
import com.google.api.client.http.FileContent;
import com.google.api.client.json.gson.GsonFactory;
import com.google.api.services.drive.Drive;
import com.google.api.services.drive.model.File;
import com.google.api.services.drive.model.Permission;
import com.google.auth.http.HttpCredentialsAdapter;
import com.google.auth.oauth2.GoogleCredentials;

@Service
public class GoogleDriveService {

    // ✅ YOUR SERVICE ACCOUNT JSON
    private static final String CREDENTIALS_FILE_PATH =
            "src/main/resources/CarRental.json";

    // ✅ IMPORTANT: PUT THE *FOLDER ID INSIDE SHARED DRIVE* HERE
    private static final String SHARED_DRIVE_FOLDER_ID =
            "PASTE_YOUR_SHARED_DRIVE_FOLDER_ID_HERE";

    private Drive getDriveService() throws Exception {
        InputStream in = Files.newInputStream(Path.of(CREDENTIALS_FILE_PATH));

        GoogleCredentials credentials = GoogleCredentials.fromStream(in)
                .createScoped(Collections.singleton("https://www.googleapis.com/auth/drive"));

        return new Drive.Builder(
                GoogleNetHttpTransport.newTrustedTransport(),
                GsonFactory.getDefaultInstance(),
                new HttpCredentialsAdapter(credentials))
                .setApplicationName("CarRentalDrive")
                .build();
    }

    public String uploadImage(MultipartFile file) throws Exception {

        System.out.println("🔹 Uploading to SHARED DRIVE folder...");

        // Save temp file
        Path tempPath = Files.createTempFile("car-", "-" + file.getOriginalFilename());
        Files.copy(file.getInputStream(), tempPath, StandardCopyOption.REPLACE_EXISTING);

        Drive drive = getDriveService();

        File fileMetadata = new File();
        fileMetadata.setName(file.getOriginalFilename());
        fileMetadata.setParents(
                Collections.singletonList(SHARED_DRIVE_FOLDER_ID)
        );

        FileContent mediaContent =
                new FileContent(file.getContentType(), tempPath.toFile());

        File uploadedFile = drive.files()
                .create(fileMetadata, mediaContent)
                .setSupportsAllDrives(true)   // ✅ THIS IS CRITICAL
                .setFields("id")
                .execute();

        System.out.println("✅ Uploaded File ID: " + uploadedFile.getId());

        // Make file publicly viewable
        Permission permission = new Permission()
                .setType("anyone")
                .setRole("reader");

        drive.permissions()
                .create(uploadedFile.getId(), permission)
                .setSupportsAllDrives(true)   // ✅ ALSO CRITICAL
                .execute();

        String publicLink = "https://drive.google.com/uc?id=" + uploadedFile.getId();
        System.out.println("🌐 Public Link: " + publicLink);

        return publicLink;
    }
}
