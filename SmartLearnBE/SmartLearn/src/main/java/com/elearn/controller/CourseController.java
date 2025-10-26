package com.elearn.controller;

import com.elearn.dto.CourseDto;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * REST controller for retrieving course data.
 * The data is currently hardcoded for simplicity.
 */
@RestController
@RequestMapping("/api/courses")
public class CourseController {

    /**
     * Define the data structure that will be sent back.
     * Note: In a real app, this data would come from a Service and Repository.
     */
    private final List<CourseDto> availableCourses = List.of(
        new CourseDto(1L, "React Fundamentals", "Build interactive UIs with components and hooks.", 300, 80),
        new CourseDto(2L, "Spring Boot API Basics", "Learn to create robust Java REST services.", 450, 45),
        new CourseDto(3L, "Core Java & OOP", "Master object-oriented programming in Java.", 180, 0),
        new CourseDto(4L, "Introduction to Web Dev", "HTML, CSS, and basic JavaScript essentials.", 200, 100)
    );

    @GetMapping
    public List<CourseDto> getAllCourses() {
        // Endpoint: GET http://localhost:8080/api/courses
        return availableCourses;
    }
}
