import React from 'react';
import * as Icons from 'lucide-react';

const AppIcon = ({ name = 'Home', size = 24, color = 'currentColor', className = '', ...props }) => {
  const IconComponent = Icons[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in lucide-react`);
    return <Icons.HelpCircle size={size} color={color} className={className} {...props} />;
  }

  return <IconComponent size={size} color={color} className={className} {...props} />;
};

export default AppIcon;
