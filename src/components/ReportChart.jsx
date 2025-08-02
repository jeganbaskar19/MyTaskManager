import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { tasksAPI } from '../services/api';
import './ReportChart.css';

const ReportChart = ({ userId }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('daily');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, [userId]);

  const fetchStats = async () => {
    try {
      const statsData = await tasksAPI.getTaskStats(userId);
      setStats(statsData);
    } catch (error) {
      console.error('Error fetching stats:', error);
      setError('Failed to load statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="chart-loading">
        <div className="loading-spinner"></div>
        <p>Loading statistics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="chart-error">
        <p>{error}</p>
        <button onClick={fetchStats} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  const getCurrentData = () => {
    if (!stats) return [];
    
    switch (activeTab) {
      case 'daily':
        return stats.daily || [];
      case 'weekly':
        return stats.weekly || [];
      case 'monthly':
        return stats.monthly || [];
      default:
        return [];
    }
  };

  const getChartTitle = () => {
    switch (activeTab) {
      case 'daily':
        return 'Daily Task Completion (Last 7 Days)';
      case 'weekly':
        return 'Weekly Task Completion (Last 4 Weeks)';
      case 'monthly':
        return 'Monthly Task Completion (Last 6 Months)';
      default:
        return 'Task Completion Statistics';
    }
  };

  const data = getCurrentData();

  return (
    <div className="report-chart">
      <div className="chart-header">
        <h3>Task Completion Statistics</h3>
        <div className="chart-tabs">
          <button
            className={activeTab === 'daily' ? 'active' : ''}
            onClick={() => setActiveTab('daily')}
          >
            Daily
          </button>
          <button
            className={activeTab === 'weekly' ? 'active' : ''}
            onClick={() => setActiveTab('weekly')}
          >
            Weekly
          </button>
          <button
            className={activeTab === 'monthly' ? 'active' : ''}
            onClick={() => setActiveTab('monthly')}
          >
            Monthly
          </button>
        </div>
      </div>

      <div className="chart-content">
        <h4 className="chart-title">{getChartTitle()}</h4>
        
        {data.length === 0 ? (
          <div className="no-data">
            <p>No completion data available for this period</p>
          </div>
        ) : (
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis 
                  dataKey="period" 
                  stroke="#718096"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#718096"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                  }}
                  labelStyle={{ color: '#1a202c', fontWeight: '600' }}
                  itemStyle={{ color: '#667eea' }}
                />
                <Bar 
                  dataKey="count" 
                  fill="#667eea"
                  radius={[4, 4, 0, 0]}
                  name="Completed Tasks"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportChart;