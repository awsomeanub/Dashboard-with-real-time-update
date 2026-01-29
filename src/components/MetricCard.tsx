import React from 'react';
import { MetricCard as MetricCardType } from '../types';

interface MetricCardProps {
  metric: MetricCardType;
}

const MetricCard: React.FC<MetricCardProps> = ({ metric }) => {
  const { title, value, previousValue, unit, trend, color } = metric;

  // Calculate percentage change
  const percentageChange = previousValue !== 0
    ? ((value - previousValue) / previousValue) * 100
    : 0;

  // Get color classes based on metric color
  const getColorClasses = (): { bg: string; text: string; icon: string } => {
    switch (color) {
      case 'blue':
        return {
          bg: 'bg-blue-500/10',
          text: 'text-blue-400',
          icon: 'from-blue-500 to-blue-600',
        };
      case 'green':
        return {
          bg: 'bg-green-500/10',
          text: 'text-green-400',
          icon: 'from-green-500 to-green-600',
        };
      case 'yellow':
        return {
          bg: 'bg-yellow-500/10',
          text: 'text-yellow-400',
          icon: 'from-yellow-500 to-yellow-600',
        };
      case 'red':
        return {
          bg: 'bg-red-500/10',
          text: 'text-red-400',
          icon: 'from-red-500 to-red-600',
        };
      case 'purple':
        return {
          bg: 'bg-purple-500/10',
          text: 'text-purple-400',
          icon: 'from-purple-500 to-purple-600',
        };
      default:
        return {
          bg: 'bg-gray-500/10',
          text: 'text-gray-400',
          icon: 'from-gray-500 to-gray-600',
        };
    }
  };

  // Get trend icon and color
  const getTrendDisplay = (): { icon: React.ReactNode; colorClass: string } => {
    const isPositiveMetric = !['Response Time', 'Error Rate'].includes(title);
    const isGoodTrend =
      (isPositiveMetric && trend === 'up') || (!isPositiveMetric && trend === 'down');

    switch (trend) {
      case 'up':
        return {
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          ),
          colorClass: isGoodTrend ? 'text-green-400' : 'text-red-400',
        };
      case 'down':
        return {
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          ),
          colorClass: isGoodTrend ? 'text-green-400' : 'text-red-400',
        };
      default:
        return {
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
            </svg>
          ),
          colorClass: 'text-gray-400',
        };
    }
  };

  const colorClasses = getColorClasses();
  const trendDisplay = getTrendDisplay();

  // Format value based on unit
  const formatValue = (val: number): string => {
    if (unit === '$') {
      return `${unit}${val.toLocaleString()}`;
    }
    if (val >= 1000) {
      return `${(val / 1000).toFixed(1)}k`;
    }
    return val.toString();
  };

  return (
    <div className="bg-dashboard-dark rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-400 mb-1">{title}</p>
          <div className="flex items-baseline space-x-1">
            <span className={`text-3xl font-bold ${colorClasses.text}`}>
              {formatValue(value)}
            </span>
            {unit && unit !== '$' && (
              <span className="text-lg text-gray-500">{unit}</span>
            )}
          </div>
        </div>
        <div className={`p-3 rounded-lg bg-gradient-to-br ${colorClasses.icon} shadow-lg`}>
          {title === 'Total Users' && (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          )}
          {title === 'Revenue' && (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
          {title === 'Active Sessions' && (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          )}
          {title === 'Response Time' && (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
          {title === 'Error Rate' && (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          )}
          {title === 'CPU Usage' && (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
          )}
        </div>
      </div>

      {/* Trend indicator */}
      <div className="mt-4 flex items-center space-x-2">
        <div className={`flex items-center ${trendDisplay.colorClass}`}>
          {trendDisplay.icon}
          <span className="ml-1 text-sm font-medium">
            {Math.abs(percentageChange).toFixed(1)}%
          </span>
        </div>
        <span className="text-xs text-gray-500">vs previous</span>
      </div>

      {/* Mini sparkline visualization */}
      <div className="mt-3 h-1 bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${colorClasses.icon} transition-all duration-500`}
          style={{
            width: `${Math.min(100, Math.max(10, (value / (previousValue || 1)) * 50))}%`,
          }}
        ></div>
      </div>
    </div>
  );
};

export default MetricCard;
