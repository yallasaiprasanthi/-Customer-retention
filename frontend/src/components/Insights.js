import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import './Insights.css';

function Insights() {
  const churnReasons = [
    { name: 'Payment Failures', value: 420, color: '#ef4444' },
    { name: 'Cart Abandonment', value: 380, color: '#f59e0b' },
    { name: 'Search Issues', value: 290, color: '#3b82f6' },
    { name: 'Affordability', value: 157, color: '#8b5cf6' }
  ];

  const actionDistribution = [
    { action: 'Fix Payment Gateway', count: 420, percentage: 34 },
    { action: 'Improve Search', count: 290, percentage: 23 },
    { action: 'Offer Discounts', count: 380, percentage: 31 },
    { action: 'Enhance UX', count: 157, percentage: 12 }
  ];

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Insights & Analytics</h1>
        <p className="page-subtitle">Deep dive into churn patterns and retention strategies</p>
      </div>

      <div className="insights-grid">
        <div className="insight-card">
          <div className="card-header">
            <h3 className="card-title">Top Churn Reasons</h3>
            <p className="card-subtitle">Distribution of factors causing customer churn</p>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={churnReasons}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {churnReasons.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="insight-card">
          <div className="card-header">
            <h3 className="card-title">Action Distribution</h3>
            <p className="card-subtitle">Recommended interventions by frequency</p>
          </div>
          <div className="action-list">
            {actionDistribution.map((item, index) => (
              <div key={index} className="action-item">
                <div className="action-info">
                  <span className="action-name">{item.action}</span>
                  <span className="action-count">{item.count} users</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
                <span className="action-percentage">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="recommendations-section">
        <h3 className="section-title">Key Recommendations</h3>
        <div className="recommendations-grid">
          <div className="recommendation-card priority-high">
            <div className="recommendation-header">
              <span className="priority-badge high">High Priority</span>
              <span className="recommendation-icon">💳</span>
            </div>
            <h4 className="recommendation-title">Fix Payment Gateway Issues</h4>
            <p className="recommendation-text">
              34% of churn is attributed to payment failures. Implement retry logic and improve error messaging.
            </p>
            <div className="recommendation-impact">
              <span className="impact-label">Potential Impact:</span>
              <span className="impact-value">+420 users retained</span>
            </div>
          </div>

          <div className="recommendation-card priority-medium">
            <div className="recommendation-header">
              <span className="priority-badge medium">Medium Priority</span>
              <span className="recommendation-icon">🛒</span>
            </div>
            <h4 className="recommendation-title">Reduce Cart Abandonment</h4>
            <p className="recommendation-text">
              Send reminder emails and offer limited-time discounts to recover abandoned carts.
            </p>
            <div className="recommendation-impact">
              <span className="impact-label">Potential Impact:</span>
              <span className="impact-value">+380 users retained</span>
            </div>
          </div>

          <div className="recommendation-card priority-medium">
            <div className="recommendation-header">
              <span className="priority-badge medium">Medium Priority</span>
              <span className="recommendation-icon">🔍</span>
            </div>
            <h4 className="recommendation-title">Enhance Search Functionality</h4>
            <p className="recommendation-text">
              Improve search algorithms and add filters to help users find products more easily.
            </p>
            <div className="recommendation-impact">
              <span className="impact-label">Potential Impact:</span>
              <span className="impact-value">+290 users retained</span>
            </div>
          </div>

          <div className="recommendation-card priority-low">
            <div className="recommendation-header">
              <span className="priority-badge low">Low Priority</span>
              <span className="recommendation-icon">💰</span>
            </div>
            <h4 className="recommendation-title">Address Affordability Concerns</h4>
            <p className="recommendation-text">
              Introduce flexible payment plans and budget-friendly product options.
            </p>
            <div className="recommendation-impact">
              <span className="impact-label">Potential Impact:</span>
              <span className="impact-value">+157 users retained</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Insights;
