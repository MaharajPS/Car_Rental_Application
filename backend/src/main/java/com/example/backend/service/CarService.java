package com.example.backend.service;


import com.example.backend.dto.CarResponse;
import com.example.backend.model.Car;
import com.example.backend.model.User;
import com.example.backend.repository.CarRepository;
import com.example.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CarService {

    @Autowired
    private CarRepository repo;

    @Autowired
    private UserRepository userRepository;

    public List<CarResponse> getAvailableCars() {
        return repo.findAll().stream()
            .filter(car -> car.getAvailableFrom() == null ||
                    !car.getAvailableFrom().isAfter(LocalDate.now()))
            .map(car -> {
                CarResponse r = new CarResponse();
                r.id = car.getId();
                r.brand = car.getBrand();
                r.model = car.getModel();
                r.year = car.getYear();
                r.pricePerDay = car.getPricePerDay();
                r.imageUrl = car.getImageUrl();
                r.availableFrom = car.getAvailableFrom();

                User owner = userRepository.findById(car.getOwnerId()).orElse(null);
                r.ownerName = owner != null ? owner.getName() : "Unknown";

                return r;
            })
            .collect(Collectors.toList());
    }

    public Car add(Car car) {
        return repo.save(car);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    public List<Car> getCarsByOwner(Long ownerId) {
        return repo.findByOwnerId(ownerId);
    }

    public Car getById(Long id) {
        return repo.findById(id).orElseThrow();
    }

    public CarResponse toResponse(Car car) {
        CarResponse r = new CarResponse();
        r.id = car.getId();
        r.brand = car.getBrand();
        r.model = car.getModel();
        r.year = car.getYear();
        r.pricePerDay = car.getPricePerDay();
        r.imageUrl = car.getImageUrl();
        r.availableFrom = car.getAvailableFrom();

        User owner = userRepository.findById(car.getOwnerId()).orElse(null);
        r.ownerName = owner != null ? owner.getName() : "Unknown";

        return r;
    }

    public Car updateCar(Long id, Car updated) {
        Car existing = repo.findById(id).orElseThrow();

        existing.setBrand(updated.getBrand());
        existing.setModel(updated.getModel());
        existing.setYear(updated.getYear());
        existing.setPricePerDay(updated.getPricePerDay());
        existing.setImageUrl(updated.getImageUrl());
        existing.setDescription(updated.getDescription());

        return repo.save(existing);
    }


}
