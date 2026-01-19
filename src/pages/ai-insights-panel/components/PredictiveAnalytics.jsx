import React from 'react';
import Icon from '../../../components/AppIcon';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const PredictiveAnalytics = ({ predictions }) => {
  const chartData = predictions?.outcomeDistribution?.map(item => ({
    outcome: item?.label,
    students: item?.count,
    percentage: item?.percentage
  }));

  const getOutcomeColor = (outcome) => {
    if (outcome?.includes('Excellent') || outcome?.includes('Good')) return 'var(--color-success)';
    if (outcome?.includes('Average')) return 'var(--color-warning)';
    return 'var(--color-error)';
  };

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 aurora-glow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
            <Icon name="TrendingUp" size={20} color="var(--color-secondary)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-foreground">Predictive Analytics</h3>
            <p className="text-xs md:text-sm font-caption text-muted-foreground">Academic outcome forecasting</p>
          </div>
        </div>
        <div className="px-3 py-1 bg-secondary/10 rounded-full">
          <span className="text-xs md:text-sm font-medium text-secondary">{predictions?.accuracy}% accuracy</span>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6">
        <div className="bg-muted/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="Target" size={16} color="var(--color-primary)" />
            <h4 className="text-sm md:text-base font-semibold text-foreground">Prediction Summary</h4>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs md:text-sm text-muted-foreground font-caption">Total Students Analyzed:</span>
              <span className="text-sm md:text-base font-semibold text-foreground">{predictions?.totalStudents}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs md:text-sm text-muted-foreground font-caption">Prediction Timeframe:</span>
              <span className="text-sm md:text-base font-semibold text-foreground">{predictions?.timeframe}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs md:text-sm text-muted-foreground font-caption">Model Confidence:</span>
              <span className="text-sm md:text-base font-semibold text-secondary">{predictions?.confidence}%</span>
            </div>
          </div>
        </div>

        <div className="bg-muted/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="AlertTriangle" size={16} color="var(--color-warning)" />
            <h4 className="text-sm md:text-base font-semibold text-foreground">Risk Indicators</h4>
          </div>
          <div className="space-y-2">
            {predictions?.riskIndicators?.map((indicator, index) => (
              <div key={index} className="flex items-start space-x-2">
                <Icon name="ChevronRight" size={14} color="var(--color-warning)" className="mt-0.5 flex-shrink-0" />
                <span className="text-xs md:text-sm text-foreground">{indicator}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mb-6">
        <h4 className="text-sm md:text-base font-semibold text-foreground mb-4">Predicted Outcome Distribution</h4>
        <div className="w-full h-64 md:h-80" aria-label="Predicted Academic Outcomes Bar Chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="outcome" 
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
              <Legend 
                wrapperStyle={{ color: 'var(--color-foreground)' }}
              />
              <Bar dataKey="students" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} color="var(--color-accent)" className="mt-0.5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-xs md:text-sm font-medium text-foreground mb-1">Methodology Note</p>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              Predictions based on historical behavioral patterns, engagement metrics, and learning pulse scores. 
              Model trained on {predictions?.trainingDataSize} student records with {predictions?.accuracy}% validation accuracy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveAnalytics;