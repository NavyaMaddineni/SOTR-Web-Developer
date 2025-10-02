# SOTR Dashboard (React + Vite)

This is a small React-based dashboard built for the SOTR Web Developer Exercise. It demonstrates fetching and displaying indicator data, interactive filters, and comparison across counties/MSAs.

Features
- Dashboard showing indicators (Employment, Housing, Health)
- Dropdown filters: select an indicator and one or more counties/MSAs
- Table view and chart (line chart) for visualizing indicator values over time
Note: This project no longer includes mock data. A live FRED API key and valid series mappings are required to run the dashboard.

Run locally

1. Ensure Node.js (LTS) is installed. If not, install via https://nodejs.org/ or use winget on Windows:

```powershell
winget install OpenJS.NodeJS.LTS -e --silent --accept-package-agreements --accept-source-agreements
```

2. Install dependencies and start dev server:

```powershell
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173) in your browser.

Notes
- This project uses local mock data for simplicity. Replace the mock data fetch in `src/App.jsx` with real API calls (Axios) when you have an endpoint.
- Implemented with functional React components, MUI for UI, and Recharts for charts.

FRED integration
- To enable live FRED data, obtain a free API key at https://fred.stlouisfed.org/docs/api/fred/
