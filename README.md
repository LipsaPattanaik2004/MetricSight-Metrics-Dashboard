# MetricSight – Metrics Dashboard
_______
## Overview
_________
MetricSight is a React-based dashboard designed to visualize system metrics such as CPU usage, memory utilization, and request activity. The application focuses on transforming structured API data into reusable and interactive UI components for efficient monitoring and analysis.

## Features
_____
- Displays system metrics including CPU, memory, and request count
- Reusable and modular React components using hooks
- Responsive user interface for different screen sizes
- Handles dynamic and frequently updating data
- Data visualization using charts
- Optimized rendering using memoization techniques
- Context API used for centralized state management
- API caching implemented for efficient data fetching

## Tech Stack
____________
React.js
JavaScript (ES6+)
HTML, CSS
REST APIs
Chart.js
Context API

## Project Structure
______
MetricSight/
├── public/
│   └── index.html
├── src/
│   ├── api/
│   │   └── metricsApi.js
│   ├── components/
│   │   ├── Dashboard.js
│   │   ├── MetricCard.js
│   │   └── ChartComponent.js
│   ├── context/
│   │   └── MetricsContext.js
│   ├── hooks/
│   │   └── useMetrics.js
│   ├── App.js
│   ├── index.js
│   └── styles.css
└── package.json

# Installation and Setup
_______
### Clone the repository:
git clone https://github.com/LipsaPattanaik2004/metricsight-dashboard.git
### Navigate to project directory:
cd metricsight-dashboard
### Install dependencies:
npm install
### Start the application:
npm start

## Functionality
____
Fetches system metrics using API calls
Updates UI dynamically at regular intervals
Maintains recent data history for visualization
Uses Context API for managing shared state
Implements caching to reduce redundant API calls
Key Concepts Implemented
Component-based architecture
React hooks (useState, useEffect)
State management using Context API
Performance optimization using memoization
API integration and data handling
Responsive UI design

## Future Improvements
__________
- Real-time updates using WebSockets
- Advanced state management using Redux
- Alert and notification system for anomalies
- Backend integration with real data sources

# Author - Lipsa Pattanaik | ITER SOA UNIVERSITY
