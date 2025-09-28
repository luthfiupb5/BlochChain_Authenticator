import React, { useState } from 'react';
import { Shield, Award, Users, AlertTriangle, TrendingUp, FileCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import LoginForm from '../components/auth/LoginForm';
import StatsCard from '../components/ui/StatsCard';
import RecentActivity from '../components/dashboard/RecentActivity';
import QuickActions from '../components/dashboard/QuickActions';

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) {
    return <LoginForm />;
  }

  const getStatsForRole = () => {
    switch (user.role) {
      case 'government':
        return [
          { label: 'Total Institutions', value: '150', icon: Users },
          { label: 'Certificates Issued', value: '250K', icon: Award },
          { label: 'Verifications Today', value: '5.2K', icon: FileCheck },
          { label: 'Fraud Detected', value: '12', icon: AlertTriangle },
        ];
      case 'institute':
        return [
          { label: 'Certificates Issued', value: '1,248', icon: Award },
          { label: 'Active Students', value: '2,456', icon: Users },
          { label: 'Pending Approvals', value: '23', icon: AlertTriangle },
          { label: 'Verification Rate', value: '99.8%', icon: TrendingUp },
        ];
      default:
        return [
          { label: 'My Certificates', value: '8', icon: Award },
          { label: 'Verifications', value: '156', icon: FileCheck },
          { label: 'Institutions', value: '3', icon: Users },
          { label: 'Trust Score', value: '98%', icon: Shield },
        ];
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user.name}
          </h1>
          <p className="text-gray-600 mt-1 capitalize">
            {user.role} Dashboard
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full">
          <Shield className="h-5 w-5" />
          <span className="font-medium">System Secure</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {getStatsForRole().map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <QuickActions userRole={user.role} />
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <RecentActivity userRole={user.role} />
        </div>
      </div>

      {/* System Status */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">System Status</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-green-800">Blockchain Network</p>
              <p className="text-lg font-bold text-green-600">Operational</p>
            </div>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-blue-800">AI Detection Engine</p>
              <p className="text-lg font-bold text-blue-600">Active</p>
            </div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
          </div>
          <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-orange-800">Verification API</p>
              <p className="text-lg font-bold text-orange-600">99.9% Uptime</p>
            </div>
            <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;