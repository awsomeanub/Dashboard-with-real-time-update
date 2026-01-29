// Dashboard data types

export interface MetricCard {
  id: string;
  title: string;
  value: number;
  previousValue: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  color: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
}

export interface ChartDataPoint {
  timestamp: string;
  value: number;
  label: string;
}

export interface LineChartData {
  id: string;
  name: string;
  data: ChartDataPoint[];
  color: string;
}

export interface BarChartData {
  category: string;
  value: number;
  previousValue: number;
}

export interface TableRow {
  id: string;
  name: string;
  status: 'active' | 'inactive' | 'pending' | 'error';
  value: number;
  change: number;
  timestamp: string;
}

export interface DashboardData {
  metrics: MetricCard[];
  lineChartData: LineChartData[];
  barChartData: BarChartData[];
  tableData: TableRow[];
  lastUpdated: Date;
}

export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  active: boolean;
}
