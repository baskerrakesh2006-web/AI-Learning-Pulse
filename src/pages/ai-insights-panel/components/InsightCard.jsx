import React from 'react';
import Icon from '../../../components/AppIcon';

const InsightCard = ({ insight }) => {
  const getConfidenceColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getConfidenceBgColor = (score) => {
    if (score >= 80) return 'bg-success/20';
    if (score >= 60) return 'bg-warning/20';
    return 'bg-error/20';
  };

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 aurora-glow-sm hover:aurora-glow-md transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3 flex-1 min-w-0">
          <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg ${getConfidenceBgColor(insight?.confidence)} flex items-center justify-center flex-shrink-0`}>
            <Icon name={insight?.icon} size={20} color={`var(--color-${insight?.confidence >= 80 ? 'success' : insight?.confidence >= 60 ? 'warning' : 'error'})`} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">{insight?.title}</h3>
            <p className="text-xs md:text-sm font-caption text-muted-foreground">{insight?.category}</p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full ${getConfidenceBgColor(insight?.confidence)} flex-shrink-0 ml-2`}>
          <span className={`text-xs md:text-sm font-medium ${getConfidenceColor(insight?.confidence)}`}>
            {insight?.confidence}% confidence
          </span>
        </div>
      </div>
      <p className="text-sm md:text-base text-foreground mb-4 leading-relaxed">{insight?.description}</p>
      <div className="space-y-3 mb-4">
        <div className="flex items-start space-x-2">
          <Icon name="TrendingUp" size={16} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-xs md:text-sm font-caption text-muted-foreground mb-1">Key Finding</p>
            <p className="text-sm md:text-base text-foreground">{insight?.keyFinding}</p>
          </div>
        </div>
        <div className="flex items-start space-x-2">
          <Icon name="Users" size={16} color="var(--color-secondary)" className="mt-0.5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-xs md:text-sm font-caption text-muted-foreground mb-1">Affected Students</p>
            <p className="text-sm md:text-base text-foreground">{insight?.affectedStudents} students ({insight?.affectedPercentage}%)</p>
          </div>
        </div>
      </div>
      <div className="bg-muted/20 rounded-lg p-3 md:p-4 mb-4">
        <div className="flex items-start space-x-2 mb-2">
          <Icon name="Lightbulb" size={16} color="var(--color-accent)" className="mt-0.5 flex-shrink-0" />
          <p className="text-xs md:text-sm font-medium text-foreground">Recommended Action</p>
        </div>
        <p className="text-sm md:text-base text-muted-foreground pl-6">{insight?.recommendation}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {insight?.tags?.map((tag, index) => (
          <span
            key={index}
            className="px-2 md:px-3 py-1 bg-primary/10 text-primary text-xs md:text-sm rounded-full font-caption"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default InsightCard;