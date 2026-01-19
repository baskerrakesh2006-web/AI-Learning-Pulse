import React from 'react';
import Icon from '../AppIcon';

const RoleToggleComponent = ({ currentRole = 'student', onRoleChange }) => {
  const roles = [
    { id: 'student', label: 'Student', icon: 'GraduationCap' },
    { id: 'teacher', label: 'Teacher', icon: 'Users' },
    { id: 'home', label: 'Logout', icon: 'LogOut' }
  ];

  return (
    <div className="bg-card border border-primary/20 rounded-lg p-1 shadow-sm">
      <div className="flex items-center space-x-1">
        {roles.map((role) => {
          const isActive = currentRole === role.id;
          return (
            <button
              key={role.id}
              onClick={() => onRoleChange?.(role.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-200 font-medium text-sm min-w-[100px] justify-center ${
                isActive
                  ? 'bg-primary text-white shadow-md shadow-primary/20 aurora-glow-sm'
                  : 'bg-transparent text-muted-foreground hover:bg-primary/10 hover:text-foreground'
              }`}
            >
              <Icon 
                name={role.icon} 
                size={16} 
                color={isActive ? 'white' : 'currentColor'} 
              />
              <span>{role.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default RoleToggleComponent;
