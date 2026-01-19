import React from 'react';
import Icon from '../../../components/AppIcon';

const KPICard = ({ title, value, subtitle, icon, trend, trendValue, variant = 'default' }) => {
  const variantStyles = {
    default: 'bg-card border-primary/20',
    success: 'bg-success/10 border-success/30',
    warning: 'bg-warning/10 border-warning/30',
    danger: 'bg-error/10 border-error/30'
  };

  const iconColors = {
    default: 'var(--color-primary)',
    success: 'var(--color-success)',
    warning: 'var(--color-warning)',
    danger: 'var(--color-error)'
  };

  return (
    <div className={`p-4 md:p-6 rounded-xl border ${variantStyles?.[variant]} aurora-glow-sm transition-smooth hover:aurora-glow-md`}>
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
          <Icon name={icon} size={20} color={iconColors?.[variant]} />
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
            trend === 'up' ? 'bg-success/20 text-success' : 'bg-error/20 text-error'
          }`}>
            <Icon name={trend === 'up' ? 'TrendingUp' : 'TrendingDown'} size={12} />
            <span>{trendValue}</span>
          </div>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-xs md:text-sm font-caption text-muted-foreground">{title}</p>
        <p className="text-2xl md:text-3xl lg:text-4xl font-heading font-semibold text-foreground data-text">
          {value}
        </p>
        {subtitle && (
          <p className="text-xs font-caption text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </div>
  );
};

export default KPICard;