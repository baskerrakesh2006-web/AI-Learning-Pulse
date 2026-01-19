import React from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const AnalyticsCharts = ({ performanceData, riskDistribution }) => {
  const RISK_COLORS = {
    Stable: 'var(--color-success)',
    Warning: 'var(--color-warning)',
    'At-Risk': 'var(--color-error)'
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-primary/20 rounded-lg p-3 aurora-glow-sm">
          <p className="text-sm font-medium text-foreground">{payload?.[0]?.name}</p>
          <p className="text-xs font-caption text-muted-foreground mt-1">
            Count: <span className="text-primary font-medium data-text">{payload?.[0]?.value}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 aurora-glow-sm">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <Icon name="BarChart3" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground">Performance Distribution</h3>
            <p className="text-xs font-caption text-muted-foreground">Learning Pulse Score Ranges</p>
          </div>
        </div>
        <div className="w-full h-64" aria-label="Performance Distribution Bar Chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="range" 
                stroke="var(--color-muted-foreground)" 
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)" 
                style={{ fontSize: '12px' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 aurora-glow-sm">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
            <Icon name="PieChart" size={20} color="var(--color-secondary)" />
          </div>
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground">Risk Level Breakdown</h3>
            <p className="text-xs font-caption text-muted-foreground">Current Student Classification</p>
          </div>
        </div>
        <div className="w-full h-64" aria-label="Risk Level Distribution Pie Chart">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={riskDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100)?.toFixed(0)}%`}
                outerRadius={80}
                fill="var(--color-primary)"
                dataKey="value"
              >
                {riskDistribution?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={RISK_COLORS?.[entry?.name]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {riskDistribution?.map((item) => (
            <div key={item?.name} className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-1">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: RISK_COLORS?.[item?.name] }}
                />
                <span className="text-xs font-caption text-muted-foreground">{item?.name}</span>
              </div>
              <p className="text-lg font-medium data-text text-foreground">{item?.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCharts;