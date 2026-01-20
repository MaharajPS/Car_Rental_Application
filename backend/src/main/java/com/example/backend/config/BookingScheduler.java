package com.example.backend.config;


import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import com.example.backend.service.BookingService;

@Component
public class BookingScheduler {

    private final BookingService bookingService;

    public BookingScheduler(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    // Runs every 5 minutes to clear expired holds
    @Scheduled(fixedRate = 300000)
    public void clearExpiredHolds() {
        bookingService.releaseExpiredHolds();
    }
}

