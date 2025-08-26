package com.carflair.controller;

import com.carflair.dto.AuthRequest;
import com.carflair.dto.AuthResponse;
import com.carflair.entity.User;
import com.carflair.security.JwtUtil;
import com.carflair.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;
    private final JwtUtil jwtUtil;

    public AuthController(UserService userService, JwtUtil jwtUtil) {
        this.userService = userService;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        user.setRole(user.getRole()==null?"CUSTOMER":user.getRole());
        // NOTE: Passwords are stored as plain text in this demo. Hash in production!
        User saved = userService.save(user);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest req) {
        Optional<User> u = userService.findByUsername(req.getUsername());
        if (u.isPresent() && u.get().getPassword().equals(req.getPassword())) {
            String token = jwtUtil.generateToken(u.get().getUsername(), u.get().getRole());
            return ResponseEntity.ok(new AuthResponse(token, u.get().getRole()));
        }
        return ResponseEntity.status(401).body("Invalid credentials");
    }
}