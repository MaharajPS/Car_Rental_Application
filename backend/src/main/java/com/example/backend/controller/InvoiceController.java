package com.example.backend.controller;



import com.example.backend.service.InvoiceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/invoice")
@CrossOrigin(origins = "http://localhost:3000")
public class InvoiceController {

    @Autowired
    private InvoiceService invoiceService;

    @GetMapping("/{bookingId}")
    public byte[] downloadInvoice(@PathVariable Long bookingId) {
        return invoiceService.generateInvoice(bookingId);
    }
}

