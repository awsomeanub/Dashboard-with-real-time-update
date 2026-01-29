# Real-Time Dashboard

A modern, responsive real-time dashboard built with React, TypeScript, and Tailwind CSS.

## Features

- **Real-time Updates**: Automatic data refresh every 2 seconds with live indicators
- **Metric Cards**: Display key statistics with trend indicators and visual progress bars
- **Interactive Charts**: Line charts and bar charts using Recharts library
- **Live Data Table**: Sortable server status table with real-time updates
- **Responsive Design**: Mobile-first design that works on all screen sizes
- **TypeScript**: Fully typed components and data models
- **Tailwind CSS**: Modern utility-first CSS styling

## Project Structure

```
src/
├── components/
│   ├── Header.tsx        # Navigation header with title and live status
│   ├── MetricCard.tsx    # Individual metric display cards
│   ├── LineChart.tsx     # Real-time line chart component
│   ├── BarChart.tsx      # Bar chart with category data
│   ├── DataTable.tsx     # Sortable data table with live rows
│   └── index.ts          # Component exports
├── services/
│   ├── mockDataService.ts # Mock data generation and real-time updates
│   └── index.ts           # Service exports
├── types/
│   ├── dashboard.types.ts # TypeScript interfaces and types
│   └── index.ts           # Type exports
├── App.tsx               # Main application component
├── index.tsx             # Application entry point
└── index.css             # Global styles and Tailwind imports
```

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm 8.x or higher

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite

## Dashboard Components

### MetricCard
Displays key performance metrics with:
- Large value display with units
- Trend indicators (up/down/stable)
- Percentage change from previous value
- Color-coded icons

### LineChart
Real-time line chart showing:
- Traffic and conversion data
- Smooth animations for data updates
- Custom tooltips
- Responsive sizing

### BarChart
Category-based bar chart with:
- Color-coded bars
- Comparison with previous values
- Interactive tooltips

### DataTable
Live-updating server status table with:
- Sortable columns
- Status badges (active/inactive/pending/error)
- Progress bars for load percentage
- Change indicators

## Mock Data Service

The `mockDataService` simulates real-time data feeds:
- Generates realistic random data
- Updates every 2 seconds
- Supports subscribe/unsubscribe pattern
- Can be started/stopped via UI toggle

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 3** - Utility-first styling
- **Recharts** - Chart library
- **Create React App** - Build tooling

## Customization

### Update Interval
Modify the update interval in `mockDataService.ts`:
```typescript
private updateInterval: number = 2000; // milliseconds
```

### Theme Colors
Customize colors in `tailwind.config.js`:
```javascript
colors: {
  'dashboard-primary': '#3b82f6',
  'dashboard-secondary': '#1e40af',
  // ...
}
```
