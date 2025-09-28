import React from 'react';
import { Award, FileCheck, AlertTriangle, Users, Clock } from 'lucide-react';

interface RecentActivityProps {
  userRole: string;
}

const RecentActivity: React.FC<RecentActivityProps> = ({ userRole }) => {
  const getActivitiesForRole = () => {
    switch (userRole) {
      case 'government':
        return [
          {
            icon: Users,
            title: 'New Institution Approved',
            description: 'Jharkhand Technical University added to network',
            time: '2 hours ago',
            type: 'success',
          },
          {
            icon: AlertTriangle,
            title: 'Fraud Alert',
            description: '3 suspicious certificates detected from unknown source',
            time: '4 hours ago',
            type: 'warning',
          },
          {
            icon: FileCheck,
            title: 'Verification Spike',
            description: '500+ certificate verifications in last hour',
            time: '6 hours ago',
            type: 'info',
          },
        ];
      case 'institute':
        return [
          {
            icon: Award,
            title: 'Certificate Issued',
            description: 'B.Tech degree for Rahul Kumar (SUN: JH2023001234)',
            time: '30 minutes ago',
            type: 'success',
          },
          {
            icon: FileCheck,
            title: 'Bulk Verification',
            description: '25 certificates verified by TCS recruiters',
            time: '2 hours ago',
            type: 'info',
          },
          {
            icon: Users,
            title: 'New Student Added',
            description: 'Priya Singh enrolled in M.Sc Computer Science',
            time: '5 hours ago',
            type: 'success',
          },
        ];
      default:
        return [
          {
            icon: FileCheck,
            title: 'Certificate Verified',
            description: 'Your B.Tech certificate was verified by Infosys',
            time: '1 hour ago',
            type: 'success',
          },
          {
            icon: Award,
            title: 'New Certificate Added',
            description: 'PG Diploma in Data Science certificate issued',
            time: '2 days ago',
            type: 'success',
          },
          {
            icon: Users,
            title: 'Profile Updated',
            description: 'Contact information updated successfully',
            time: '1 week ago',
            type: 'info',
          },
        ];
    }
  };

  const activities = getActivitiesForRole();

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'text-green-600';
      case 'warning':
        return 'text-orange-600';
      case 'error':
        return 'text-red-600';
      default:
        return 'text-blue-600';
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start space-x-4 p-4 hover:bg-gray-50 rounded-lg transition-colors">
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
              activity.type === 'success' ? 'bg-green-100' :
              activity.type === 'warning' ? 'bg-orange-100' :
              activity.type === 'error' ? 'bg-red-100' : 'bg-blue-100'
            }`}>
              <activity.icon className={`h-5 w-5 ${getTypeColor(activity.type)}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900">{activity.title}</p>
              <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
              <div className="flex items-center mt-2 text-xs text-gray-500">
                <Clock className="h-3 w-3 mr-1" />
                {activity.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;