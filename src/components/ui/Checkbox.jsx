import React from 'react';

const Checkbox = ({ 
  label, 
  checked = false, 
  onChange,
  disabled = false,
  className = '',
  ...props 
}) => {
  return (
    <label className={`flex items-center cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="w-4 h-4 text-primary rounded focus:ring-2 focus:ring-primary border border-border bg-card"
        {...props}
      />
      {label && <span className="ml-2 text-sm font-medium text-foreground">{label}</span>}
    </label>
  );
};

export default Checkbox;
