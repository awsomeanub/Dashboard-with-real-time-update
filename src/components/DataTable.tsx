import React, { useState } from 'react';
import { TableRow } from '../types';

interface DataTableProps {
  data: TableRow[];
  title: string;
}

type SortField = 'name' | 'status' | 'value' | 'change' | 'timestamp';
type SortDirection = 'asc' | 'desc';

const DataTable: React.FC<DataTableProps> = ({ data, title }) => {
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  // Get status badge styling
  const getStatusBadge = (status: TableRow['status']): { bg: string; text: string; dot: string } => {
    switch (status) {
      case 'active':
        return {
          bg: 'bg-green-500/10',
          text: 'text-green-400',
          dot: 'bg-green-500',
        };
      case 'inactive':
        return {
          bg: 'bg-gray-500/10',
          text: 'text-gray-400',
          dot: 'bg-gray-500',
        };
      case 'pending':
        return {
          bg: 'bg-yellow-500/10',
          text: 'text-yellow-400',
          dot: 'bg-yellow-500',
        };
      case 'error':
        return {
          bg: 'bg-red-500/10',
          text: 'text-red-400',
          dot: 'bg-red-500',
        };
      default:
        return {
          bg: 'bg-gray-500/10',
          text: 'text-gray-400',
          dot: 'bg-gray-500',
        };
    }
  };

  // Handle sort
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Sort data
  const sortedData = [...data].sort((a, b) => {
    let comparison = 0;
    switch (sortField) {
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'status':
        comparison = a.status.localeCompare(b.status);
        break;
      case 'value':
        comparison = a.value - b.value;
        break;
      case 'change':
        comparison = a.change - b.change;
        break;
      case 'timestamp':
        comparison = a.timestamp.localeCompare(b.timestamp);
        break;
    }
    return sortDirection === 'asc' ? comparison : -comparison;
  });

  // Sort indicator
  const SortIndicator: React.FC<{ field: SortField }> = ({ field }) => {
    if (sortField !== field) {
      return (
        <svg className="w-4 h-4 text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      );
    }
    return sortDirection === 'asc' ? (
      <svg className="w-4 h-4 text-dashboard-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    ) : (
      <svg className="w-4 h-4 text-dashboard-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    );
  };

  return (
    <div className="bg-dashboard-dark rounded-xl border border-gray-700 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-700 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <span className="px-2 py-0.5 text-xs font-medium bg-dashboard-primary/20 text-dashboard-accent rounded-full">
            {data.length} items
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-400">Live updates</span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-dashboard-darker">
            <tr>
              {[
                { field: 'name' as SortField, label: 'Server Name' },
                { field: 'status' as SortField, label: 'Status' },
                { field: 'value' as SortField, label: 'Load %' },
                { field: 'change' as SortField, label: 'Change' },
                { field: 'timestamp' as SortField, label: 'Last Updated' },
              ].map(({ field, label }) => (
                <th
                  key={field}
                  onClick={() => handleSort(field)}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider cursor-pointer hover:text-white transition-colors group"
                >
                  <div className="flex items-center space-x-1">
                    <span>{label}</span>
                    <SortIndicator field={field} />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {sortedData.map((row, index) => {
              const statusBadge = getStatusBadge(row.status);
              const isPositive = row.change >= 0;

              return (
                <tr
                  key={row.id}
                  className={`
                    hover:bg-gray-700/30 transition-colors duration-150
                    ${index % 2 === 0 ? 'bg-dashboard-dark' : 'bg-dashboard-darker/50'}
                  `}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-dashboard-primary to-dashboard-accent flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                        </svg>
                      </div>
                      <span className="text-white font-medium">{row.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${statusBadge.bg} ${statusBadge.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${statusBadge.dot} mr-1.5 ${row.status === 'active' ? 'animate-pulse' : ''}`}></span>
                      {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden mr-3">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            row.value >= 80
                              ? 'bg-red-500'
                              : row.value >= 60
                              ? 'bg-yellow-500'
                              : 'bg-green-500'
                          }`}
                          style={{ width: `${row.value}%` }}
                        ></div>
                      </div>
                      <span className="text-white font-medium">{row.value}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`flex items-center text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                      {isPositive ? (
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                      )}
                      {isPositive ? '+' : ''}{row.change.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    {row.timestamp}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-6 py-3 border-t border-gray-700 flex items-center justify-between bg-dashboard-darker">
        <span className="text-xs text-gray-500">
          Showing {sortedData.length} of {data.length} servers
        </span>
        <span className="text-xs text-gray-500">
          Auto-refreshing every 2 seconds
        </span>
      </div>
    </div>
  );
};

export default DataTable;
