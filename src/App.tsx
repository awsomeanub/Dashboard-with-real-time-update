import React, { useState, useEffect, useCallback } from 'react';
import { Header, MetricCard, LineChart, BarChart, DataTable } from './components';
import { mockDataService } from './services';
import { DashboardData, NavigationItem } from './types';

const App: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [activeNav, setActiveNav] = useState<string>('dashboard');
  const [isUpdating, setIsUpdating] = useState<boolean>(true);

  // Navigation items
  const navigation: NavigationItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', active: activeNav === 'dashboard' },
    { id: 'analytics', label: 'Analytics', icon: 'analytics', active: activeNav === 'analytics' },
    { id: 'reports', label: 'Reports', icon: 'reports', active: activeNav === 'reports' },
    { id: 'settings', label: 'Settings', icon: 'settings', active: activeNav === 'settings' },
  ];

  // Handle navigation click
  const handleNavClick = useCallback((id: string) => {
    setActiveNav(id);
  }, []);

  // Subscribe to data updates
  useEffect(() => {
    const unsubscribe = mockDataService.subscribe((data) => {
      setDashboardData(data);
    });

    // Start real-time updates
    if (isUpdating) {
      mockDataService.startRealTimeUpdates();
    }

    return () => {
      unsubscribe();
      mockDataService.stopRealTimeUpdates();
    };
  }, [isUpdating]);

  // Toggle real-time updates
  const toggleUpdates = useCallback(() => {
    if (isUpdating) {
      mockDataService.stopRealTimeUpdates();
    } else {
      mockDataService.startRealTimeUpdates();
    }
    setIsUpdating(!isUpdating);
  }, [isUpdating]);

  if (!dashboardData) {
    return (
      <div className="min-h-screen bg-dashboard-darker flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-dashboard-primary mx-auto mb-4"></div>
          <p className="text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dashboard-darker">
      {/* Header */}
      <Header
        title="Real-Time Dashboard"
        navigation={navigation}
        onNavClick={handleNavClick}
        lastUpdated={dashboardData.lastUpdated}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Control Panel */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Overview</h2>
            <p className="text-gray-400 text-sm mt-1">
              Monitor your system metrics in real-time
            </p>
          </div>
          <button
            onClick={toggleUpdates}
            className={`
              flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
              ${isUpdating
                ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }
            `}
          >
            <div className={`w-2 h-2 rounded-full mr-2 ${isUpdating ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
            {isUpdating ? 'Live Updates On' : 'Live Updates Off'}
          </button>
        </div>

        {/* Metrics Grid */}
        <section className="mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {dashboardData.metrics.map((metric) => (
              <MetricCard key={metric.id} metric={metric} />
            ))}
          </div>
        </section>

        {/* Charts Section */}
        <section className="mb-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LineChart
            data={dashboardData.lineChartData}
            title="Traffic & Conversions"
          />
          <BarChart
            data={dashboardData.barChartData}
            title="Traffic by Source"
          />
        </section>

        {/* Data Table Section */}
        <section className="mb-8">
          <DataTable
            data={dashboardData.tableData}
            title="Server Status"
          />
        </section>

        {/* Footer Stats */}
        <footer className="border-t border-gray-700 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">
                  {dashboardData.metrics.reduce((acc, m) => m.title === 'Total Users' ? m.value : acc, 0).toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">Total Users</p>
              </div>
              <div className="h-10 w-px bg-gray-700"></div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-400">
                  {dashboardData.tableData.filter((r) => r.status === 'active').length}
                </p>
                <p className="text-xs text-gray-500">Active Servers</p>
              </div>
              <div className="h-10 w-px bg-gray-700"></div>
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-400">
                  {dashboardData.tableData.filter((r) => r.status === 'pending').length}
                </p>
                <p className="text-xs text-gray-500">Pending</p>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Dashboard built with React, TypeScript & Tailwind CSS
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
