import React from 'react';
import Icon from '../../../components/AppIcon';

const AIRecommendationPanel = ({ recommendations, riskStatus }) => {
  const getPriorityConfig = (priority) => {
    const configs = {
      'High': {
        color: 'text-error',
        bgColor: 'bg-error/20',
        borderColor: 'border-error/30',
        icon: 'AlertCircle'
      },
      'Medium': {
        color: 'text-warning',
        bgColor: 'bg-warning/20',
        borderColor: 'border-warning/30',
        icon: 'AlertTriangle'
      },
      'Low': {
        color: 'text-success',
        bgColor: 'bg-success/20',
        borderColor: 'border-success/30',
        icon: 'CheckCircle2'
      }
    };
    return configs?.[priority] || configs?.['Low'];
  };

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-6 md:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
          <Icon name="Brain" size={20} color="var(--color-accent)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
            AI-Powered Recommendations
          </h3>
          <p className="text-xs md:text-sm font-caption text-muted-foreground">
            Personalized strategies to improve your learning outcomes
          </p>
        </div>
      </div>
      <div className="space-y-4">
        {recommendations?.map((rec, index) => {
          const config = getPriorityConfig(rec?.priority);
          return (
            <div
              key={index}
              className={`p-4 ${config?.bgColor} border ${config?.borderColor} rounded-lg transition-smooth hover:aurora-glow-sm`}
            >
              <div className="flex items-start space-x-3">
                <Icon name={config?.icon} size={18} color={`var(--color-${rec?.priority === 'High' ? 'error' : rec?.priority === 'Medium' ? 'warning' : 'success'})`} className="mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h4 className="text-sm font-medium text-foreground">{rec?.title}</h4>
                    <span className={`text-xs font-caption ${config?.color} whitespace-nowrap`}>
                      {rec?.priority} Priority
                    </span>
                  </div>
                  <p className="text-xs md:text-sm font-caption text-muted-foreground mb-3">
                    {rec?.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <Icon name="Target" size={14} color="var(--color-muted-foreground)" />
                    <span className="text-xs font-caption text-muted-foreground">
                      Expected Impact: <span className="text-primary font-medium">+{rec?.expectedImpact} points</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 p-4 bg-muted/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={16} color="var(--color-accent)" className="mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs font-caption text-muted-foreground mb-2">
              <span className="font-medium text-foreground">Pro Tip:</span> Focus on high-priority recommendations first for maximum impact on your Learning Pulse Score.
            </p>
            <p className="text-xs font-caption text-muted-foreground">
              These recommendations are generated based on your current behavioral patterns and learning cluster analysis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendationPanel;