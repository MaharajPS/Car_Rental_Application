package com.example.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.model.Car;
import com.example.backend.repository.CarRepository;
import com.example.backend.service.BookingService;
import com.stripe.Stripe;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;

@RestController
@RequestMapping("/payment")
@CrossOrigin(origins = "http://localhost:3000")
public class PaymentController {

    @Value("${stripe.secret.key}")
    private String stripeKey;

    @Autowired
    private BookingService bookingService;
    @Autowired
    private CarRepository carRepository;

    @PostMapping("/create-session")
        public String createSession(
                @RequestParam Long userId,
                @RequestParam Long carId,
                @RequestParam int daysBooked) throws Exception {

        Stripe.apiKey = stripeKey;

        Car car = carRepository.findById(carId).orElseThrow();

        double basePricePerDay = car.getPricePerDay();
        double subTotal = basePricePerDay * daysBooked;

        // ✅ Add real business charges
        double tax = subTotal * 0.12;          // 12% GST
        double platformFee = 199;              // fixed platform fee
        double finalAmount = subTotal + tax + platformFee;

        SessionCreateParams params =
                SessionCreateParams.builder()
                        .addPaymentMethodType(SessionCreateParams.PaymentMethodType.CARD)
                        .setMode(SessionCreateParams.Mode.PAYMENT)
                        .setSuccessUrl(
                                "http://localhost:3000/payment-pending?session_id={CHECKOUT_SESSION_ID}"
                        )
                        .setCancelUrl("http://localhost:3000/cancel")
                        .addLineItem(
                                SessionCreateParams.LineItem.builder()
                                        .setQuantity(1L)
                                        .setPriceData(
                                                SessionCreateParams.LineItem.PriceData.builder()
                                                        .setCurrency("inr")
                                                        .setUnitAmount((long) (finalAmount * 100))
                                                        .setProductData(
                                                                SessionCreateParams.LineItem
                                                                        .PriceData.ProductData
                                                                        .builder()
                                                                        .setName(
                                                                                car.getBrand() + " " + car.getModel()
                                                                        )
                                                                        .build()
                                                        )
                                                        .build()
                                        )
                                        .build()
                        )
                        .build();

        Session session = Session.create(params);

        bookingService.createPendingBooking(
                userId,
                carId,
                finalAmount,
                basePricePerDay,
                tax,
                platformFee,
                session.getId(),
                daysBooked
        );

        return session.getUrl();
        }


    @PostMapping("/confirm-payment")
    public void confirmPayment(@RequestParam String sessionId) {
        bookingService.markBookingAsPaid(sessionId);
    }
}
