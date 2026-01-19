import React from 'react';
import Icon from '../../../components/AppIcon';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const BehavioralMetrics = ({ metrics, classAverages }) => {
  const metricCategories = [
    {
      id: 'timePerQuestion',
      title: 'Time Per Question',
      icon: 'Clock',
      value: metrics?.timePerQuestion,
      average: classAverages?.timePerQuestion,
      unit: 'seconds',
      description: 'Average time spent on each question',
      color: 'var(--color-primary)'
    },
    {
      id: 'reWatchCount',
      title: 'Re-watch Behavior',
      icon: 'RotateCcw',
      value: metrics?.reWatchCount,
      average: classAverages?.reWatchCount,
      unit: 'times',
      description: 'Frequency of content review',
      color: 'var(--color-secondary)'
    },
    {
      id: 'typingSpeed',
      title: 'Typing Speed',
      icon: 'Keyboard',
      value: metrics?.typingSpeed,
      average: classAverages?.typingSpeed,
      unit: 'WPM',
      description: 'Words per minute during assessments',
      color: 'var(--color-accent)'
    },
    {
      id: 'inactivityDays',
      title: 'Inactivity Period',
      icon: 'AlertCircle',
      value: metrics?.inactivityDays,
      average: classAverages?.inactivityDays,
      unit: 'days',
      description: 'Days without platform engagement',
      color: 'var(--color-warning)'
    },
    {
      id: 'studyHours',
      title: 'Study Hours',
      icon: 'BookOpen',
      value: metrics?.studyHours,
      average: classAverages?.studyHours,
      unit: 'hours/week',
      description: 'Weekly study time commitment',
      color: 'var(--color-success)'
    },
    {
      id: 'quizScore',
      title: 'Quiz Performance',
      icon: 'Award',
      value: metrics?.quizScore,
      average: classAverages?.quizScore,
      unit: '%',
      description: 'Average quiz score percentage',
      color: 'var(--color-primary)'
    }
  ];

  const getComparisonStatus = (value, average) => {
    const diff = ((value - average) / average) * 100;
    if (Math.abs(diff) < 5) return { text: 'On Par', color: 'text-muted-foreground', icon: 'Minus' };
    if (diff > 0) return { text: `${diff?.toFixed(1)}% Above`, color: 'text-success', icon: 'TrendingUp' };
    return { text: `${Math.abs(diff)?.toFixed(1)}% Below`, color: 'text-error', icon: 'TrendingDown' };
  };

  const chartData = metricCategories?.map(metric => ({
    name: metric?.title,
    student: metric?.value,
    class: metric?.average,
    color: metric?.color
  }));

  return (
    <div className="bg-card rounded-xl border border-primary/20 p-4 md:p-6 lg:p-8 aurora-glow-sm">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
          <Icon name="BarChart3" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground">
            Behavioral Metrics Analysis
          </h2>
          <p className="text-sm md:text-base text-muted-foreground font-caption">
            Detailed breakdown with class comparisons
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
        {metricCategories?.map((metric) => {
          const comparison = getComparisonStatus(metric?.value, metric?.average);
          return (
            <div key={metric?.id} className="bg-muted/20 rounded-lg p-4 md:p-6 border border-primary/10">
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon name={metric?.icon} size={18} color={metric?.color} />
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
                      {metric?.title}
                    </h3>
                    <p className="text-xs md:text-sm text-muted-foreground font-caption">
                      {metric?.description}
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-3 md:space-y-4">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-xs md:text-sm font-caption text-muted-foreground mb-1">Student Value</div>
                    <div className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                      {metric?.value} <span className="text-base md:text-lg text-muted-foreground">{metric?.unit}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs md:text-sm font-caption text-muted-foreground mb-1">Class Average</div>
                    <div className="text-lg md:text-xl font-heading font-semibold text-muted-foreground">
                      {metric?.average} <span className="text-sm">{metric?.unit}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-primary/10">
                  <Icon name={comparison?.icon} size={16} color={comparison?.color?.replace('text-', 'var(--color-')} />
                  <span className={`text-sm md:text-base font-caption font-medium ${comparison?.color}`}>
                    {comparison?.text}
                  </span>
                  <span className="text-xs md:text-sm text-muted-foreground font-caption ml-auto">vs. class average</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="bg-muted/10 rounded-lg p-4 md:p-6">
        <h3 className="text-base md:text-lg font-heading font-semibold text-foreground mb-4">
          Comparative Analysis Chart
        </h3>
        <div className="w-full h-64 md:h-80 lg:h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="name" 
                stroke="var(--color-muted-foreground)" 
                style={{ fontSize: '11px', fontFamily: 'Source Sans 3' }}
                angle={-15}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)" 
                style={{ fontSize: '12px', fontFamily: 'Source Sans 3' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-card)', 
                  border: '1px solid var(--color-primary)',
                  borderRadius: '8px',
                  fontFamily: 'Source Sans 3'
                }}
              />
              <Bar dataKey="student" name="Student" radius={[8, 8, 0, 0]}>
                {chartData?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.color} />
                ))}
              </Bar>
              <Bar dataKey="class" fill="var(--color-muted)" name="Class Average" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default BehavioralMetrics;