package com.example.demo.controller;

import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")

public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // Signup
    @PostMapping("/signup")
    public User signup(
            @RequestBody User user
    ) {

        return userRepository.save(user);
    }

    // Login
    @PostMapping("/login")
    public String login(
            @RequestBody User user
    ) {

        User existingUser =
                userRepository
                        .findByEmail(
                                user.getEmail()
                        )
                        .orElse(null);

        if (
                existingUser != null &&
                        existingUser
                                .getPassword()
                                .equals(user.getPassword())
        ) {

            return "Login Successful";
        }

        return "Invalid Credentials";
    }
}