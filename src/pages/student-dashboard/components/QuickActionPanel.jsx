import React from 'react';
import Icon from '../../../components/AppIcon';


const QuickActionPanel = ({ onExportDashboard, onResetMetrics }) => {
  const quickActions = [
    {
      icon: 'Download',
      label: 'Export Dashboard',
      description: 'Save current analytics as PDF',
      action: onExportDashboard,
      variant: 'default'
    },
    {
      icon: 'RotateCcw',
      label: 'Reset Metrics',
      description: 'Return to default values',
      action: onResetMetrics,
      variant: 'outline'
    },
    {
      icon: 'Calendar',
      label: 'Schedule Review',
      description: 'Set learning check-in reminder',
      action: () => alert('Schedule review feature coming soon'),
      variant: 'outline'
    },
    {
      icon: 'MessageSquare',
      label: 'Get Support',
      description: 'Connect with academic advisor',
      action: () => alert('Support chat feature coming soon'),
      variant: 'outline'
    }
  ];

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-6 md:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
          <Icon name="Zap" size={20} color="var(--color-accent)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
            Quick Actions
          </h3>
          <p className="text-xs md:text-sm font-caption text-muted-foreground">
            Manage your learning dashboard
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quickActions?.map((action, index) => (
          <button
            key={index}
            onClick={action?.action}
            className="flex items-start space-x-3 p-4 bg-muted/20 hover:bg-muted/30 border border-transparent hover:border-primary/20 rounded-lg transition-smooth text-left group"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-smooth">
              <Icon name={action?.icon} size={18} color="var(--color-primary)" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground mb-1">{action?.label}</p>
              <p className="text-xs font-caption text-muted-foreground line-clamp-2">
                {action?.description}
              </p>
            </div>
          </button>
        ))}
      </div>
      <div className="mt-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Clock" size={16} color="var(--color-warning)" className="mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs font-caption text-muted-foreground">
              <span className="font-medium text-foreground">Last Updated:</span> {new Date()?.toLocaleString('en-US', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric',
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </p>
            <p className="text-xs font-caption text-muted-foreground mt-1">
              Analytics refresh every 5 minutes during active sessions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActionPanel;