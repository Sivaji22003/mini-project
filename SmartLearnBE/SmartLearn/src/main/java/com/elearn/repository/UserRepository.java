package com.elearn.repository;

import com.elearn.entity.Users; // Importing your specific Users class
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

/**
 * Data access layer for the Users entity.
 * JpaRepository provides basic CRUD methods (save, findById, findAll, etc.).
 */
public interface UserRepository extends JpaRepository<Users, Long> {

    /**
     * Custom finder method to find a user by their username.
     * Note: We use the Users class from the com.elearn.entity package.
     */
    Optional<Users> findByUsername(String username);
}
