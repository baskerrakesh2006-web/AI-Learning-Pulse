import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CourseInsightPanel = ({ insights, onExportReport }) => {
  const getInsightIcon = (type) => {
    const icons = {
      'engagement': 'TrendingUp',
      'performance': 'Target',
      'intervention': 'AlertCircle',
      'success': 'Award'
    };
    return icons?.[type] || 'Info';
  };

  const getInsightColor = (type) => {
    const colors = {
      'engagement': { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/20' },
      'performance': { bg: 'bg-secondary/10', text: 'text-secondary', border: 'border-secondary/20' },
      'intervention': { bg: 'bg-warning/10', text: 'text-warning', border: 'border-warning/20' },
      'success': { bg: 'bg-success/10', text: 'text-success', border: 'border-success/20' }
    };
    return colors?.[type] || { bg: 'bg-muted/10', text: 'text-muted-foreground', border: 'border-muted/20' };
  };

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4 md:mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <Icon name="Brain" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
              AI-Generated Course Insights
            </h3>
            <p className="text-xs md:text-sm font-caption text-muted-foreground">
              Data-driven recommendations for course improvement
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          iconName="Download"
          iconPosition="left"
          onClick={onExportReport}
        >
          Export Report
        </Button>
      </div>
      <div className="space-y-3 md:space-y-4">
        {insights?.map((insight, index) => {
          const colors = getInsightColor(insight?.type);
          return (
            <div
              key={index}
              className={`p-4 md:p-6 ${colors?.bg} border ${colors?.border} rounded-xl`}
            >
              <div className="flex items-start space-x-4">
                <div className={`w-10 h-10 rounded-lg ${colors?.bg} border ${colors?.border} flex items-center justify-center flex-shrink-0`}>
                  <Icon name={getInsightIcon(insight?.type)} size={20} color={`var(--color-${colors?.text?.split('-')?.[1]})`} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                    <h4 className={`text-sm md:text-base font-heading font-semibold ${colors?.text}`}>
                      {insight?.title}
                    </h4>
                    <span className="inline-flex items-center px-2 py-1 bg-background/50 rounded text-xs font-caption text-foreground whitespace-nowrap">
                      {insight?.priority} Priority
                    </span>
                  </div>

                  <p className="text-sm text-foreground mb-3">
                    {insight?.description}
                  </p>

                  <div className="space-y-2">
                    <p className="text-xs font-caption text-muted-foreground">Recommended Actions:</p>
                    <ul className="space-y-1">
                      {insight?.actions?.map((action, actionIndex) => (
                        <li key={actionIndex} className="flex items-start space-x-2">
                          <Icon name="ArrowRight" size={14} color={`var(--color-${colors?.text?.split('-')?.[1]})`} className="mt-0.5 flex-shrink-0" />
                          <span className="text-xs text-foreground">{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {insight?.affectedStudents && (
                    <div className="mt-3 pt-3 border-t border-primary/10">
                      <p className="text-xs font-caption text-muted-foreground">
                        Affects {insight?.affectedStudents} students ({insight?.affectedPercentage}% of class)
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs font-caption text-muted-foreground">
              Insights are generated from real-time analysis of student behavioral data, assignment completion patterns, and engagement metrics. Recommendations update every 24 hours based on the latest course activity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseInsightPanel;