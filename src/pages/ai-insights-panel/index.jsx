import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleAdaptiveSidebar from '../../components/ui/RoleAdaptiveSidebar';
import NavigationBreadcrumb from '../../components/ui/NavigationBreadcrumb';
import DataLoadingIndicator from '../../components/ui/DataLoadingIndicator';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import InsightCard from './components/InsightCard';
import ClusterVisualization from './components/ClusterVisualization';
import PredictiveAnalytics from './components/PredictiveAnalytics';
import PatternAnalysis from './components/PatternAnalysis';
import InterventionMetrics from './components/InterventionMetrics';
import FilterPanel from './components/FilterPanel';

const AIInsightsPanel = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState({
    course: 'all',
    timePeriod: 'last-30-days',
    riskLevel: 'all'
  });

  const insights = [
    {
      id: 1,
      icon: 'AlertTriangle',
      title: 'Declining Engagement Pattern Detected',
      category: 'Engagement Analysis',
      confidence: 87,
      description: 'A significant cluster of students (23%) shows consistent decline in video engagement over the past 3 weeks, with average watch time dropping from 85% to 62% of content duration.',
      keyFinding: 'Students with declining engagement are 3.2x more likely to miss assignment deadlines',
      affectedStudents: 47,
      affectedPercentage: 23,
      recommendation: 'Implement personalized check-ins and consider breaking longer video content into shorter, focused segments. Schedule one-on-one sessions with students showing steepest decline.',
      tags: ['High Priority', 'Engagement', 'Video Content']
    },
    {
      id: 2,
      icon: 'TrendingUp',
      title: 'Positive Correlation: Study Hours & Quiz Performance',
      category: 'Performance Analysis',
      confidence: 92,
      description: 'Strong positive correlation (r=0.84) identified between weekly study hours and quiz scores. Students averaging 8+ hours weekly show 34% higher quiz performance compared to those with &lt;5 hours.',
      keyFinding: 'Each additional study hour correlates with 4.2 point increase in quiz scores',
      affectedStudents: 156,
      affectedPercentage: 76,
      recommendation: 'Promote study hour tracking features and create study group opportunities. Share success stories of high-performing students to motivate increased study time.',
      tags: ['Positive Trend', 'Study Habits', 'Performance']
    },
    {
      id: 3,
      icon: 'Clock',
      title: 'Late-Night Study Sessions Linked to Lower Retention',
      category: 'Behavioral Analysis',
      confidence: 78,
      description: 'Students consistently studying between 11 PM - 2 AM show 28% lower information retention rates compared to those studying during optimal hours (9 AM - 6 PM).',
      keyFinding: 'Late-night learners require 40% more review sessions to achieve same retention levels',
      affectedStudents: 34,
      affectedPercentage: 17,
      recommendation: 'Educate students about circadian rhythm impact on learning. Suggest optimal study schedules and provide time management resources.',
      tags: ['Study Timing', 'Retention', 'Sleep Health']
    },
    {
      id: 4,
      icon: 'Users',
      title: 'Collaborative Learning Shows Enhanced Outcomes',
      category: 'Social Learning',
      confidence: 85,
      description: 'Students participating in study groups (minimum 3 sessions/week) demonstrate 26% higher learning pulse scores and 31% better assignment completion rates.',
      keyFinding: 'Peer-to-peer teaching moments increase understanding by 45% for both tutor and learner',
      affectedStudents: 89,
      affectedPercentage: 43,
      recommendation: 'Facilitate structured study group formation. Create collaborative assignment opportunities and peer review systems.',
      tags: ['Collaboration', 'Peer Learning', 'Success Factor']
    }
  ];

  const clusters = [
    {
      id: 1,
      name: 'High Achievers',
      icon: 'Trophy',
      studentCount: 52,
      percentage: 25,
      description: 'Consistently high engagement, excellent time management, proactive learning approach',
      characteristics: [
        'Average Learning Pulse: 85-95',
        'Regular study schedule (7-10 hours/week)',
        'High video completion rates (90%+)',
        'Minimal inactivity periods'
      ],
      avgLearningPulse: 89
    },
    {
      id: 2,
      name: 'Steady Performers',
      icon: 'Activity',
      studentCount: 98,
      percentage: 48,
      description: 'Moderate engagement, consistent effort, room for optimization',
      characteristics: [
        'Average Learning Pulse: 65-84',
        'Moderate study hours (4-7 hours/week)',
        'Good assignment completion',
        'Occasional engagement dips'
      ],
      avgLearningPulse: 74
    },
    {
      id: 3,
      name: 'Struggling Learners',
      icon: 'AlertCircle',
      studentCount: 38,
      percentage: 19,
      description: 'Low engagement, irregular patterns, requires intervention',
      characteristics: [
        'Average Learning Pulse: 40-64',
        'Inconsistent study patterns',
        'High video skip rates',
        'Frequent inactivity periods (3+ days)'
      ],
      avgLearningPulse: 52
    },
    {
      id: 4,
      name: 'At-Risk Students',
      icon: 'AlertTriangle',
      studentCount: 17,
      percentage: 8,
      description: 'Critical intervention needed, multiple risk factors present',
      characteristics: [
        'Average Learning Pulse: Below 40',
        'Minimal platform engagement',
        'Missing assignments regularly',
        'Extended inactivity (5+ days)'
      ],
      avgLearningPulse: 34
    }
  ];

  const predictions = {
    totalStudents: 205,
    timeframe: 'Next 4 weeks',
    confidence: 84,
    accuracy: 87,
    trainingDataSize: '12,500+',
    outcomeDistribution: [
      { label: 'Excellent Progress', count: 58, percentage: 28 },
      { label: 'Good Progress', count: 89, percentage: 43 },
      { label: 'Average Progress', count: 42, percentage: 21 },
      { label: 'Needs Support', count: 16, percentage: 8 }
    ],
    riskIndicators: [
      'Declining engagement trends in 23% of students',
      'Assignment completion rates below 70% for 31 students',
      'Increased inactivity periods detected in 18% of cohort',
      'Video re-watch frequency suggesting comprehension issues'
    ]
  };

  const patterns = [
    {
      id: 1,
      icon: 'Repeat',
      title: 'High Re-watch Correlation with Confusion',
      description: 'Students re-watching video segments 3+ times show 67% correlation with low quiz scores on related topics',
      impact: 'High',
      frequency: 'Observed in 42% of struggling students',
      studentsAffected: '34 students',
      correlation: 'r = 0.67',
      interpretation: 'Multiple re-watches indicate content complexity issues. Consider supplementary materials or alternative explanations for these topics.'
    },
    {
      id: 2,
      icon: 'Zap',
      title: 'Fast Typing Speed Linked to Higher Engagement',
      description: 'Students with typing speeds above 60 WPM demonstrate 38% higher forum participation and note-taking activity',
      impact: 'Medium',
      frequency: 'Consistent across 78% of high performers',
      studentsAffected: '124 students',
      correlation: 'r = 0.58',
      interpretation: 'Technical proficiency enables better engagement. Consider typing skill workshops for students with lower speeds.'
    },
    {
      id: 3,
      icon: 'Calendar',
      title: 'Weekend Study Sessions Show Lower Effectiveness',
      description: 'Learning activities on weekends result in 22% lower retention compared to weekday sessions',
      impact: 'Medium',
      frequency: 'Affects 56% of students who study weekends',
      studentsAffected: '67 students',
      correlation: 'r = -0.44',
      interpretation: 'Weekend fatigue or distractions may impact learning quality. Encourage weekday study habits and lighter weekend review.'
    },
    {
      id: 4,
      icon: 'Target',
      title: 'Question Response Time Predicts Quiz Success',
      description: 'Students averaging 45-90 seconds per quiz question achieve 29% higher scores than those rushing (&lt;30s) or overthinking (&gt;120s)',
      impact: 'High',
      frequency: 'Observed across all student groups',
      studentsAffected: '189 students',
      correlation: 'r = 0.72',
      interpretation: 'Optimal pacing indicates comprehension and confidence. Teach time management strategies for quiz-taking.'
    }
  ];

  const interventionMetrics = {
    successRate: 76,
    successfulInterventions: 142,
    studentsHelped: 187,
    avgResponseTime: '2.3 days',
    improvementRate: 18,
    trendData: [
      { month: 'Sep', successRate: 68, studentsHelped: 45 },
      { month: 'Oct', successRate: 72, studentsHelped: 58 },
      { month: 'Nov', successRate: 74, studentsHelped: 62 },
      { month: 'Dec', successRate: 76, studentsHelped: 67 },
      { month: 'Jan', successRate: 78, studentsHelped: 71 }
    ],
    topInterventions: [
      {
        name: 'Personalized Study Plan',
        description: 'Custom weekly study schedules based on individual learning patterns and availability',
        successRate: 82,
        studentsImpacted: 67,
        avgDuration: '4 weeks'
      },
      {
        name: 'Peer Mentorship Program',
        description: 'Pairing struggling students with high performers for weekly guidance sessions',
        successRate: 78,
        studentsImpacted: 45,
        avgDuration: '6 weeks'
      },
      {
        name: 'Content Remediation',
        description: 'Targeted review sessions for topics showing high re-watch rates or low quiz scores',
        successRate: 74,
        studentsImpacted: 52,
        avgDuration: '3 weeks'
      }
    ]
  };

  // Course mapping for filtering
  const courseFilterMap = {
    'mathematics': {
      insights: [1, 2], // IDs of insights relevant to mathematics
      clusters: [1, 2], // IDs of clusters relevant to mathematics
      patterns: [1, 4]  // IDs of patterns relevant to mathematics
    },
    'science': {
      insights: [1, 3],
      clusters: [2, 3],
      patterns: [1, 3]
    },
    'english': {
      insights: [2, 4],
      clusters: [1, 2],
      patterns: [2, 4]
    },
    'history': {
      insights: [2, 4],
      clusters: [1, 2],
      patterns: [2, 4]
    },
    'computer-science': {
      insights: [1, 2, 3],
      clusters: [1, 3],
      patterns: [1, 2, 4]
    }
  };

  // Helper function to apply filters to data
  const applyFilters = (data, type) => {
    let filtered = [...data];
    
    // Filter by course - actually filter items like risk level does
    if (filters.course !== 'all') {
      const courseMap = courseFilterMap[filters.course];
      if (courseMap && courseMap[type]) {
        const relevantIds = courseMap[type];
        filtered = filtered.filter(item => relevantIds.includes(item.id));
        
        // Also adjust counts for filtered items
        filtered = filtered.map(item => {
          if (type === 'insights') {
            return {
              ...item,
              affectedStudents: Math.floor(item.affectedStudents * 0.7),
              affectedPercentage: Math.floor(item.affectedPercentage * 0.7)
            };
          } else if (type === 'clusters') {
            return {
              ...item,
              studentCount: Math.floor(item.studentCount * 0.7),
              percentage: Math.floor(item.percentage * 0.7)
            };
          } else if (type === 'patterns') {
            const studentsCount = parseInt(item.studentsAffected) || 0;
            return {
              ...item,
              studentsAffected: Math.floor(studentsCount * 0.7) + ' students'
            };
          }
          return item;
        });
      }
    }
    
    // Filter by risk level
    if (filters.riskLevel !== 'all') {
      if (type === 'insights') {
        filtered = filtered.filter(insight => {
          const riskMatch = insight.tags?.some(tag => 
            tag.toLowerCase().includes(filters.riskLevel) || 
            (filters.riskLevel === 'at-risk' && tag.toLowerCase().includes('risk'))
          );
          return riskMatch || (filters.riskLevel === 'warning' && insight.icon === 'AlertTriangle');
        });
      } else if (type === 'clusters') {
        if (filters.riskLevel === 'at-risk') {
          filtered = filtered.filter(cluster => cluster.name === 'At-Risk Students');
        } else if (filters.riskLevel === 'warning') {
          filtered = filtered.filter(cluster => cluster.name === 'Struggling Learners');
        } else if (filters.riskLevel === 'stable') {
          filtered = filtered.filter(cluster => 
            cluster.name === 'High Achievers' || cluster.name === 'Steady Performers'
          );
        }
      } else if (type === 'patterns') {
        if (filters.riskLevel === 'at-risk' || filters.riskLevel === 'warning') {
          filtered = filtered.filter(pattern => pattern.impact === 'High');
        }
      }
    }
    
    // Filter by time period - adjust counts/percentages
    if (filters.timePeriod === 'last-7-days') {
      filtered = filtered.map(item => {
        if (type === 'insights') {
          return {
            ...item,
            affectedStudents: Math.floor(item.affectedStudents * 0.3),
            affectedPercentage: Math.floor(item.affectedPercentage * 0.3)
          };
        } else if (type === 'clusters') {
          return {
            ...item,
            studentCount: Math.floor(item.studentCount * 0.3),
            percentage: Math.floor(item.percentage * 0.3)
          };
        }
        return item;
      });
    } else if (filters.timePeriod === 'last-90-days') {
      filtered = filtered.map(item => {
        if (type === 'insights') {
          return {
            ...item,
            affectedStudents: Math.floor(item.affectedStudents * 1.2),
            affectedPercentage: Math.floor(item.affectedPercentage * 1.2)
          };
        } else if (type === 'clusters') {
          return {
            ...item,
            studentCount: Math.floor(item.studentCount * 1.2),
            percentage: Math.floor(item.percentage * 1.2)
          };
        }
        return item;
      });
    }
    
    return filtered;
  };

  // Compute filtered data
  const filteredInsights = useMemo(() => applyFilters(insights, 'insights'), [filters]);
  const filteredClusters = useMemo(() => applyFilters(clusters, 'clusters'), [filters]);
  const filteredPatterns = useMemo(() => applyFilters(patterns, 'patterns'), [filters]);
  
  // Adjust predictions based on filters
  const filteredPredictions = useMemo(() => {
    let adjusted = { ...predictions };
    
    if (filters.riskLevel !== 'all') {
      if (filters.riskLevel === 'at-risk') {
        adjusted.outcomeDistribution = [
          { label: 'Excellent Progress', count: 20, percentage: 10 },
          { label: 'Good Progress', count: 30, percentage: 15 },
          { label: 'Average Progress', count: 50, percentage: 25 },
          { label: 'Needs Support', count: 100, percentage: 50 }
        ];
      } else if (filters.riskLevel === 'stable') {
        adjusted.outcomeDistribution = [
          { label: 'Excellent Progress', count: 80, percentage: 40 },
          { label: 'Good Progress', count: 90, percentage: 45 },
          { label: 'Average Progress', count: 25, percentage: 13 },
          { label: 'Needs Support', count: 5, percentage: 2 }
        ];
      }
    }
    
    if (filters.course !== 'all') {
      adjusted.totalStudents = Math.floor(adjusted.totalStudents * 0.7);
      adjusted.outcomeDistribution = adjusted.outcomeDistribution.map(item => ({
        ...item,
        count: Math.floor(item.count * 0.7),
        percentage: item.percentage
      }));
    }
    
    if (filters.timePeriod === 'last-7-days') {
      adjusted.totalStudents = Math.floor(adjusted.totalStudents * 0.3);
    } else if (filters.timePeriod === 'last-90-days') {
      adjusted.totalStudents = Math.floor(adjusted.totalStudents * 1.2);
    }
    
    return adjusted;
  }, [filters]);

  // Adjust intervention metrics based on filters
  const filteredInterventionMetrics = useMemo(() => {
    let adjusted = { ...interventionMetrics };
    
    if (filters.riskLevel === 'at-risk') {
      adjusted.successRate = 65;
      adjusted.successfulInterventions = 95;
      adjusted.studentsHelped = 120;
    } else if (filters.riskLevel === 'stable') {
      adjusted.successRate = 85;
      adjusted.successfulInterventions = 180;
      adjusted.studentsHelped = 220;
    }
    
    if (filters.course !== 'all') {
      adjusted.successfulInterventions = Math.floor(adjusted.successfulInterventions * 0.7);
      adjusted.studentsHelped = Math.floor(adjusted.studentsHelped * 0.7);
    }
    
    return adjusted;
  }, [filters]);

  const handleFilterChange = (key, value) => {
    if (key === 'refresh') {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 1500);
    } else {
      setFilters(prev => {
        const newFilters = { ...prev, [key]: value };
        // Trigger loading when filter changes to show refresh effect
        setIsLoading(true);
        setTimeout(() => {
          setIsLoading(false);
        }, 800);
        return newFilters;
      });
    }
  };

  const handleReset = () => {
    setFilters({
      course: 'all',
      timePeriod: 'last-30-days',
      riskLevel: 'all'
    });
  };

  const handleExport = () => {
    alert('Exporting AI insights report...\n\nReport will include:\n• All insight cards\n• Cluster analysis\n• Predictive analytics\n• Pattern analysis\n• Intervention metrics\n\nFormat: PDF with interactive charts');
  };

  return (
    <div className="min-h-screen bg-background">
      <RoleAdaptiveSidebar
        role="teacher"
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      <main
        className={`transition-smooth ${
          isSidebarCollapsed ? 'lg:ml-20' : 'lg:ml-60'
        } min-h-screen`}
      >
        <div className="p-4 md:p-6 lg:p-8">
          <NavigationBreadcrumb />

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 md:mb-8 gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                AI Insights Panel
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Advanced pattern recognition and predictive analytics for comprehensive student analysis
              </p>
            </div>
            <Button
              variant="outline"
              iconName="ArrowLeft"
              iconPosition="left"
              onClick={() => navigate('/teacher-dashboard')}
            >
              Back to Dashboard
            </Button>
          </div>

          <div className="mb-6 md:mb-8">
            <FilterPanel
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={handleReset}
              onExport={handleExport}
            />
          </div>

          {isLoading ? (
            <DataLoadingIndicator
              isLoading={true}
              message="Processing AI analysis..."
              progress={65}
            />
          ) : (
            <div className="space-y-6 md:space-y-8">
              <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 md:p-6">
                <div className="flex items-start space-x-3">
                  <Icon name="Sparkles" size={20} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h2 className="text-base md:text-lg font-semibold text-foreground mb-2">
                      AI-Powered Insights Overview
                    </h2>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      Our machine learning algorithms have analyzed behavioral patterns from 205 students across 12,500+ data points. 
                      The insights below represent statistically significant findings with confidence scores indicating prediction reliability. 
                      All recommendations are evidence-based and tailored to your student population.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4 md:mb-6">
                  Key Insights & Recommendations
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                  {filteredInsights?.map(insight => (
                    <InsightCard key={insight?.id} insight={insight} />
                  ))}
                </div>
              </div>

              <ClusterVisualization clusters={filteredClusters} />

              <PredictiveAnalytics predictions={filteredPredictions} />

              <PatternAnalysis patterns={filteredPatterns} />

              <InterventionMetrics metrics={filteredInterventionMetrics} />

              <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 aurora-glow-sm">
                <div className="flex items-start space-x-3 mb-4">
                  <Icon name="Info" size={20} color="var(--color-accent)" className="mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base md:text-lg font-semibold text-foreground mb-2">
                      About AI Analysis Methodology
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                      Our AI system employs ensemble learning techniques combining decision trees, neural networks, and clustering algorithms. 
                      All predictions undergo rigorous validation with 87% accuracy on historical data. Confidence scores reflect model certainty 
                      based on data quality, sample size, and pattern consistency.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-muted/20 rounded-lg p-3">
                        <p className="text-xs font-caption text-muted-foreground mb-1">Data Sources</p>
                        <p className="text-sm text-foreground">CSV files: students.csv, courses.csv, activity.csv</p>
                      </div>
                      <div className="bg-muted/20 rounded-lg p-3">
                        <p className="text-xs font-caption text-muted-foreground mb-1">Update Frequency</p>
                        <p className="text-sm text-foreground">Real-time processing with 5-minute refresh intervals</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AIInsightsPanel;