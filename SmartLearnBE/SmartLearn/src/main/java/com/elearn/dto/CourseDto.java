package com.elearn.dto;

/**
 * Data Transfer Object for Course information.
 * This defines the exact structure of the JSON data sent to the React frontend.
 */
public record CourseDto(
    Long id,
    String title,
    String description,
    int durationMinutes,
    int progressPercentage
) {}
