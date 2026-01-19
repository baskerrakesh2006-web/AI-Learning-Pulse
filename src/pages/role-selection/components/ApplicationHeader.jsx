import React from 'react';
import Icon from '../../../components/AppIcon';

const ApplicationHeader = () => {
  return (
    <div className="text-center mb-8 md:mb-12 lg:mb-16">
      <div className="flex items-center justify-center mb-4 md:mb-6">
        <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-2xl bg-primary/20 flex items-center justify-center aurora-glow-md">
          <Icon name="Zap" size={40} color="var(--color-primary)" />
        </div>
      </div>

      <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-3 md:mb-4">
        Welcome to LearningPulseAI
      </h1>

      <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto mb-4 md:mb-6 px-4">
        AI-driven educational analytics platform for early student risk assessment and personalized learning insights
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-sm md:text-base text-muted-foreground">
        <div className="flex items-center space-x-2">
          <Icon name="Brain" size={18} color="var(--color-secondary)" />
          <span>Real-time AI Analysis</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={18} color="var(--color-success)" />
          <span>Privacy Compliant</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="TrendingUp" size={18} color="var(--color-accent)" />
          <span>Actionable Insights</span>
        </div>
      </div>
    </div>
  );
};

export default ApplicationHeader;