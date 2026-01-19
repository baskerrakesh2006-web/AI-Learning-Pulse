import React from 'react';
import Icon from '../../../components/AppIcon';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const CourseAnalyticsPanel = ({ courseData }) => {
  const performanceDistribution = [
    { range: '0-20', count: courseData?.performanceDistribution?.veryLow },
    { range: '21-40', count: courseData?.performanceDistribution?.low },
    { range: '41-60', count: courseData?.performanceDistribution?.medium },
    { range: '61-80', count: courseData?.performanceDistribution?.high },
    { range: '81-100', count: courseData?.performanceDistribution?.veryHigh }
  ];

  const assignmentData = [
    { name: 'Completed', value: courseData?.assignmentStats?.completed, color: 'var(--color-success)' },
    { name: 'Pending', value: courseData?.assignmentStats?.pending, color: 'var(--color-warning)' },
    { name: 'Overdue', value: courseData?.assignmentStats?.overdue, color: 'var(--color-error)' }
  ];

  const behavioralMetrics = [
    { metric: 'Avg Time/Question', value: `${courseData?.behavioralAverages?.timePerQuestion}s`, benchmark: '45s', status: courseData?.behavioralAverages?.timePerQuestion < 45 ? 'good' : 'concern' },
    { metric: 'Avg Re-watch Count', value: courseData?.behavioralAverages?.rewatchCount, benchmark: '2.5', status: courseData?.behavioralAverages?.rewatchCount > 2.5 ? 'concern' : 'good' },
    { metric: 'Avg Study Hours', value: `${courseData?.behavioralAverages?.studyHours}h`, benchmark: '15h', status: courseData?.behavioralAverages?.studyHours >= 15 ? 'good' : 'concern' },
    { metric: 'Avg Quiz Score', value: `${courseData?.behavioralAverages?.quizScore}%`, benchmark: '75%', status: courseData?.behavioralAverages?.quizScore >= 75 ? 'good' : 'concern' }
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 lg:p-8">
        <div className="flex items-center space-x-3 mb-4 md:mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <Icon name="BarChart3" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
              Performance Distribution
            </h3>
            <p className="text-xs md:text-sm font-caption text-muted-foreground">
              Learning Pulse Score ranges across enrolled students
            </p>
          </div>
        </div>

        <div className="w-full h-64 md:h-80" aria-label="Performance Distribution Bar Chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={performanceDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="range" stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
              <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="count" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 lg:p-8">
          <div className="flex items-center space-x-3 mb-4 md:mb-6">
            <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
              <Icon name="FileCheck" size={20} color="var(--color-secondary)" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
                Assignment Status
              </h3>
              <p className="text-xs md:text-sm font-caption text-muted-foreground">
                Course-wide completion rates
              </p>
            </div>
          </div>

          <div className="w-full h-64" aria-label="Assignment Status Pie Chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={assignmentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100)?.toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {assignmentData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 lg:p-8">
          <div className="flex items-center space-x-3 mb-4 md:mb-6">
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
              <Icon name="Activity" size={20} color="var(--color-accent)" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
                Behavioral Metrics
              </h3>
              <p className="text-xs md:text-sm font-caption text-muted-foreground">
                Course averages vs institutional benchmarks
              </p>
            </div>
          </div>

          <div className="space-y-3 md:space-y-4">
            {behavioralMetrics?.map((metric, index) => (
              <div key={index} className="flex items-center justify-between p-3 md:p-4 bg-muted/20 rounded-lg">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground mb-1">{metric?.metric}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-caption text-muted-foreground">
                      Benchmark: {metric?.benchmark}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-lg font-semibold text-foreground data-text">
                    {metric?.value}
                  </span>
                  <Icon
                    name={metric?.status === 'good' ? 'TrendingUp' : 'TrendingDown'}
                    size={20}
                    color={metric?.status === 'good' ? 'var(--color-success)' : 'var(--color-warning)'}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 lg:p-8">
        <div className="flex items-center space-x-3 mb-4 md:mb-6">
          <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
            <Icon name="AlertTriangle" size={20} color="var(--color-warning)" />
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
              Common Struggle Areas
            </h3>
            <p className="text-xs md:text-sm font-caption text-muted-foreground">
              Topics requiring additional support
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {courseData?.struggleAreas?.map((area, index) => (
            <div key={index} className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm font-medium text-foreground line-clamp-2">{area?.topic}</p>
                <span className="text-xs font-caption text-warning whitespace-nowrap ml-2">
                  {area?.affectedStudents}%
                </span>
              </div>
              <p className="text-xs font-caption text-muted-foreground line-clamp-2">
                {area?.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseAnalyticsPanel;