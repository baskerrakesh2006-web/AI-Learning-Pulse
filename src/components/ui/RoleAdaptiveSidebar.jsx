import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const RoleAdaptiveSidebar = ({ role = 'student', isCollapsed = false, onCollapseChange }) => {
  const menuItems = {
    student: [
      { label: 'Dashboard', href: '/student-dashboard' },
      { label: 'Learning Pulse', href: '/student-dashboard' },
    ],
    teacher: [
      { label: 'Dashboard', href: '/teacher-dashboard' },
      { label: 'Course Management', href: '/course-management-view' },
      { label: 'AI Insights', href: '/ai-insights-panel' },
    ],
    admin: [
      { label: 'Dashboard', href: '/' },
      { label: 'Users', href: '#' },
      { label: 'Reports', href: '#' },
    ]
  };

  const currentMenuItems = menuItems[role] || menuItems.student;

  return (
    <aside className={`${isCollapsed ? 'w-20' : 'w-64'} bg-gray-900 text-white transition-all duration-300 min-h-screen flex flex-col fixed left-0 top-0 z-50`}>
      <div className="p-4 flex items-center justify-between border-b border-gray-700">
        {!isCollapsed && <span className="font-bold text-lg">LearningPulse</span>}
        <button
          onClick={() => onCollapseChange?.(!isCollapsed)}
          className="p-1 hover:bg-gray-800 rounded-lg transition-colors"
        >
          {isCollapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {currentMenuItems.map((item, index) => (
          <a
            key={index}
            href={item.href}
            className="block px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors text-sm text-center md:text-left"
            title={isCollapsed ? item.label : ''}
          >
            {!isCollapsed && item.label}
            {isCollapsed && item.label.charAt(0)}
          </a>
        ))}
      </nav>
    </aside>
  );
};

export default RoleAdaptiveSidebar;
