import {
  MetricCard,
  LineChartData,
  BarChartData,
  TableRow,
  DashboardData,
  ChartDataPoint,
} from '../types';

// Utility functions for generating random data
const randomInRange = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const randomFloat = (min: number, max: number, decimals: number = 2): number => {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
};

const generateTimestamp = (minutesAgo: number = 0): string => {
  const date = new Date(Date.now() - minutesAgo * 60 * 1000);
  return date.toISOString().substring(11, 16);
};

const getRandomTrend = (): 'up' | 'down' | 'stable' => {
  const trends: ('up' | 'down' | 'stable')[] = ['up', 'down', 'stable'];
  return trends[randomInRange(0, 2)];
};

const getRandomStatus = (): 'active' | 'inactive' | 'pending' | 'error' => {
  const statuses: ('active' | 'inactive' | 'pending' | 'error')[] = [
    'active',
    'inactive',
    'pending',
    'error',
  ];
  const weights = [60, 15, 15, 10]; // 60% active, 15% inactive, 15% pending, 10% error
  const random = Math.random() * 100;
  let cumulative = 0;
  for (let i = 0; i < statuses.length; i++) {
    cumulative += weights[i];
    if (random < cumulative) {
      return statuses[i];
    }
  }
  return 'active';
};

// Initial data generators
const generateInitialMetrics = (): MetricCard[] => {
  return [
    {
      id: 'metric-1',
      title: 'Total Users',
      value: randomInRange(10000, 15000),
      previousValue: randomInRange(9000, 10000),
      unit: '',
      trend: 'up',
      color: 'blue',
    },
    {
      id: 'metric-2',
      title: 'Revenue',
      value: randomFloat(45000, 60000),
      previousValue: randomFloat(40000, 45000),
      unit: '$',
      trend: 'up',
      color: 'green',
    },
    {
      id: 'metric-3',
      title: 'Active Sessions',
      value: randomInRange(500, 1000),
      previousValue: randomInRange(400, 500),
      unit: '',
      trend: 'up',
      color: 'purple',
    },
    {
      id: 'metric-4',
      title: 'Response Time',
      value: randomInRange(100, 200),
      previousValue: randomInRange(150, 250),
      unit: 'ms',
      trend: 'down',
      color: 'yellow',
    },
    {
      id: 'metric-5',
      title: 'Error Rate',
      value: randomFloat(0.1, 1.5),
      previousValue: randomFloat(1.0, 2.0),
      unit: '%',
      trend: 'down',
      color: 'red',
    },
    {
      id: 'metric-6',
      title: 'CPU Usage',
      value: randomInRange(40, 70),
      previousValue: randomInRange(45, 65),
      unit: '%',
      trend: 'stable',
      color: 'blue',
    },
  ];
};

const generateInitialLineChartData = (): LineChartData[] => {
  const generateDataPoints = (baseValue: number, variance: number): ChartDataPoint[] => {
    const points: ChartDataPoint[] = [];
    for (let i = 14; i >= 0; i--) {
      points.push({
        timestamp: generateTimestamp(i),
        value: baseValue + randomInRange(-variance, variance),
        label: generateTimestamp(i),
      });
    }
    return points;
  };

  return [
    {
      id: 'chart-traffic',
      name: 'Traffic',
      data: generateDataPoints(500, 100),
      color: '#3b82f6',
    },
    {
      id: 'chart-conversions',
      name: 'Conversions',
      data: generateDataPoints(150, 30),
      color: '#22c55e',
    },
  ];
};

const generateInitialBarChartData = (): BarChartData[] => {
  const categories = ['API', 'Web', 'Mobile', 'Desktop', 'IoT', 'Other'];
  return categories.map((category) => ({
    category,
    value: randomInRange(100, 500),
    previousValue: randomInRange(80, 400),
  }));
};

const generateInitialTableData = (): TableRow[] => {
  const names = [
    'Server Alpha',
    'Server Beta',
    'Server Gamma',
    'Server Delta',
    'Server Epsilon',
    'Server Zeta',
    'Server Eta',
    'Server Theta',
    'Server Iota',
    'Server Kappa',
  ];

  return names.map((name, index) => ({
    id: `row-${index + 1}`,
    name,
    status: getRandomStatus(),
    value: randomInRange(50, 100),
    change: randomFloat(-10, 10),
    timestamp: new Date().toLocaleTimeString(),
  }));
};

// Class for managing mock data service
class MockDataService {
  private data: DashboardData;
  private subscribers: ((data: DashboardData) => void)[] = [];
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private updateInterval: number = 2000; // Update every 2 seconds

  constructor() {
    this.data = {
      metrics: generateInitialMetrics(),
      lineChartData: generateInitialLineChartData(),
      barChartData: generateInitialBarChartData(),
      tableData: generateInitialTableData(),
      lastUpdated: new Date(),
    };
  }

  // Subscribe to data updates
  subscribe(callback: (data: DashboardData) => void): () => void {
    this.subscribers.push(callback);
    // Immediately send current data to new subscriber
    callback(this.data);

    // Return unsubscribe function
    return () => {
      this.subscribers = this.subscribers.filter((sub) => sub !== callback);
    };
  }

  // Notify all subscribers
  private notifySubscribers(): void {
    this.subscribers.forEach((callback) => callback(this.data));
  }

  // Update metrics with realistic changes
  private updateMetrics(): void {
    this.data.metrics = this.data.metrics.map((metric) => {
      const changePercent = randomFloat(-5, 5);
      const newValue = metric.value * (1 + changePercent / 100);

      let trend: 'up' | 'down' | 'stable';
      if (changePercent > 1) trend = 'up';
      else if (changePercent < -1) trend = 'down';
      else trend = 'stable';

      // Special handling for error rate and response time (lower is better)
      if (metric.id === 'metric-4' || metric.id === 'metric-5') {
        trend = trend === 'up' ? 'down' : trend === 'down' ? 'up' : 'stable';
      }

      return {
        ...metric,
        previousValue: metric.value,
        value:
          metric.unit === '' || metric.unit === 'ms'
            ? Math.round(newValue)
            : parseFloat(newValue.toFixed(2)),
        trend,
      };
    });
  }

  // Update line chart data with new data point
  private updateLineChartData(): void {
    this.data.lineChartData = this.data.lineChartData.map((chart) => {
      const lastValue = chart.data[chart.data.length - 1].value;
      const variance = lastValue * 0.1;
      const newValue = Math.max(0, lastValue + randomInRange(-variance, variance));

      const newDataPoints = [
        ...chart.data.slice(1),
        {
          timestamp: generateTimestamp(0),
          value: Math.round(newValue),
          label: generateTimestamp(0),
        },
      ];

      return {
        ...chart,
        data: newDataPoints,
      };
    });
  }

  // Update bar chart data
  private updateBarChartData(): void {
    this.data.barChartData = this.data.barChartData.map((bar) => ({
      ...bar,
      previousValue: bar.value,
      value: Math.max(50, bar.value + randomInRange(-30, 30)),
    }));
  }

  // Update table data
  private updateTableData(): void {
    this.data.tableData = this.data.tableData.map((row) => {
      // 20% chance to update status
      const shouldUpdateStatus = Math.random() < 0.2;
      const newValue = Math.max(0, Math.min(100, row.value + randomInRange(-5, 5)));

      return {
        ...row,
        status: shouldUpdateStatus ? getRandomStatus() : row.status,
        value: newValue,
        change: randomFloat(-10, 10),
        timestamp: new Date().toLocaleTimeString(),
      };
    });
  }

  // Main update function
  private update(): void {
    this.updateMetrics();
    this.updateLineChartData();
    this.updateBarChartData();
    this.updateTableData();
    this.data.lastUpdated = new Date();
    this.notifySubscribers();
  }

  // Start real-time updates
  startRealTimeUpdates(): void {
    if (this.intervalId) {
      return; // Already running
    }
    this.intervalId = setInterval(() => this.update(), this.updateInterval);
  }

  // Stop real-time updates
  stopRealTimeUpdates(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  // Set update interval
  setUpdateInterval(interval: number): void {
    this.updateInterval = interval;
    if (this.intervalId) {
      this.stopRealTimeUpdates();
      this.startRealTimeUpdates();
    }
  }

  // Get current data snapshot
  getData(): DashboardData {
    return { ...this.data };
  }
}

// Singleton instance
export const mockDataService = new MockDataService();
