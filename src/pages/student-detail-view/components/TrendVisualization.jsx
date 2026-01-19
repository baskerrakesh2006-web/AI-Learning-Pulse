import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const TrendVisualization = ({ trendData }) => {
  return (
    <div className="bg-card rounded-xl border border-primary/20 p-4 md:p-6 lg:p-8 aurora-glow-sm">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-secondary)" strokeWidth="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground">
            Historical Trend Analysis
          </h2>
          <p className="text-sm md:text-base text-muted-foreground font-caption">
            Learning Pulse Score progression over time
          </p>
        </div>
      </div>
      <div className="w-full h-64 md:h-80 lg:h-96">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="date" 
              stroke="var(--color-muted-foreground)" 
              style={{ fontSize: '12px', fontFamily: 'Source Sans 3' }}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)" 
              style={{ fontSize: '12px', fontFamily: 'Source Sans 3' }}
              domain={[0, 100]}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'var(--color-card)', 
                border: '1px solid var(--color-primary)',
                borderRadius: '8px',
                fontFamily: 'Source Sans 3'
              }}
            />
            <Legend 
              wrapperStyle={{ 
                fontFamily: 'Source Sans 3',
                fontSize: '14px'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="score" 
              stroke="var(--color-primary)" 
              strokeWidth={3}
              dot={{ fill: 'var(--color-primary)', r: 4 }}
              activeDot={{ r: 6 }}
              name="Learning Pulse"
            />
            <Line 
              type="monotone" 
              dataKey="classAverage" 
              stroke="var(--color-secondary)" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              name="Class Average"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-4 md:mt-6">
        <div className="bg-muted/20 rounded-lg p-3 md:p-4">
          <div className="text-xs md:text-sm font-caption text-muted-foreground mb-1">Current Score</div>
          <div className="text-xl md:text-2xl font-heading font-bold text-primary">
            {trendData?.[trendData?.length - 1]?.score}
          </div>
        </div>
        <div className="bg-muted/20 rounded-lg p-3 md:p-4">
          <div className="text-xs md:text-sm font-caption text-muted-foreground mb-1">30-Day Change</div>
          <div className="text-xl md:text-2xl font-heading font-bold text-success">
            +{(trendData?.[trendData?.length - 1]?.score - trendData?.[0]?.score)?.toFixed(1)}
          </div>
        </div>
        <div className="bg-muted/20 rounded-lg p-3 md:p-4">
          <div className="text-xs md:text-sm font-caption text-muted-foreground mb-1">Peak Score</div>
          <div className="text-xl md:text-2xl font-heading font-bold text-foreground">
            {Math.max(...trendData?.map(d => d?.score))}
          </div>
        </div>
        <div className="bg-muted/20 rounded-lg p-3 md:p-4">
          <div className="text-xs md:text-sm font-caption text-muted-foreground mb-1">Lowest Score</div>
          <div className="text-xl md:text-2xl font-heading font-bold text-foreground">
            {Math.min(...trendData?.map(d => d?.score))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendVisualization;