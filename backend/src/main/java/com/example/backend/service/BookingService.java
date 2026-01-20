package com.example.backend.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.backend.dto.BookingResponse;
import com.example.backend.model.Booking;
import com.example.backend.model.Car;
import com.example.backend.model.User;
import com.example.backend.repository.BookingRepository;
import com.example.backend.repository.CarRepository;
import com.example.backend.repository.UserRepository;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private CarRepository carRepository;

    @Autowired
    private UserRepository userRepository;

    public Booking createPendingBooking(
        Long userId, Long carId, double amount,
        double basePricePerDay, double tax, double platformFee,
        String sessionId, int daysBooked) {

        Booking booking = new Booking();
        booking.setUserId(userId);
        booking.setCarId(carId);
        booking.setBookingDate(LocalDateTime.now());
        booking.setDaysBooked(daysBooked);
        booking.setBasePricePerDay(basePricePerDay);
        booking.setTaxAmount(tax);
        booking.setPlatformFee(platformFee);
        booking.setFinalAmount(amount);
        booking.setPaymentStatus(Booking.PaymentStatus.PENDING);
        booking.setStripeSessionId(sessionId);
        booking.setHoldExpiresAt(LocalDateTime.now().plusMinutes(10));

        return bookingRepository.save(booking);
    }


    public List<BookingResponse> getOwnerBookings(Long ownerId) {
        List<Car> ownerCars = carRepository.findByOwnerId(ownerId);

        List<Long> carIds = ownerCars.stream()
                .map(Car::getId)
                .toList();

        List<Booking> bookings = bookingRepository.findAll().stream()
                .filter(b -> carIds.contains(b.getCarId()))
                .toList();

        return bookings.stream().map(b -> {
            BookingResponse r = new BookingResponse();
            r.bookingId = b.getId();

            Car car = carRepository.findById(b.getCarId()).orElse(null);
            r.carName = car != null ? car.getBrand() + " " + car.getModel() : "Unknown";

            User user = userRepository.findById(b.getUserId()).orElse(null);
            r.customerName = user != null ? user.getName() : "Unknown";

            r.bookingDate = b.getBookingDate();
            r.daysBooked = b.getDaysBooked();
            r.basePricePerDay = b.getBasePricePerDay();
            r.taxAmount = b.getTaxAmount();
            r.platformFee = b.getPlatformFee();
            r.finalAmount = b.getFinalAmount();


            return r;
        }).toList();
    }



    public void markBookingAsPaid(String sessionId) {
        Optional<Booking> bookingOpt = bookingRepository.findByStripeSessionId(sessionId);

        bookingOpt.ifPresent(b -> {
            b.setPaymentStatus(Booking.PaymentStatus.PAID);
            bookingRepository.save(b);

            // Block car ONLY after payment
            Car car = carRepository.findById(b.getCarId()).orElseThrow();
            car.setAvailableFrom(LocalDate.now().plusDays(b.getDaysBooked()));
            carRepository.save(car);
        });
    }



    public List<Booking> getUserBookings(Long userId) {
        return bookingRepository.findByUserId(userId);
    }
    public void releaseExpiredHolds() {
        List<Booking> pendingBookings = bookingRepository.findAll().stream()
                .filter(b -> b.getPaymentStatus() == Booking.PaymentStatus.PENDING)
                .filter(b -> b.getHoldExpiresAt() != null &&
                        b.getHoldExpiresAt().isBefore(LocalDateTime.now()))
                .toList();

        for (Booking b : pendingBookings) {
            b.setPaymentStatus(Booking.PaymentStatus.FAILED);
            bookingRepository.save(b);
        }
    }

}
