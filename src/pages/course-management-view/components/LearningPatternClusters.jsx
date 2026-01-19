import React from 'react';
import Icon from '../../../components/AppIcon';

const LearningPatternClusters = ({ clusters }) => {
  const getClusterColor = (index) => {
    const colors = [
      { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/20' },
      { bg: 'bg-secondary/10', text: 'text-secondary', border: 'border-secondary/20' },
      { bg: 'bg-accent/10', text: 'text-accent', border: 'border-accent/20' },
      { bg: 'bg-success/10', text: 'text-success', border: 'border-success/20' }
    ];
    return colors?.[index % colors?.length];
  };

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 lg:p-8">
      <div className="flex items-center space-x-3 mb-4 md:mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <Icon name="Network" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
            Learning Pattern Clusters
          </h3>
          <p className="text-xs md:text-sm font-caption text-muted-foreground">
            Course-specific behavioral groupings
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {clusters?.map((cluster, index) => {
          const colors = getClusterColor(index);
          return (
            <div key={cluster?.id} className={`p-4 md:p-6 ${colors?.bg} border ${colors?.border} rounded-xl`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1 min-w-0">
                  <h4 className={`text-base md:text-lg font-heading font-semibold ${colors?.text} mb-1`}>
                    {cluster?.name}
                  </h4>
                  <p className="text-xs md:text-sm font-caption text-muted-foreground">
                    {cluster?.studentCount} students ({cluster?.percentage}%)
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${colors?.bg} border ${colors?.border} flex items-center justify-center`}>
                  <Icon name="Users" size={20} color={`var(--color-${colors?.text?.split('-')?.[1]})`} />
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-caption text-muted-foreground mb-2">Key Characteristics</p>
                  <div className="flex flex-wrap gap-2">
                    {cluster?.characteristics?.map((char, charIndex) => (
                      <span
                        key={charIndex}
                        className="inline-flex items-center px-2 py-1 bg-background/50 rounded text-xs font-caption text-foreground"
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-caption text-muted-foreground mb-2">Average Metrics</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 bg-background/50 rounded">
                      <p className="text-xs font-caption text-muted-foreground">Learning Pulse</p>
                      <p className="text-sm font-semibold text-foreground data-text">
                        {cluster?.avgMetrics?.learningPulse}
                      </p>
                    </div>
                    <div className="p-2 bg-background/50 rounded">
                      <p className="text-xs font-caption text-muted-foreground">Study Hours</p>
                      <p className="text-sm font-semibold text-foreground data-text">
                        {cluster?.avgMetrics?.studyHours}h
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-primary/10">
                  <p className="text-xs font-caption text-muted-foreground mb-2">Recommended Interventions</p>
                  <ul className="space-y-1">
                    {cluster?.recommendations?.map((rec, recIndex) => (
                      <li key={recIndex} className="flex items-start space-x-2">
                        <Icon name="CheckCircle2" size={14} color={`var(--color-${colors?.text?.split('-')?.[1]})`} className="mt-0.5 flex-shrink-0" />
                        <span className="text-xs text-foreground">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LearningPatternClusters;