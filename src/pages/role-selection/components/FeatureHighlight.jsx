import React from 'react';
import Icon from '../../../components/AppIcon';

const FeatureHighlight = () => {
  const highlights = [
    {
      icon: 'Activity',
      title: 'Real-time Monitoring',
      description: 'Track student engagement and behavioral patterns as they happen with instant updates'
    },
    {
      icon: 'Target',
      title: 'Early Risk Detection',
      description: 'Identify at-risk students before performance drops with predictive AI scoring'
    },
    {
      icon: 'Lightbulb',
      title: 'Personalized Recommendations',
      description: 'Receive AI-generated actionable insights tailored to individual learning needs'
    },
    {
      icon: 'BarChart3',
      title: 'Comprehensive Analytics',
      description: 'Visualize learning patterns and trends through interactive charts and dashboards'
    }
  ];

  return (
    <div className="mt-12 md:mt-16 lg:mt-20 px-4">
      <h3 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-center text-foreground mb-6 md:mb-8 lg:mb-10">
        Powered by Advanced AI Technology
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
        {highlights?.map((highlight, index) => (
          <div
            key={index}
            className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 aurora-glow-sm hover:aurora-glow-md transition-smooth"
          >
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-primary/20 flex items-center justify-center mb-3 md:mb-4">
              <Icon name={highlight?.icon} size={24} color="var(--color-primary)" />
            </div>
            <h4 className="text-base md:text-lg font-heading font-semibold text-foreground mb-2">
              {highlight?.title}
            </h4>
            <p className="text-sm md:text-base text-muted-foreground line-clamp-3">
              {highlight?.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureHighlight;