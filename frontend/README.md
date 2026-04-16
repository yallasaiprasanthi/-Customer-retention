# AI Customer Retention Platform - Frontend

A professional, enterprise-grade React dashboard for the AI Customer Retention System that predicts customer churn using machine learning.

## Features

- Modern dashboard layout with sidebar navigation
- Multiple pages: Dashboard, Predict User, Insights, Settings
- Interactive charts using Recharts (bar charts, pie charts)
- Real-time prediction with API integration
- Summary statistics and KPI cards
- Activity feed with recent events
- Detailed insights and recommendations
- Professional color scheme (teal/blue theme)
- Fully responsive design
- Loading states and error handling

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running on http://127.0.0.1:8000

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

1. Make sure your FastAPI backend is running on port 8000

2. Start the React development server:
```bash
npm start
```

3. Open your browser and navigate to http://localhost:3000

## Building for Production

To create a production build:

```bash
npm run build
```

The optimized files will be in the `build` directory.

## API Integration

The app connects to your FastAPI backend at `http://127.0.0.1:8000/predict`

Request format:
```json
{
  "payment_failures": 5,
  "cart_abandonment": 0.7,
  "search_failure_rate": 0.3,
  "affordability_issue": 1
}
```

Response format:
```json
{
  "churn": 1,
  "action": "Fix payment gateway"
}
```

## Technologies Used

- React 18 (functional components with hooks)
- Axios for API calls
- Recharts for data visualization
- CSS3 with gradients and animations
- Component-based architecture
- Responsive design principles

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Sidebar.js & Sidebar.css
│   │   ├── Dashboard.js & Dashboard.css
│   │   ├── PredictUser.js & PredictUser.css
│   │   └── Insights.js & Insights.css
│   ├── App.js & App.css
│   ├── index.js & index.css
├── package.json
└── README.md
```
