import React from 'react';
import Icon from '../../../components/AppIcon';

const AllInsightsPanel = ({ insights }) => {
  const getInsightIcon = (type) => {
    switch (type) {
      case 'concern':
        return { name: 'AlertTriangle', color: 'var(--color-warning)' };
      case 'positive':
        return { name: 'CheckCircle2', color: 'var(--color-success)' };
      case 'pattern':
        return { name: 'TrendingUp', color: 'var(--color-primary)' };
      default:
        return { name: 'Info', color: 'var(--color-secondary)' };
    }
  };

  const getInsightBg = (type) => {
    switch (type) {
      case 'concern':
        return 'bg-warning/10 border-warning/20';
      case 'positive':
        return 'bg-success/10 border-success/20';
      case 'pattern':
        return 'bg-primary/10 border-primary/20';
      default:
        return 'bg-secondary/10 border-secondary/20';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-primary/20 p-4 md:p-6 lg:p-8 aurora-glow-sm">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
          <Icon name="Brain" size={20} color="var(--color-secondary)" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground">
            AI-Powered Insights
          </h2>
          <p className="text-sm md:text-base text-muted-foreground font-caption">
            Pattern recognition from behavioral data analysis
          </p>
        </div>
      </div>
      <div className="space-y-3 md:space-y-4">
        {insights?.map((insight, index) => {
          const iconData = getInsightIcon(insight?.type);
          return (
            <div 
              key={index} 
              className={`rounded-lg p-4 md:p-6 border ${getInsightBg(insight?.type)} transition-smooth hover:aurora-glow-sm`}
            >
              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-background/50 flex items-center justify-center flex-shrink-0">
                  <Icon name={iconData?.name} size={18} color={iconData?.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
                      {insight?.title}
                    </h3>
                    <span className="text-xs md:text-sm font-caption text-muted-foreground whitespace-nowrap">
                      Confidence: {insight?.confidence}%
                    </span>
                  </div>
                  <p className="text-sm md:text-base text-foreground/90 font-caption leading-relaxed mb-3">
                    {insight?.description}
                  </p>
                  {insight?.recommendation && (
                    <div className="bg-background/30 rounded-lg p-3 md:p-4 border border-primary/10">
                      <div className="flex items-start gap-2">
                        <Icon name="Lightbulb" size={16} color="var(--color-accent)" className="mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="text-xs md:text-sm font-caption font-semibold text-accent mb-1">
                            Recommended Action
                          </div>
                          <p className="text-xs md:text-sm text-foreground/80 font-caption">
                            {insight?.recommendation}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 md:mt-8 bg-muted/20 rounded-lg p-4 md:p-6 border border-primary/10">
        <div className="flex items-start gap-3">
          <Icon name="Info" size={18} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="text-sm md:text-base font-heading font-semibold text-foreground mb-2">
              About AI Analysis
            </h4>
            <p className="text-xs md:text-sm text-muted-foreground font-caption leading-relaxed">
              These insights are generated using machine learning algorithms that analyze patterns across multiple behavioral metrics, historical performance data, and peer comparisons. Confidence scores indicate the statistical reliability of each finding based on data quality and pattern consistency.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllInsightsPanel;