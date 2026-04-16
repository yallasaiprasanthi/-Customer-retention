import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

function Dashboard() {
  const statsData = [
    { title: 'Total Users', value: '12,458', change: '+12%', trend: 'up', icon: '👥' },
    { title: 'High Risk Users', value: '1,247', change: '+8%', trend: 'up', icon: '⚠️' },
    { title: 'Retention Rate', value: '89.9%', change: '+2.3%', trend: 'up', icon: '📈' },
    { title: 'Top Issue', value: 'Payment', change: '34%', trend: 'neutral', icon: '💳' }
  ];

  const chartData = [
    { name: 'Payment', value: 420 },
    { name: 'Cart', value: 380 },
    { name: 'Search', value: 290 },
    { name: 'Price', value: 157 }
  ];

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Monitor customer retention metrics in real-time</p>
      </div>

      <div className="stats-grid">
        {statsData.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-header">
              <span className="stat-icon">{stat.icon}</span>
              <span className={`stat-change ${stat.trend}`}>{stat.change}</span>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-title">{stat.title}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="chart-card">
          <div className="card-header">
            <h3 className="card-title">Churn Risk Factors</h3>
            <p className="card-subtitle">Top issues causing customer churn</p>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ 
                    background: '#fff', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }} 
                />
                <Bar dataKey="value" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#14b8a6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="activity-card">
          <div className="card-header">
            <h3 className="card-title">Recent Activity</h3>
            <p className="card-subtitle">Latest predictions and alerts</p>
          </div>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon risk">⚠️</div>
              <div className="activity-content">
                <div className="activity-title">High risk user detected</div>
                <div className="activity-time">2 minutes ago</div>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon success">✅</div>
              <div className="activity-content">
                <div className="activity-title">Retention action successful</div>
                <div className="activity-time">15 minutes ago</div>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon warning">💳</div>
              <div className="activity-content">
                <div className="activity-title">Payment failure spike</div>
                <div className="activity-time">1 hour ago</div>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon info">📊</div>
              <div className="activity-content">
                <div className="activity-title">Weekly report generated</div>
                <div className="activity-time">3 hours ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
