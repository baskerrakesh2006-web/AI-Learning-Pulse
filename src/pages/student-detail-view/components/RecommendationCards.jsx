import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecommendationCards = ({ recommendations }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return { bg: 'bg-error/10 border-error/20', text: 'text-error', icon: 'AlertCircle' };
      case 'medium':
        return { bg: 'bg-warning/10 border-warning/20', text: 'text-warning', icon: 'AlertTriangle' };
      case 'low':
        return { bg: 'bg-success/10 border-success/20', text: 'text-success', icon: 'CheckCircle2' };
      default:
        return { bg: 'bg-muted/10 border-muted/20', text: 'text-muted-foreground', icon: 'Info' };
    }
  };

  return (
    <div className="bg-card rounded-xl border border-primary/20 p-4 md:p-6 lg:p-8 aurora-glow-sm">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent/20 flex items-center justify-center">
          <Icon name="Target" size={20} color="var(--color-accent)" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground">
            Intervention Strategies
          </h2>
          <p className="text-sm md:text-base text-muted-foreground font-caption">
            Personalized recommendations for student support
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {recommendations?.map((rec, index) => {
          const priorityStyle = getPriorityColor(rec?.priority);
          return (
            <div 
              key={index} 
              className={`rounded-lg p-4 md:p-6 border ${priorityStyle?.bg} transition-smooth hover:aurora-glow-sm`}
            >
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <div className="flex items-center gap-2">
                  <Icon name={priorityStyle?.icon} size={18} color={priorityStyle?.text?.replace('text-', 'var(--color-')} />
                  <span className={`text-xs md:text-sm font-caption font-semibold uppercase ${priorityStyle?.text}`}>
                    {rec?.priority} Priority
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Icon name="Clock" size={14} color="var(--color-muted-foreground)" />
                  <span className="text-xs font-caption text-muted-foreground whitespace-nowrap">
                    {rec?.timeframe}
                  </span>
                </div>
              </div>
              <h3 className="text-base md:text-lg font-heading font-semibold text-foreground mb-2 md:mb-3">
                {rec?.title}
              </h3>
              <p className="text-sm md:text-base text-foreground/90 font-caption leading-relaxed mb-4">
                {rec?.description}
              </p>
              <div className="bg-background/30 rounded-lg p-3 md:p-4 mb-4">
                <div className="text-xs md:text-sm font-caption font-semibold text-foreground mb-2">
                  Action Steps:
                </div>
                <ul className="space-y-2">
                  {rec?.actionSteps?.map((step, stepIndex) => (
                    <li key={stepIndex} className="flex items-start gap-2">
                      <Icon name="ChevronRight" size={14} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
                      <span className="text-xs md:text-sm text-foreground/80 font-caption">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
                <Button variant="outline" size="sm" iconName="FileText" iconPosition="left" className="flex-1">
                  View Details
                </Button>
                <Button variant="default" size="sm" iconName="CheckCircle2" iconPosition="left" className="flex-1">
                  Mark Complete
                </Button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 md:mt-8 bg-primary/10 rounded-lg p-4 md:p-6 border border-primary/20">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-3">
            <Icon name="Bell" size={20} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="text-sm md:text-base font-heading font-semibold text-foreground mb-1">
                Set Monitoring Alert
              </h4>
              <p className="text-xs md:text-sm text-muted-foreground font-caption">
                Receive notifications when behavioral patterns change significantly
              </p>
            </div>
          </div>
          <Button variant="default" size="sm" iconName="Plus" iconPosition="left" className="sm:w-auto">
            Create Alert
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RecommendationCards;