import React from 'react';
import { ChevronRight } from 'lucide-react';

const NavigationBreadcrumb = ({ items = [] }) => {
  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
      {items.map((item, index) => (
        <div key={index} className="flex items-center">
          {index > 0 && <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />}
          <a
            href={item.href || '#'}
            className={`${
              index === items.length - 1
                ? 'text-gray-900 font-semibold'
                : 'text-gray-600 hover:text-gray-900'
            } transition-colors`}
          >
            {item.label}
          </a>
        </div>
      ))}
    </nav>
  );
};

export default NavigationBreadcrumb;
