package com.carflair.controller;

import com.carflair.entity.Car;
import com.carflair.service.CarService;
import com.carflair.service.FileStorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/cars")
@CrossOrigin(origins = "*")
public class CarController {

    private final CarService carService;
    private final FileStorageService fileStorageService;

    public CarController(CarService carService, FileStorageService fileStorageService) {
        this.carService = carService;
        this.fileStorageService = fileStorageService;
    }

    @GetMapping("/view")
    public List<Car> viewAll() { return carService.findAll(); }

    @PostMapping(value = "/add", consumes = {"multipart/form-data"})
    public ResponseEntity<?> addCar(@RequestPart("car") Car car, @RequestPart(value="image", required=false) MultipartFile image) {
        try {
            if (image != null && !image.isEmpty()) {
                String filename = fileStorageService.storeFile(image);
                car.setImageUrl("/uploads/" + filename);
            }
            Car saved = carService.save(car);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(e.getMessage());
        }
    }
}