import React from 'react';
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { BarChartData } from '../types';

interface BarChartProps {
  data: BarChartData[];
  title: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    payload: BarChartData;
  }>;
  label?: string;
}

const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const change = data.value - data.previousValue;
    const changePercent = data.previousValue !== 0
      ? ((change / data.previousValue) * 100).toFixed(1)
      : '0';
    const isPositive = change >= 0;

    return (
      <div className="bg-dashboard-darker border border-gray-600 rounded-lg p-3 shadow-lg">
        <p className="text-white font-medium mb-2">{label}</p>
        <div className="space-y-1">
          <div className="flex justify-between space-x-4">
            <span className="text-gray-400 text-sm">Current:</span>
            <span className="text-white font-medium">{data.value}</span>
          </div>
          <div className="flex justify-between space-x-4">
            <span className="text-gray-400 text-sm">Previous:</span>
            <span className="text-gray-300">{data.previousValue}</span>
          </div>
          <div className="flex justify-between space-x-4">
            <span className="text-gray-400 text-sm">Change:</span>
            <span className={isPositive ? 'text-green-400' : 'text-red-400'}>
              {isPositive ? '+' : ''}{changePercent}%
            </span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const BarChartComponent: React.FC<BarChartProps> = ({ data, title }) => {
  return (
    <div className="bg-dashboard-dark rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-400">Live</span>
        </div>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
            <XAxis
              dataKey="category"
              stroke="#6B7280"
              tick={{ fill: '#9CA3AF', fontSize: 12 }}
              axisLine={{ stroke: '#374151' }}
            />
            <YAxis
              stroke="#6B7280"
              tick={{ fill: '#9CA3AF', fontSize: 12 }}
              axisLine={{ stroke: '#374151' }}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(55, 65, 81, 0.5)' }} />
            <Bar
              dataKey="value"
              radius={[4, 4, 0, 0]}
              animationDuration={300}
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-3 justify-center">
        {data.map((item, index) => (
          <div key={item.category} className="flex items-center space-x-2">
            <div
              className="w-3 h-3 rounded"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            ></div>
            <span className="text-gray-400 text-xs">{item.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BarChartComponent;
