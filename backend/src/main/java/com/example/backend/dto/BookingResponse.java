package com.example.backend.dto;

import java.time.LocalDateTime;

public class BookingResponse {
    public Long bookingId;
    public String carName;
    public String customerName;
    public LocalDateTime bookingDate;
    public int daysBooked;
    public double basePricePerDay;
    public double taxAmount;
    public double platformFee;
    public double finalAmount;
    
    public Long getBookingId() {
        return bookingId;
    }
    public void setBookingId(Long bookingId) {
        this.bookingId = bookingId;
    }
    public String getCarName() {
        return carName;
    }
    public void setCarName(String carName) {
        this.carName = carName;
    }
    public String getCustomerName() {
        return customerName;
    }
    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }
    public LocalDateTime getBookingDate() {
        return bookingDate;
    }
    public void setBookingDate(LocalDateTime bookingDate) {
        this.bookingDate = bookingDate;
    }
    public int getDaysBooked() {
        return daysBooked;
    }
    public void setDaysBooked(int daysBooked) {
        this.daysBooked = daysBooked;
    }
    public double getBasePricePerDay() {
        return basePricePerDay;
    }
    public void setBasePricePerDay(double basePricePerDay) {
        this.basePricePerDay = basePricePerDay;
    }
    public double getTaxAmount() {
        return taxAmount;
    }
    public void setTaxAmount(double taxAmount) {
        this.taxAmount = taxAmount;
    }
    public double getPlatformFee() {
        return platformFee;
    }
    public void setPlatformFee(double platformFee) {
        this.platformFee = platformFee;
    }
    public double getFinalAmount() {
        return finalAmount;
    }
    public void setFinalAmount(double finalAmount) {
        this.finalAmount = finalAmount;
    }
}

