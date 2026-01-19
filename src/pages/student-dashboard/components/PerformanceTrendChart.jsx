import React from 'react';
import Icon from '../../../components/AppIcon';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const PerformanceTrendChart = ({ trendData }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-primary/20 rounded-lg p-3 aurora-glow-sm">
          <p className="text-sm font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center justify-between space-x-4">
              <span className="text-xs font-caption text-muted-foreground">{entry?.name}:</span>
              <span className="text-xs font-semibold data-text" style={{ color: entry?.color }}>
                {entry?.value}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-6 md:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <Icon name="TrendingUp" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
            Performance Trends
          </h3>
          <p className="text-xs md:text-sm font-caption text-muted-foreground">
            Your learning progress over the past 7 days
          </p>
        </div>
      </div>
      <div className="w-full h-64 md:h-80" aria-label="Performance trend line chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis
              dataKey="date"
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '12px', fontFamily: 'Source Sans 3' }}
            />
            <YAxis
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }}
              domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              height={36}
              iconType="line"
              formatter={(value) => <span className="text-xs font-caption text-foreground">{value}</span>}
            />
            <Line
              type="monotone"
              dataKey="pulseScore"
              name="Learning Pulse"
              stroke="var(--color-primary)"
              strokeWidth={2}
              dot={{ fill: 'var(--color-primary)', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="quizScore"
              name="Quiz Performance"
              stroke="var(--color-secondary)"
              strokeWidth={2}
              dot={{ fill: 'var(--color-secondary)', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-caption text-muted-foreground">Average Pulse</span>
            <Icon name="Activity" size={14} color="var(--color-primary)" />
          </div>
          <p className="text-2xl font-heading font-semibold text-primary data-text">
            {(trendData?.reduce((sum, item) => sum + item?.pulseScore, 0) / trendData?.length)?.toFixed(1)}
          </p>
        </div>
        <div className="p-4 bg-secondary/10 border border-secondary/20 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-caption text-muted-foreground">Average Quiz</span>
            <Icon name="Award" size={14} color="var(--color-secondary)" />
          </div>
          <p className="text-2xl font-heading font-semibold text-secondary data-text">
            {(trendData?.reduce((sum, item) => sum + item?.quizScore, 0) / trendData?.length)?.toFixed(1)}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default PerformanceTrendChart;