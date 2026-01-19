import React from 'react';
import Icon from '../../../components/AppIcon';

const ScoringExplanation = ({ scoringBreakdown }) => {
  return (
    <div className="bg-card rounded-xl border border-primary/20 p-4 md:p-6 lg:p-8 aurora-glow-sm">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
          <Icon name="Calculator" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground">
            Scoring Algorithm Breakdown
          </h2>
          <p className="text-sm md:text-base text-muted-foreground font-caption">
            How the Learning Pulse Score is calculated
          </p>
        </div>
      </div>
      <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
        {scoringBreakdown?.map((item, index) => (
          <div key={index} className="bg-muted/20 rounded-lg p-4 md:p-6 border border-primary/10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon name={item?.icon} size={18} color="var(--color-primary)" />
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
                    {item?.metric}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground font-caption">
                    Weight: {item?.weight}%
                  </p>
                </div>
              </div>
              <div className="text-right sm:text-left">
                <div className="text-2xl md:text-3xl font-heading font-bold text-primary">
                  {item?.contribution}
                </div>
                <div className="text-xs md:text-sm font-caption text-muted-foreground">points contributed</div>
              </div>
            </div>

            <div className="mb-3">
              <div className="flex items-center justify-between text-xs md:text-sm font-caption text-muted-foreground mb-2">
                <span>Contribution to total score</span>
                <span>{((item?.contribution / 100) * 100)?.toFixed(1)}%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary aurora-glow-sm transition-smooth"
                  style={{ width: `${(item?.contribution / 100) * 100}%` }}
                />
              </div>
            </div>

            <p className="text-xs md:text-sm text-foreground/80 font-caption leading-relaxed">
              {item?.explanation}
            </p>
          </div>
        ))}
      </div>
      <div className="bg-primary/10 rounded-lg p-4 md:p-6 border border-primary/20">
        <div className="flex items-start gap-3 mb-4">
          <Icon name="Info" size={20} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="text-sm md:text-base font-heading font-semibold text-foreground mb-2">
              Algorithm Methodology
            </h4>
            <p className="text-xs md:text-sm text-foreground/90 font-caption leading-relaxed mb-3">
              The Learning Pulse Score uses a weighted algorithm that combines multiple behavioral metrics. Each metric is normalized to a 0-100 scale, then multiplied by its assigned weight. The final score represents the sum of all weighted contributions, providing a comprehensive view of student engagement and learning effectiveness.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
          <div className="bg-background/30 rounded-lg p-3 md:p-4 text-center">
            <div className="text-xl md:text-2xl font-heading font-bold text-primary mb-1">
              {scoringBreakdown?.reduce((sum, item) => sum + item?.contribution, 0)?.toFixed(1)}
            </div>
            <div className="text-xs md:text-sm font-caption text-muted-foreground">Total Score</div>
          </div>
          <div className="bg-background/30 rounded-lg p-3 md:p-4 text-center">
            <div className="text-xl md:text-2xl font-heading font-bold text-foreground mb-1">
              {scoringBreakdown?.length}
            </div>
            <div className="text-xs md:text-sm font-caption text-muted-foreground">Metrics Used</div>
          </div>
          <div className="bg-background/30 rounded-lg p-3 md:p-4 text-center">
            <div className="text-xl md:text-2xl font-heading font-bold text-foreground mb-1">
              100%
            </div>
            <div className="text-xs md:text-sm font-caption text-muted-foreground">Total Weight</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScoringExplanation;