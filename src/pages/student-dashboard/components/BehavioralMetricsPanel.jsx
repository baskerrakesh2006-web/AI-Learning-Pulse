import React from 'react';
import Icon from '../../../components/AppIcon';


const BehavioralMetricsPanel = ({ metrics, onMetricChange }) => {
  const metricConfigs = [
    {
      key: 'timePerQuestion',
      label: 'Time Per Question',
      icon: 'Clock',
      unit: 'seconds',
      min: 10,
      max: 300,
      step: 5,
      description: 'Average time spent on each question'
    },
    {
      key: 'reWatchCount',
      label: 'Re-watch Count',
      icon: 'RotateCcw',
      unit: 'times',
      min: 0,
      max: 20,
      step: 1,
      description: 'Number of times content is reviewed'
    },
    {
      key: 'typingSpeed',
      label: 'Typing Speed',
      icon: 'Keyboard',
      unit: 'WPM',
      min: 10,
      max: 120,
      step: 5,
      description: 'Words per minute typing rate'
    },
    {
      key: 'inactivityDays',
      label: 'Inactivity Days',
      icon: 'CalendarOff',
      unit: 'days',
      min: 0,
      max: 30,
      step: 1,
      description: 'Days without platform activity'
    },
    {
      key: 'studyHours',
      label: 'Study Hours',
      icon: 'BookOpen',
      unit: 'hours/week',
      min: 0,
      max: 40,
      step: 1,
      description: 'Weekly study time commitment'
    },
    {
      key: 'quizScore',
      label: 'Quiz Score',
      icon: 'Award',
      unit: '%',
      min: 0,
      max: 100,
      step: 5,
      description: 'Average quiz performance'
    }
  ];

  const handleSliderChange = (key, value) => {
    onMetricChange(key, parseFloat(value));
  };

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-6 md:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
          <Icon name="Sliders" size={20} color="var(--color-secondary)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
            Behavioral Metrics
          </h3>
          <p className="text-xs md:text-sm font-caption text-muted-foreground">
            Adjust sliders to see real-time impact on your Learning Pulse
          </p>
        </div>
      </div>
      <div className="space-y-6">
        {metricConfigs?.map((config) => (
          <div key={config?.key} className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                <Icon name={config?.icon} size={18} color="var(--color-primary)" className="flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{config?.label}</p>
                  <p className="text-xs font-caption text-muted-foreground line-clamp-1">
                    {config?.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2 flex-shrink-0">
                <span className="text-lg md:text-xl font-heading font-semibold text-primary data-text whitespace-nowrap">
                  {metrics?.[config?.key]}
                </span>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{config?.unit}</span>
              </div>
            </div>

            <div className="relative">
              <input
                type="range"
                min={config?.min}
                max={config?.max}
                step={config?.step}
                value={metrics?.[config?.key]}
                onChange={(e) => handleSliderChange(config?.key, e?.target?.value)}
                className="w-full h-2 bg-muted/30 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 
                  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary 
                  [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:aurora-glow-sm
                  [&::-webkit-slider-thumb]:transition-smooth [&::-webkit-slider-thumb]:hover:aurora-glow-md
                  [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full 
                  [&::-moz-range-thumb]:bg-primary [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
                aria-label={`${config?.label} slider`}
              />
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-secondary rounded-full pointer-events-none"
                style={{ width: `${((metrics?.[config?.key] - config?.min) / (config?.max - config?.min)) * 100}%` }}
              />
            </div>

            <div className="flex justify-between text-xs font-caption text-muted-foreground">
              <span>{config?.min} {config?.unit}</span>
              <span>{config?.max} {config?.unit}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
          <p className="text-xs font-caption text-muted-foreground">
            Your Learning Pulse Score updates instantly as you adjust these metrics. The AI algorithm weighs each factor to provide personalized insights.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BehavioralMetricsPanel;