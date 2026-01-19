import React from 'react';

const Input = ({
  type = 'text',
  placeholder = '',
  value = '',
  onChange,
  disabled = false,
  className = '',
  error = false,
  label = '',
  ...props
}) => {
  const baseStyles = 'w-full px-4 py-2 border rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 bg-card text-foreground placeholder-muted-foreground';
  const borderStyles = error 
    ? 'border-error focus:ring-error focus:border-error'
    : 'border-border focus:ring-primary focus:border-primary';
  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium text-foreground mb-1">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`${baseStyles} ${borderStyles} ${disabledStyles} ${className}`}
        {...props}
      />
    </div>
  );
};

export default Input;
