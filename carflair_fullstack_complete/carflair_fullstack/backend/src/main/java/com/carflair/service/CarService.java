package com.carflair.service;

import com.carflair.entity.Car;
import com.carflair.repository.CarRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CarService {
    private final CarRepository repo;

    public CarService(CarRepository repo) { this.repo = repo; }

    public Car save(Car c) { return repo.save(c); }
    public List<Car> findAll() { return repo.findAll(); }
}