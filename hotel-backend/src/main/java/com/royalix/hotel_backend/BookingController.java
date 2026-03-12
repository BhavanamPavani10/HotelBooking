package com.royalix.hotelbackend;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    @Autowired
    private BookingRepository bookingRepository;

    @PostMapping
    public ResponseEntity<String> createBooking(@Valid @RequestBody Booking booking) {
        try {
            bookingRepository.save(booking);
            return ResponseEntity.ok("Booking saved successfully");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Failed to save booking: " + e.getMessage());
        }
    }
}