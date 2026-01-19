import React from 'react';
import Icon from '../../../components/AppIcon';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const LearningClusterVisualization = ({ clusterData, currentCluster }) => {
  const COLORS = {
    'High Performers': 'var(--color-success)',
    'Steady Learners': 'var(--color-primary)',
    'Needs Support': 'var(--color-warning)',
    'At-Risk': 'var(--color-error)'
  };

  const chartData = Object.entries(clusterData)?.map(([name, value]) => ({
    name,
    value,
    color: COLORS?.[name]
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-primary/20 rounded-lg p-3 aurora-glow-sm">
          <p className="text-sm font-medium text-foreground">{payload?.[0]?.name}</p>
          <p className="text-xs font-caption text-muted-foreground">
            {payload?.[0]?.value} students ({((payload?.[0]?.value / chartData?.reduce((sum, item) => sum + item?.value, 0)) * 100)?.toFixed(1)}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-6 md:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
          <Icon name="Users" size={20} color="var(--color-secondary)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
            Learning Cluster Analysis
          </h3>
          <p className="text-xs md:text-sm font-caption text-muted-foreground">
            Your position among peer learning groups
          </p>
        </div>
      </div>
      <div className="mb-6">
        <div className="flex items-center justify-between p-4 bg-primary/10 border border-primary/20 rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="Target" size={18} color="var(--color-primary)" />
            <span className="text-sm font-medium text-foreground">Your Cluster:</span>
          </div>
          <span className="text-sm font-semibold text-primary">{currentCluster}</span>
        </div>
      </div>
      <div className="w-full h-64 md:h-80" aria-label="Learning cluster distribution pie chart">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius="80%"
              fill="#8884d8"
              dataKey="value"
            >
              {chartData?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry?.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              formatter={(value) => <span className="text-xs font-caption text-foreground">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 space-y-3">
        {Object.entries(clusterData)?.map(([cluster, count]) => (
          <div
            key={cluster}
            className={`flex items-center justify-between p-3 rounded-lg transition-smooth ${
              cluster === currentCluster
                ? 'bg-primary/20 border border-primary/30' :'bg-muted/20'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: COLORS?.[cluster] }}
              />
              <span className="text-sm font-medium text-foreground">{cluster}</span>
            </div>
            <span className="text-sm font-caption text-muted-foreground data-text">
              {count} students
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LearningClusterVisualization;