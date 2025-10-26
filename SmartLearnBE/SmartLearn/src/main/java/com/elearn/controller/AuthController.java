package com.elearn.controller;

import com.elearn.dto.LoginRequest;
import com.elearn.entity.Users;
import com.elearn.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.annotation.PostConstruct;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // This method runs after the component is initialized to create a default user
    @PostConstruct
    public void init() {
        // Create a default user if one doesn't exist, for testing purposes.
        if (userRepository.findByUsername("user").isEmpty()) {
            userRepository.save(new Users("user", "password"));
            System.out.println(">>> Created default user with username 'user' and password 'password'");
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        // Find the user by username
        return userRepository.findByUsername(loginRequest.getUsername())
                .map(user -> {
                    // Check if the password matches (simple text comparison)
                    if (user.getPassword().equals(loginRequest.getPassword())) {
                        // On success, return the user object (without the password)
                        user.setPassword(null); // Never send the password back to the client
                        return ResponseEntity.ok(user);
                    } else {
                        // If password does not match, return Unauthorized
                        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
                    }
                })
                // If user is not found, return Unauthorized
                .orElse(ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials"));
    }
}

