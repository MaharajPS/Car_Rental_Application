package com.example.backend.controller;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.dto.CarResponse;
import com.example.backend.model.Car;
import com.example.backend.service.CarService;

@RestController
@RequestMapping("/cars")
@CrossOrigin(origins = "http://localhost:3000")
public class CarController {

    @Autowired
    private CarService service;
    @Autowired
    // private GoogleDriveService driveService;

    @GetMapping
    public List<CarResponse> getAvailableCars() {
        return service.getAvailableCars();
    }

    @PostMapping
    public Car add(@RequestBody Car car) {
        return service.add(car);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    @GetMapping("/owner/{ownerId}")
    public List<Car> getOwnerCars(@PathVariable Long ownerId) {
        return service.getCarsByOwner(ownerId);
    }
    @GetMapping("/{id}")
    public CarResponse getCarById(@PathVariable Long id) {
        Car car = service.getById(id);
        return service.toResponse(car);
    }

    @PutMapping("/{id}")
    public Car updateCar(@PathVariable Long id, @RequestBody Car updated) {
        return service.updateCar(id, updated);
    }
    

    // @PostMapping("/upload-image")
    // public String uploadCarImage(@RequestParam("file") MultipartFile file) {
    //     try {
    //         return driveService.uploadImage(file);
    //     } catch (Exception e) {
    //         e.printStackTrace();
    //         throw new RuntimeException("Image upload failed: " + e.getMessage());
    //     }
    // }





}
