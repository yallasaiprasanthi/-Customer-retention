import React, { useState } from 'react';
import axios from 'axios';
import './PredictUser.css';

function PredictUser() {
  const [formData, setFormData] = useState({
    payment_failures: 0,
    cart_abandonment: 0.5,
    search_failure_rate: 0.5,
    affordability_issue: 0
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'affordability_issue' ? parseInt(value) : 
              name === 'payment_failures' ? parseInt(value) : 
              parseFloat(value)
    }));
  };

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post('http://127.0.0.1:8000/predict', formData);
      setResult(response.data);
    } catch (err) {
      setError('Backend not reachable. Please start API.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      payment_failures: 0,
      cart_abandonment: 0.5,
      search_failure_rate: 0.5,
      affordability_issue: 0
    });
    setResult(null);
    setError(null);
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Predict User Churn</h1>
        <p className="page-subtitle">Analyze customer behavior and predict churn risk</p>
      </div>

      <div className="predict-layout">
        <div className="form-card">
          <div className="form-header">
            <h3 className="form-title">Customer Metrics</h3>
            <p className="form-subtitle">Enter customer behavior data</p>
          </div>

          <div className="form-body">
            <div className="form-group">
              <label className="form-label">
                <span>Payment Failures</span>
                <span className="value-badge">{formData.payment_failures}</span>
              </label>
              <input
                type="number"
                name="payment_failures"
                min="0"
                max="100"
                value={formData.payment_failures}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter number of payment failures"
              />
              <p className="form-hint">Number of failed payment attempts</p>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span>Cart Abandonment Rate</span>
                <span className="value-badge">{(formData.cart_abandonment * 100).toFixed(0)}%</span>
              </label>
              <input
                type="range"
                name="cart_abandonment"
                min="0"
                max="1"
                step="0.01"
                value={formData.cart_abandonment}
                onChange={handleInputChange}
                className="form-slider"
              />
              <div className="slider-labels">
                <span>0%</span>
                <span>100%</span>
              </div>
              <p className="form-hint">Percentage of abandoned shopping carts</p>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span>Search Failure Rate</span>
                <span className="value-badge">{(formData.search_failure_rate * 100).toFixed(0)}%</span>
              </label>
              <input
                type="range"
                name="search_failure_rate"
                min="0"
                max="1"
                step="0.01"
                value={formData.search_failure_rate}
                onChange={handleInputChange}
                className="form-slider"
              />
              <div className="slider-labels">
                <span>0%</span>
                <span>100%</span>
              </div>
              <p className="form-hint">Percentage of unsuccessful searches</p>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span>Affordability Issue</span>
              </label>
              <select
                name="affordability_issue"
                value={formData.affordability_issue}
                onChange={handleInputChange}
                className="form-select"
              >
                <option value={0}>No - Customer can afford products</option>
                <option value={1}>Yes - Customer has affordability concerns</option>
              </select>
              <p className="form-hint">Whether customer shows price sensitivity</p>
            </div>

            <div className="form-actions">
              <button 
                onClick={handlePredict} 
                disabled={loading}
                className="btn-predict"
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Predicting...
                  </>
                ) : (
                  <>
                    <span>🎯</span>
                    Predict Churn
                  </>
                )}
              </button>
              <button 
                onClick={handleReset}
                className="btn-reset"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="results-section">
          {error && (
            <div className="alert alert-error">
              <div className="alert-icon">❌</div>
              <div className="alert-content">
                <div className="alert-title">Connection Error</div>
                <div className="alert-message">{error}</div>
              </div>
            </div>
          )}

          {result && (
            <>
              <div className={`result-card ${result.churn === 1 ? 'churn' : 'safe'}`}>
                <div className="result-icon">
                  {result.churn === 1 ? '⚠️' : '✅'}
                </div>
                <div className="result-content">
                  <h3 className="result-title">
                    {result.churn === 1 ? 'User Likely to Churn' : 'User Likely to Stay'}
                  </h3>
                  <p className="result-description">
                    {result.churn === 1 
                      ? 'This customer shows high risk indicators. Immediate intervention recommended.'
                      : 'This customer appears satisfied and engaged. Continue monitoring.'}
                  </p>
                </div>
              </div>

              <div className="action-card">
                <div className="action-header">
                  <span className="action-icon">💡</span>
                  <h4 className="action-title">Suggested Action</h4>
                </div>
                <p className="action-text">{result.action}</p>
              </div>

              <div className="metrics-summary">
                <h4 className="summary-title">Input Summary</h4>
                <div className="summary-grid">
                  <div className="summary-item">
                    <span className="summary-label">Payment Failures</span>
                    <span className="summary-value">{formData.payment_failures}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Cart Abandonment</span>
                    <span className="summary-value">{(formData.cart_abandonment * 100).toFixed(0)}%</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Search Failures</span>
                    <span className="summary-value">{(formData.search_failure_rate * 100).toFixed(0)}%</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Affordability Issue</span>
                    <span className="summary-value">{formData.affordability_issue === 1 ? 'Yes' : 'No'}</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {!result && !error && (
            <div className="placeholder-card">
              <div className="placeholder-icon">🎯</div>
              <h3 className="placeholder-title">Ready to Predict</h3>
              <p className="placeholder-text">
                Enter customer metrics and click "Predict Churn" to analyze churn risk and receive actionable recommendations.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PredictUser;
