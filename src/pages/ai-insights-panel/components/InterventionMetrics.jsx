import React from 'react';
import Icon from '../../../components/AppIcon';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const InterventionMetrics = ({ metrics }) => {
  return (
    <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 aurora-glow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-success/20 flex items-center justify-center">
            <Icon name="Activity" size={20} color="var(--color-success)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-foreground">Intervention Effectiveness</h3>
            <p className="text-xs md:text-sm font-caption text-muted-foreground">Impact tracking and outcomes</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-success/10 border border-success/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="CheckCircle" size={16} color="var(--color-success)" />
            <p className="text-xs font-caption text-muted-foreground">Success Rate</p>
          </div>
          <p className="text-xl md:text-2xl font-bold text-success">{metrics?.successRate}%</p>
          <p className="text-xs text-muted-foreground mt-1">{metrics?.successfulInterventions} successful</p>
        </div>

        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Users" size={16} color="var(--color-primary)" />
            <p className="text-xs font-caption text-muted-foreground">Students Helped</p>
          </div>
          <p className="text-xl md:text-2xl font-bold text-primary">{metrics?.studentsHelped}</p>
          <p className="text-xs text-muted-foreground mt-1">Across all interventions</p>
        </div>

        <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Clock" size={16} color="var(--color-warning)" />
            <p className="text-xs font-caption text-muted-foreground">Avg Response Time</p>
          </div>
          <p className="text-xl md:text-2xl font-bold text-warning">{metrics?.avgResponseTime}</p>
          <p className="text-xs text-muted-foreground mt-1">From detection to action</p>
        </div>

        <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} color="var(--color-secondary)" />
            <p className="text-xs font-caption text-muted-foreground">Improvement Rate</p>
          </div>
          <p className="text-xl md:text-2xl font-bold text-secondary">+{metrics?.improvementRate}%</p>
          <p className="text-xs text-muted-foreground mt-1">Learning pulse increase</p>
        </div>
      </div>
      <div className="mb-6">
        <h4 className="text-sm md:text-base font-semibold text-foreground mb-4">Intervention Effectiveness Over Time</h4>
        <div className="w-full h-64 md:h-80" aria-label="Intervention Effectiveness Trend Line Chart">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={metrics?.trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--color-muted-foreground)"
                tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  color: 'var(--color-foreground)'
                }}
              />
              <Legend wrapperStyle={{ color: 'var(--color-foreground)' }} />
              <Line 
                type="monotone" 
                dataKey="successRate" 
                stroke="var(--color-success)" 
                strokeWidth={2}
                dot={{ fill: 'var(--color-success)', r: 4 }}
                name="Success Rate (%)"
              />
              <Line 
                type="monotone" 
                dataKey="studentsHelped" 
                stroke="var(--color-primary)" 
                strokeWidth={2}
                dot={{ fill: 'var(--color-primary)', r: 4 }}
                name="Students Helped"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="space-y-3">
        <h4 className="text-sm md:text-base font-semibold text-foreground">Top Performing Interventions</h4>
        {metrics?.topInterventions?.map((intervention, index) => (
          <div
            key={index}
            className="bg-muted/20 border border-primary/10 rounded-lg p-4 hover:bg-muted/30 transition-smooth"
          >
            <div className="flex items-center justify-between mb-2">
              <h5 className="text-sm md:text-base font-semibold text-foreground">{intervention?.name}</h5>
              <span className="px-2 md:px-3 py-1 bg-success/10 text-success text-xs md:text-sm rounded-full font-caption">
                {intervention?.successRate}% success
              </span>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground mb-3">{intervention?.description}</p>
            <div className="flex flex-wrap gap-4 text-xs md:text-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={14} color="var(--color-primary)" />
                <span className="text-muted-foreground">{intervention?.studentsImpacted} students</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={14} color="var(--color-warning)" />
                <span className="text-muted-foreground">{intervention?.avgDuration} avg duration</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InterventionMetrics;