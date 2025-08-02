package com.taskmanager.dto;

public class TaskRequest {
    private Long userId;
    private String title;
    private String description;
    private Boolean completed;
    
    public TaskRequest() {}
    
    public TaskRequest(Long userId, String title, String description) {
        this.userId = userId;
        this.title = title;
        this.description = description;
        this.completed = false;
    }
    
    public Long getUserId() {
        return userId;
    }
    
    public void setUserId(Long userId) {
        this.userId = userId;
    }
    
    public String getTitle() {
        return title;
    }
    
    public void setTitle(String title) {
        this.title = title;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public Boolean getCompleted() {
        return completed;
    }
    
    public void setCompleted(Boolean completed) {
        this.completed = completed;
    }
}