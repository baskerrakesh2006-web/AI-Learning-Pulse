import React, { useState, useEffect } from 'react';
import RoleAdaptiveSidebar from '../../components/ui/RoleAdaptiveSidebar';
import NavigationBreadcrumb from '../../components/ui/NavigationBreadcrumb';
import DataLoadingIndicator from '../../components/ui/DataLoadingIndicator';
import CourseSelector from './components/CourseSelector';
import CourseStudentTable from './components/CourseStudentTable';
import CourseAnalyticsPanel from './components/CourseAnalyticsPanel';
import LearningPatternClusters from './components/LearningPatternClusters';
import CourseInsightPanel from './components/CourseInsightPanel';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const CourseManagementView = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [activeTab, setActiveTab] = useState('students');

  const courses = [
    {
      id: 'CS101',
      name: 'Introduction to Computer Science',
      enrolledStudents: 45,
      averagePulse: 72,
      warningStudents: 8,
      atRiskStudents: 3
    },
    {
      id: 'MATH201',
      name: 'Advanced Calculus',
      enrolledStudents: 38,
      averagePulse: 68,
      warningStudents: 12,
      atRiskStudents: 5
    },
    {
      id: 'ENG102',
      name: 'English Literature',
      enrolledStudents: 52,
      averagePulse: 78,
      warningStudents: 6,
      atRiskStudents: 2
    },
    {
      id: 'PHYS301',
      name: 'Quantum Physics',
      enrolledStudents: 28,
      averagePulse: 65,
      warningStudents: 10,
      atRiskStudents: 6
    }
  ];

  const courseStudents = [
    {
      id: 'STU001',
      name: 'Emma Rodriguez',
      learningPulse: 85,
      assignmentCompletion: 92,
      participationLevel: 88,
      riskStatus: 'Stable',
      learningCluster: 'High Achievers'
    },
    {
      id: 'STU002',
      name: 'Michael Chen',
      learningPulse: 58,
      assignmentCompletion: 65,
      participationLevel: 52,
      riskStatus: 'Warning',
      learningCluster: 'Struggling Learners'
    },
    {
      id: 'STU003',
      name: 'Sarah Johnson',
      learningPulse: 76,
      assignmentCompletion: 82,
      participationLevel: 75,
      riskStatus: 'Stable',
      learningCluster: 'Steady Performers'
    },
    {
      id: 'STU004',
      name: 'David Kim',
      learningPulse: 42,
      assignmentCompletion: 48,
      participationLevel: 38,
      riskStatus: 'At-Risk',
      learningCluster: 'Struggling Learners'
    },
    {
      id: 'STU005',
      name: 'Jessica Martinez',
      learningPulse: 91,
      assignmentCompletion: 96,
      participationLevel: 94,
      riskStatus: 'Stable',
      learningCluster: 'High Achievers'
    },
    {
      id: 'STU006',
      name: 'Ryan Thompson',
      learningPulse: 67,
      assignmentCompletion: 72,
      participationLevel: 68,
      riskStatus: 'Stable',
      learningCluster: 'Steady Performers'
    },
    {
      id: 'STU007',
      name: 'Olivia Brown',
      learningPulse: 54,
      assignmentCompletion: 58,
      participationLevel: 48,
      riskStatus: 'Warning',
      learningCluster: 'Struggling Learners'
    },
    {
      id: 'STU008',
      name: 'James Wilson',
      learningPulse: 88,
      assignmentCompletion: 90,
      participationLevel: 86,
      riskStatus: 'Stable',
      learningCluster: 'High Achievers'
    }
  ];

  const courseAnalytics = {
    performanceDistribution: {
      veryLow: 2,
      low: 5,
      medium: 12,
      high: 18,
      veryHigh: 8
    },
    assignmentStats: {
      completed: 342,
      pending: 78,
      overdue: 25
    },
    behavioralAverages: {
      timePerQuestion: 38,
      rewatchCount: 2.8,
      studyHours: 16.5,
      quizScore: 78
    },
    struggleAreas: [
      {
        topic: 'Advanced Data Structures',
        affectedStudents: 42,
        description: 'Students showing difficulty with tree and graph implementations'
      },
      {
        topic: 'Algorithm Complexity Analysis',
        affectedStudents: 35,
        description: 'Challenges understanding Big O notation and time complexity'
      },
      {
        topic: 'Recursion Concepts',
        affectedStudents: 28,
        description: 'Difficulty visualizing recursive function execution'
      },
      {
        topic: 'Memory Management',
        affectedStudents: 22,
        description: 'Confusion about pointers and dynamic memory allocation'
      },
      {
        topic: 'Object-Oriented Design',
        affectedStudents: 18,
        description: 'Struggles with inheritance and polymorphism principles'
      },
      {
        topic: 'Debugging Techniques',
        affectedStudents: 15,
        description: 'Limited systematic approach to identifying and fixing errors'
      }
    ]
  };

  const learningClusters = [
    {
      id: 'cluster1',
      name: 'High Achievers',
      studentCount: 12,
      percentage: 27,
      characteristics: ['High engagement', 'Consistent study patterns', 'Strong quiz performance'],
      avgMetrics: {
        learningPulse: 88,
        studyHours: 22
      },
      recommendations: [
        'Provide advanced challenge problems',
        'Encourage peer mentoring opportunities',
        'Offer enrichment materials'
      ]
    },
    {
      id: 'cluster2',
      name: 'Steady Performers',
      studentCount: 20,
      percentage: 44,
      characteristics: ['Moderate engagement', 'Regular study habits', 'Average quiz scores'],
      avgMetrics: {
        learningPulse: 72,
        studyHours: 16
      },
      recommendations: [
        'Maintain current support level',
        'Encourage participation in study groups',
        'Provide targeted practice materials'
      ]
    },
    {
      id: 'cluster3',
      name: 'Struggling Learners',
      studentCount: 10,
      percentage: 22,
      characteristics: ['Low engagement', 'Irregular study patterns', 'Below-average performance'],
      avgMetrics: {
        learningPulse: 52,
        studyHours: 9
      },
      recommendations: [
        'Schedule one-on-one tutoring sessions',
        'Implement personalized learning plans',
        'Increase check-in frequency'
      ]
    },
    {
      id: 'cluster4',
      name: 'Inconsistent Performers',
      studentCount: 3,
      percentage: 7,
      characteristics: ['Variable engagement', 'Sporadic study habits', 'Fluctuating scores'],
      avgMetrics: {
        learningPulse: 64,
        studyHours: 13
      },
      recommendations: [
        'Identify external factors affecting performance',
        'Establish consistent study schedule',
        'Monitor progress weekly'
      ]
    }
  ];

  const courseInsights = [
    {
      type: 'intervention',
      title: 'Early Intervention Required',
      priority: 'High',
      description: 'Three students showing consistent decline in engagement over the past two weeks with assignment completion rates below 50%.',
      actions: [
        'Schedule individual meetings within 48 hours',
        'Review recent assignment submissions for quality indicators',
        'Contact academic advisors for additional support coordination'
      ],
      affectedStudents: 3,
      affectedPercentage: 7
    },
    {
      type: 'engagement',
      title: 'Participation Drop in Lab Sessions',
      priority: 'Medium',
      description: 'Overall lab participation decreased by 18% compared to previous month, particularly in afternoon sessions.',
      actions: [
        'Survey students about scheduling preferences',
        'Consider adding morning lab sections',
        'Implement more interactive lab activities'
      ],
      affectedStudents: 18,
      affectedPercentage: 40
    },
    {
      type: 'performance',
      title: 'Quiz Score Improvement Trend',
      priority: 'Low',
      description: 'Average quiz scores increased by 12% after implementing weekly review sessions, indicating effective intervention strategy.',
      actions: [
        'Continue weekly review sessions',
        'Document successful teaching strategies',
        'Share best practices with department'
      ],
      affectedStudents: 35,
      affectedPercentage: 78
    },
    {
      type: 'success',
      title: 'Peer Learning Initiative Success',
      priority: 'Low',
      description: 'Students participating in peer study groups show 15% higher learning pulse scores and better assignment completion rates.',
      actions: [
        'Expand peer mentoring program',
        'Recognize and reward active mentors',
        'Create structured study group guidelines'
      ],
      affectedStudents: 22,
      affectedPercentage: 49
    }
  ];

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setSelectedCourse(courses?.[0]?.id);
      setIsLoading(false);
    }, 1500);
  }, []);

  const handleBulkAction = (action, studentIds) => {
    console.log(`Bulk action ${action} for students:`, studentIds);
  };

  const handleExportReport = () => {
    console.log('Exporting course report...');
  };

  const tabs = [
    { id: 'students', label: 'Student List', icon: 'Users' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
    { id: 'clusters', label: 'Learning Patterns', icon: 'Network' },
    { id: 'insights', label: 'AI Insights', icon: 'Brain' }
  ];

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
        <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto">
          <NavigationBreadcrumb />

          <div className="mb-6 md:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-semibold text-foreground mb-2">
                  Course Management
                </h1>
                <p className="text-sm md:text-base text-muted-foreground">
                  Analyze student performance and patterns within course contexts
                </p>
              </div>

              <Button
                variant="outline"
                iconName="Download"
                iconPosition="left"
                onClick={handleExportReport}
              >
                Export Report
              </Button>
            </div>
          </div>

          {isLoading ? (
            <DataLoadingIndicator
              isLoading={true}
              message="Loading course data..."
              variant="default"
            />
          ) : (
            <div className="space-y-4 md:space-y-6 lg:space-y-8">
              <CourseSelector
                courses={courses}
                selectedCourse={selectedCourse}
                onCourseChange={setSelectedCourse}
                isLoading={false}
              />

              <div className="bg-card border border-primary/20 rounded-xl overflow-hidden">
                <div className="border-b border-primary/20 overflow-x-auto custom-scrollbar">
                  <div className="flex space-x-1 p-2 min-w-max">
                    {tabs?.map((tab) => (
                      <button
                        key={tab?.id}
                        onClick={() => setActiveTab(tab?.id)}
                        className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg transition-smooth whitespace-nowrap ${
                          activeTab === tab?.id
                            ? 'bg-primary/20 text-primary aurora-glow-sm' :'text-muted-foreground hover:bg-muted/30 hover:text-foreground'
                        }`}
                      >
                        <Icon
                          name={tab?.icon}
                          size={18}
                          color={activeTab === tab?.id ? 'var(--color-primary)' : 'currentColor'}
                        />
                        <span className="text-sm font-medium">{tab?.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 md:p-6 lg:p-8">
                  {activeTab === 'students' && (
                    <CourseStudentTable
                      students={courseStudents}
                      onBulkAction={handleBulkAction}
                    />
                  )}

                  {activeTab === 'analytics' && (
                    <CourseAnalyticsPanel courseData={courseAnalytics} />
                  )}

                  {activeTab === 'clusters' && (
                    <LearningPatternClusters clusters={learningClusters} />
                  )}

                  {activeTab === 'insights' && (
                    <CourseInsightPanel
                      insights={courseInsights}
                      onExportReport={handleExportReport}
                    />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CourseManagementView;