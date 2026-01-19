import React from 'react';
import Icon from '../../../components/AppIcon';

const LearningPulseCard = ({ pulseScore, riskStatus }) => {
  const getRiskConfig = (status) => {
    const configs = {
      'Stable': {
        color: 'text-success',
        bgColor: 'bg-success/20',
        borderColor: 'border-success/30',
        icon: 'CheckCircle2',
        message: 'Your learning patterns are healthy and consistent'
      },
      'Warning': {
        color: 'text-warning',
        bgColor: 'bg-warning/20',
        borderColor: 'border-warning/30',
        icon: 'AlertTriangle',
        message: 'Some learning behaviors need attention'
      },
      'At-Risk': {
        color: 'text-error',
        bgColor: 'bg-error/20',
        borderColor: 'border-error/30',
        icon: 'AlertCircle',
        message: 'Immediate intervention recommended'
      }
    };
    return configs?.[status] || configs?.['Stable'];
  };

  const config = getRiskConfig(riskStatus);
  const scorePercentage = (pulseScore / 100) * 100;

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-6 md:p-8 aurora-glow-md">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex-1 w-full">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
              <Icon name="Activity" size={24} color="var(--color-primary)" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
                Learning Pulse Score
              </h2>
              <p className="text-xs md:text-sm font-caption text-muted-foreground">
                Real-time AI-driven performance metric
              </p>
            </div>
          </div>

          <div className="relative w-full h-4 bg-muted/30 rounded-full overflow-hidden mb-4">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-secondary aurora-glow-sm transition-smooth"
              style={{ width: `${scorePercentage}%` }}
            />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary data-text">
                {pulseScore}
                <span className="text-2xl md:text-3xl text-muted-foreground">/100</span>
              </div>
              <p className="text-xs md:text-sm font-caption text-muted-foreground mt-1">
                Updated: {new Date()?.toLocaleString('en-US', { 
                  month: 'short', 
                  day: 'numeric', 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </p>
            </div>

            <div className={`flex items-center space-x-3 px-4 py-3 ${config?.bgColor} border ${config?.borderColor} rounded-lg`}>
              <Icon name={config?.icon} size={20} color={`var(--color-${riskStatus === 'Stable' ? 'success' : riskStatus === 'Warning' ? 'warning' : 'error'})`} />
              <div>
                <p className={`text-sm font-medium ${config?.color}`}>{riskStatus}</p>
                <p className="text-xs font-caption text-muted-foreground">{config?.message}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningPulseCard;