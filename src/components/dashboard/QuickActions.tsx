import React from 'react';
import { Link } from 'react-router-dom';
import { Award, FileCheck, Users, Settings, PlusCircle, Eye } from 'lucide-react';

interface QuickActionsProps {
  userRole: string;
}

const QuickActions: React.FC<QuickActionsProps> = ({ userRole }) => {
  const getActionsForRole = () => {
    switch (userRole) {
      case 'government':
        return [
          { icon: Users, label: 'Add Institution', href: '/institutes', color: 'bg-blue-600' },
          { icon: Eye, label: 'Monitor Activity', href: '/monitoring', color: 'bg-green-600' },
          { icon: Settings, label: 'System Settings', href: '/settings', color: 'bg-gray-600' },
        ];
      case 'institute':
        return [
          { icon: Award, label: 'Issue Certificate', href: '/issue', color: 'bg-blue-600' },
          { icon: Users, label: 'Manage Students', href: '/students', color: 'bg-green-600' },
          { icon: Eye, label: 'View Issued', href: '/certificates', color: 'bg-purple-600' },
        ];
      default:
        return [
          { icon: FileCheck, label: 'Verify Certificate', href: '/verify', color: 'bg-blue-600' },
          { icon: Eye, label: 'My Certificates', href: '/my-certificates', color: 'bg-green-600' },
          { icon: Users, label: 'Find Institution', href: '/institutions', color: 'bg-purple-600' },
        ];
    }
  };

  const actions = getActionsForRole();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
      <div className="space-y-3">
        {actions.map((action, index) => (
          <Link
            key={index}
            to={action.href}
            className={`flex items-center p-4 rounded-lg text-white transition-all hover:scale-105 ${action.color}`}
          >
            <action.icon className="h-6 w-6 mr-3" />
            <span className="font-medium">{action.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;