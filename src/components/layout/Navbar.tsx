import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Home, FileCheck, Award, Building, User, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navigationItems = [
    { path: '/', label: 'Home', icon: Home, public: true },
    { path: '/verify', label: 'Verify Certificate', icon: FileCheck, public: true },
    { path: '/dashboard', label: 'Dashboard', icon: Shield, requiresAuth: true },
    { path: '/issue', label: 'Issue Certificate', icon: Award, roles: ['institute'] },
    { path: '/institutes', label: 'Manage Institutes', icon: Building, roles: ['government'] },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-blue-600" />
            <div>
              <span className="text-xl font-bold text-gray-900">SecureCert</span>
              <p className="text-xs text-gray-500">Jharkhand Digital Credentials</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => {
              const shouldShow = item.public || 
                (item.requiresAuth && user) || 
                (item.roles && user && item.roles.includes(user.role));

              if (!shouldShow) return null;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-gray-600" />
                  <div className="text-sm">
                    <p className="font-medium text-gray-900">{user.name}</p>
                    <p className="text-gray-500 capitalize">{user.role}</p>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center space-x-1 px-3 py-2 text-sm text-gray-700 hover:text-red-600 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link
                to="/dashboard"
                className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;