package com.example.backend.dto;



import java.time.LocalDate;

public class CarResponse {
    public Long id;
    public String brand;
    public String model;
    public int year;
    public double pricePerDay;
    public String imageUrl;
    public String ownerName;
    public LocalDate availableFrom;
    

    public CarResponse(LocalDate availableFrom, String brand, Long id, String imageUrl, String model, String ownerName, double pricePerDay, int year) {
        this.availableFrom = availableFrom;
        this.brand = brand;
        this.id = id;
        this.imageUrl = imageUrl;
        this.model = model;
        this.ownerName = ownerName;
        this.pricePerDay = pricePerDay;
        this.year = year;
    }

    public CarResponse() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public int getYear() {
        return year;
    }

    public void setYear(int year) {
        this.year = year;
    }

    public double getPricePerDay() {
        return pricePerDay;
    }

    public void setPricePerDay(double pricePerDay) {
        this.pricePerDay = pricePerDay;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getOwnerName() {
        return ownerName;
    }

    public void setOwnerName(String ownerName) {
        this.ownerName = ownerName;
    }

    public LocalDate getAvailableFrom() {
        return availableFrom;
    }

    public void setAvailableFrom(LocalDate availableFrom) {
        this.availableFrom = availableFrom;
    }

    


}

