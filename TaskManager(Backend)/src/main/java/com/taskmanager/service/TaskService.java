package com.taskmanager.service;

import com.taskmanager.entity.Task;
import com.taskmanager.repository.TaskRepository;
import com.taskmanager.dto.TaskStatsResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class TaskService {
    
    @Autowired
    private TaskRepository taskRepository;
    
    public List<Task> getTasksByUserId(Long userId) {
        return taskRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }
    
    public Task createTask(Long userId, String title, String description) {
        Task task = new Task(userId, title, description);
        return taskRepository.save(task);
    }
    
    public Task updateTask(Long taskId, Long userId, String title, String description, Boolean completed) {
        Optional<Task> taskOptional = taskRepository.findById(taskId);
        
        if (taskOptional.isPresent()) {
            Task task = taskOptional.get();
            
            // Ensure user can only update their own tasks
            if (!task.getUserId().equals(userId)) {
                throw new RuntimeException("Unauthorized to update this task");
            }
            
            task.setTitle(title);
            task.setDescription(description);
            task.setCompleted(completed);
            
            return taskRepository.save(task);
        }
        
        throw new RuntimeException("Task not found");
    }
    
    public void deleteTask(Long taskId, Long userId) {
        Optional<Task> taskOptional = taskRepository.findById(taskId);
        
        if (taskOptional.isPresent()) {
            Task task = taskOptional.get();
            
            // Ensure user can only delete their own tasks
            if (!task.getUserId().equals(userId)) {
                throw new RuntimeException("Unauthorized to delete this task");
            }
            
            taskRepository.deleteById(taskId);
        } else {
            throw new RuntimeException("Task not found");
        }
    }
    
    public TaskStatsResponse getTaskStats(Long userId) {
        LocalDateTime now = LocalDateTime.now();
        
        // Daily stats for last 7 days
        List<TaskStatsResponse.StatItem> dailyStats = new ArrayList<>();
        for (int i = 6; i >= 0; i--) {
            LocalDateTime startDate = now.minusDays(i).withHour(0).withMinute(0).withSecond(0);
            LocalDateTime endDate = startDate.plusDays(1);
            
            Long count = taskRepository.countCompletedTasksByUserAndDateRange(userId, startDate, endDate);
            String period = startDate.format(DateTimeFormatter.ofPattern("MM/dd"));
            
            dailyStats.add(new TaskStatsResponse.StatItem(period, count));
        }
        
        // Weekly stats for last 4 weeks
        List<TaskStatsResponse.StatItem> weeklyStats = new ArrayList<>();
        for (int i = 3; i >= 0; i--) {
            LocalDateTime startDate = now.minusWeeks(i).withHour(0).withMinute(0).withSecond(0);
            LocalDateTime endDate = startDate.plusWeeks(1);
            
            Long count = taskRepository.countCompletedTasksByUserAndDateRange(userId, startDate, endDate);
            String period = "Week " + (4 - i);
            
            weeklyStats.add(new TaskStatsResponse.StatItem(period, count));
        }
        
        // Monthly stats for last 6 months
        List<TaskStatsResponse.StatItem> monthlyStats = new ArrayList<>();
        for (int i = 5; i >= 0; i--) {
            LocalDateTime startDate = now.minusMonths(i).withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
            LocalDateTime endDate = startDate.plusMonths(1);
            
            Long count = taskRepository.countCompletedTasksByUserAndDateRange(userId, startDate, endDate);
            String period = startDate.format(DateTimeFormatter.ofPattern("MMM yyyy"));
            
            monthlyStats.add(new TaskStatsResponse.StatItem(period, count));
        }
        
        return new TaskStatsResponse(dailyStats, weeklyStats, monthlyStats);
    }
}