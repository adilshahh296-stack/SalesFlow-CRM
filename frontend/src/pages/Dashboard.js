import React, { useState, useEffect } from 'react';
import { dashboardService } from '../services';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await dashboardService.getStats();
        setStats(res.data.stats);
      } catch (err) {
        setError('Failed to load dashboard stats');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded m-4">
        {error}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">Total Leads</p>
          <p className="text-3xl font-bold text-blue-600">{stats?.totalLeads || 0}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">Conversion Rate</p>
          <p className="text-3xl font-bold text-green-600">{stats?.conversionRate || 0}%</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">Closed Won</p>
          <p className="text-3xl font-bold text-emerald-600">{stats?.closedWon || 0}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">Pending Tasks</p>
          <p className="text-3xl font-bold text-orange-600">{stats?.pendingTasks || 0}</p>
        </div>
      </div>

      {/* Leads by Stage */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Leads by Stage</h2>
        <div className="space-y-3">
          {stats?.leadsByStage?.map((item) => (
            <div key={item._id} className="flex items-center justify-between">
              <span className="text-gray-700">{item._id}</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{
                      width: `${((item.count / stats.totalLeads) * 100) || 0}%`,
                    }}
                  ></div>
                </div>
                <span className="text-gray-600 text-sm font-medium w-12 text-right">
                  {item.count}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Agent Performance */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Sales Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-4 text-gray-700 font-medium">Agent</th>
                <th className="text-left py-2 px-4 text-gray-700 font-medium">Total Leads</th>
                <th className="text-left py-2 px-4 text-gray-700 font-medium">Closed Won</th>
                <th className="text-left py-2 px-4 text-gray-700 font-medium">Conversion Rate</th>
              </tr>
            </thead>
            <tbody>
              {stats?.agentPerformance?.map((agent) => (
                <tr key={agent._id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4 text-gray-800">{agent.agentName}</td>
                  <td className="py-2 px-4 text-gray-800">{agent.totalLeads}</td>
                  <td className="py-2 px-4 text-gray-800">{agent.closedWon}</td>
                  <td className="py-2 px-4 text-green-600 font-medium">{agent.conversionRate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
