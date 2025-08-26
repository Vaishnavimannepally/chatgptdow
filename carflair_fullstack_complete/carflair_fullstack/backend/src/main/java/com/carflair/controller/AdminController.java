package com.carflair.controller;

import com.carflair.entity.Booking;
import com.carflair.repository.BookingRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/admin")
public class AdminController {

    private final BookingRepository bookingRepository;

    public AdminController(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    @PutMapping("/bookings/{id}/approve")
    public ResponseEntity<?> approve(@PathVariable Long id) {
        var b = bookingRepository.findById(id).orElseThrow();
        b.setStatus("APPROVED");
        bookingRepository.save(b);
        return ResponseEntity.ok(b);
    }
}