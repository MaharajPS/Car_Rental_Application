package com.example.backend.service;


import com.example.backend.model.Booking;
import com.example.backend.model.Car;
import com.example.backend.model.User;
import com.example.backend.repository.BookingRepository;
import com.example.backend.repository.CarRepository;
import com.example.backend.repository.UserRepository;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Paragraph;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;

@Service
public class InvoiceService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private CarRepository carRepository;

    @Autowired
    private UserRepository userRepository;

    public byte[] generateInvoice(Long bookingId) {

        Booking booking = bookingRepository.findById(bookingId).orElseThrow();
        Car car = carRepository.findById(booking.getCarId()).orElseThrow();
        User user = userRepository.findById(booking.getUserId()).orElseThrow();

        ByteArrayOutputStream out = new ByteArrayOutputStream();
        PdfWriter writer = new PdfWriter(out);
        Document document = new Document(new com.itextpdf.kernel.pdf.PdfDocument(writer));

        document.add(new Paragraph("🚗 CAR RENTAL INVOICE").setBold().setFontSize(18));
        document.add(new Paragraph("Invoice ID: INV-" + booking.getId()));
        document.add(new Paragraph(" "));

        document.add(new Paragraph("Customer Details").setBold());
        document.add(new Paragraph("Name: " + user.getName()));
        document.add(new Paragraph("Email: " + user.getEmail()));
        document.add(new Paragraph(" "));

        document.add(new Paragraph("Car Details").setBold());
        document.add(new Paragraph("Car: " + car.getBrand() + " " + car.getModel()));
        document.add(new Paragraph("Price per day: ₹" + booking.getBasePricePerDay()));
        document.add(new Paragraph("Days booked: " + booking.getDaysBooked()));
        document.add(new Paragraph(" "));

        document.add(new Paragraph("Payment Breakdown").setBold());
        document.add(new Paragraph("Subtotal: ₹" +
                (booking.getBasePricePerDay() * booking.getDaysBooked())));
        document.add(new Paragraph("GST (12%): ₹" + booking.getTaxAmount()));
        document.add(new Paragraph("Platform Fee: ₹" + booking.getPlatformFee()));
        document.add(new Paragraph("Total Paid: ₹" + booking.getFinalAmount()).setBold());

        document.add(new Paragraph(" "));
        document.add(new Paragraph("Thank you for choosing CarRent!"));

        document.close();
        return out.toByteArray();
    }
}

