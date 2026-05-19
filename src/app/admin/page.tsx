"use client";

import { useEffect, useState } from "react";
import AdminLayout from "./layout";
import { adminAPI } from "@/lib/api";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await adminAPI.getStats();
      setStats(response.data.data);
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <span className="material-symbols-outlined text-xl text-primary animate-spin">sync</span>
            <p className="mt-2 text-xs text-on-surface-variant">Loading dashboard stats...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-lg font-semibold text-on-surface">Dashboard Overview</h2>
          <p className="text-sm text-on-surface-variant mt-0.5">Real-time statistics and administrative actions.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <span className="section-label">Total Users</span>
              <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: 16 }}>group</span>
            </div>
            <p className="text-2xl font-bold text-on-surface">{stats?.totalUsers || 0}</p>
            <p className="text-xs text-on-surface-variant mt-1">
              <span className="text-primary font-semibold">{stats?.activeToday || 0}</span> active today
            </p>
          </div>

          <div className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <span className="section-label">Total Prompts</span>
              <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: 16 }}>article</span>
            </div>
            <p className="text-2xl font-bold text-on-surface">{stats?.totalPrompts || 0}</p>
            <p className="text-xs text-on-surface-variant mt-1">
              <span className="text-tertiary font-semibold">{stats?.pendingPrompts || 0}</span> pending approval
            </p>
          </div>

          <div className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <span className="section-label">Revenue</span>
              <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: 16 }}>payments</span>
            </div>
            <p className="text-2xl font-bold text-on-surface">${stats?.totalRevenue || 0}</p>
            <p className="text-xs text-on-surface-variant mt-1">
              From {stats?.approvedPrompts || 0} approved prompts
            </p>
          </div>

          <div className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <span className="section-label">New This Week</span>
              <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: 16 }}>trending_up</span>
            </div>
            <p className="text-2xl font-bold text-on-surface">{stats?.newUsersThisWeek || 0}</p>
            <p className="text-xs text-on-surface-variant mt-1">
              <span className="text-primary font-semibold">{stats?.activeUsers || 0}</span> active sessions
            </p>
          </div>
        </div>

        {/* Quick Actions & System Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Actions */}
          <div className="card p-5">
            <span className="section-label block mb-4">Quick Actions</span>
            <div className="grid grid-cols-2 gap-3">
              <a href="/admin/users" className="flex flex-col items-center gap-2 p-3 rounded-md hover:bg-surface-container-high border border-outline-variant hover:border-outline transition-all group">
                <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors" style={{ fontSize: 20 }}>manage_accounts</span>
                <span className="text-xs text-on-surface-variant group-hover:text-on-surface transition-colors">Manage Users</span>
              </a>
              <a href="/admin/prompts" className="flex flex-col items-center gap-2 p-3 rounded-md hover:bg-surface-container-high border border-outline-variant hover:border-outline transition-all group">
                <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors" style={{ fontSize: 20 }}>assignment</span>
                <span className="text-xs text-on-surface-variant group-hover:text-on-surface transition-colors">Review Prompts</span>
              </a>
              <a href="/admin/content" className="flex flex-col items-center gap-2 p-3 rounded-md hover:bg-surface-container-high border border-outline-variant hover:border-outline transition-all group">
                <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors" style={{ fontSize: 20 }}>moderator</span>
                <span className="text-xs text-on-surface-variant group-hover:text-on-surface transition-colors">Moderate Content</span>
              </a>
              <a href="/admin/analytics" className="flex flex-col items-center gap-2 p-3 rounded-md hover:bg-surface-container-high border border-outline-variant hover:border-outline transition-all group">
                <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors" style={{ fontSize: 20 }}>bar_chart</span>
                <span className="text-xs text-on-surface-variant group-hover:text-on-surface transition-colors">View Analytics</span>
              </a>
            </div>
          </div>

          {/* System status */}
          <div className="card p-5">
            <span className="section-label block mb-4">System Status</span>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2.5 rounded bg-surface-container-high/40 border border-outline-variant/60">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-xs text-on-surface">API Server</span>
                </div>
                <span className="text-2xs text-on-surface-variant">Online</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded bg-surface-container-high/40 border border-outline-variant/60">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-xs text-on-surface">Database</span>
                </div>
                <span className="text-2xs text-on-surface-variant">Connected</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded bg-surface-container-high/40 border border-outline-variant/60">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-xs text-on-surface">Authentication Service</span>
                </div>
                <span className="text-2xs text-on-surface-variant">Operational</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
