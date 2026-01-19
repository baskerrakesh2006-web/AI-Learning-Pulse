import React from 'react';
import Icon from '../../../components/AppIcon';

const PatternAnalysis = ({ patterns }) => {
  const getImpactColor = (impact) => {
    if (impact === 'High') return 'error';
    if (impact === 'Medium') return 'warning';
    return 'success';
  };

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 aurora-glow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent/20 flex items-center justify-center">
            <Icon name="Brain" size={20} color="var(--color-accent)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-foreground">Behavioral Pattern Analysis</h3>
            <p className="text-xs md:text-sm font-caption text-muted-foreground">Identified learning trends</p>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        {patterns?.map((pattern) => (
          <div
            key={pattern?.id}
            className="bg-muted/20 border border-primary/10 rounded-lg p-4 hover:bg-muted/30 transition-smooth"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3 flex-1 min-w-0">
                <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg bg-${getImpactColor(pattern?.impact)}/20 flex items-center justify-center flex-shrink-0`}>
                  <Icon name={pattern?.icon} size={16} color={`var(--color-${getImpactColor(pattern?.impact)})`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm md:text-base font-semibold text-foreground mb-1">{pattern?.title}</h4>
                  <p className="text-xs md:text-sm text-muted-foreground">{pattern?.description}</p>
                </div>
              </div>
              <span className={`px-2 md:px-3 py-1 bg-${getImpactColor(pattern?.impact)}/10 text-${getImpactColor(pattern?.impact)} text-xs md:text-sm rounded-full font-caption flex-shrink-0 ml-2`}>
                {pattern?.impact} Impact
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
              <div className="bg-background/50 rounded-lg p-3">
                <p className="text-xs font-caption text-muted-foreground mb-1">Frequency</p>
                <p className="text-sm md:text-base font-semibold text-foreground">{pattern?.frequency}</p>
              </div>
              <div className="bg-background/50 rounded-lg p-3">
                <p className="text-xs font-caption text-muted-foreground mb-1">Students Affected</p>
                <p className="text-sm md:text-base font-semibold text-foreground">{pattern?.studentsAffected}</p>
              </div>
              <div className="bg-background/50 rounded-lg p-3">
                <p className="text-xs font-caption text-muted-foreground mb-1">Correlation</p>
                <p className="text-sm md:text-base font-semibold text-foreground">{pattern?.correlation}</p>
              </div>
            </div>

            <div className="flex items-start space-x-2 bg-primary/5 rounded-lg p-3">
              <Icon name="Sparkles" size={14} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-caption text-muted-foreground mb-1">AI Interpretation</p>
                <p className="text-xs md:text-sm text-foreground">{pattern?.interpretation}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PatternAnalysis;