package com.taskmanager.dto;

import java.util.List;

public class TaskStatsResponse {
    private List<StatItem> daily;
    private List<StatItem> weekly;
    private List<StatItem> monthly;
    
    public TaskStatsResponse() {}
    
    public TaskStatsResponse(List<StatItem> daily, List<StatItem> weekly, List<StatItem> monthly) {
        this.daily = daily;
        this.weekly = weekly;
        this.monthly = monthly;
    }
    
    public List<StatItem> getDaily() {
        return daily;
    }
    
    public void setDaily(List<StatItem> daily) {
        this.daily = daily;
    }
    
    public List<StatItem> getWeekly() {
        return weekly;
    }
    
    public void setWeekly(List<StatItem> weekly) {
        this.weekly = weekly;
    }
    
    public List<StatItem> getMonthly() {
        return monthly;
    }
    
    public void setMonthly(List<StatItem> monthly) {
        this.monthly = monthly;
    }
    
    public static class StatItem {
        private String period;
        private Long count;
        
        public StatItem() {}
        
        public StatItem(String period, Long count) {
            this.period = period;
            this.count = count;
        }
        
        public String getPeriod() {
            return period;
        }
        
        public void setPeriod(String period) {
            this.period = period;
        }
        
        public Long getCount() {
            return count;
        }
        
        public void setCount(Long count) {
            this.count = count;
        }
    }
}