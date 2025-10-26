package com.elearn.dto; // Using the new base package structure

/**
 * Data Transfer Object for handling incoming login requests from the frontend.
 * It strictly holds the username and password from the login form.
 */
public class LoginRequest {
    private String username;
    private String password;

    // Default constructor
    public LoginRequest() {
    }

    // --- Getters and Setters ---
    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}