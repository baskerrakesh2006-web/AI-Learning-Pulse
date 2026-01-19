import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import RoleAdaptiveSidebar from '../../components/ui/RoleAdaptiveSidebar';
import NavigationBreadcrumb from '../../components/ui/NavigationBreadcrumb';
import DataLoadingIndicator from '../../components/ui/DataLoadingIndicator';
import Button from '../../components/ui/Button';
import StudentHeader from './components/StudentHeader';
import TrendVisualization from './components/TrendVisualization';
import BehavioralMetrics from './components/BehavioralMetrics';
import AllInsightsPanel from './components/AllInsightsPanel';
import RecommendationCards from './components/RecommendationCards';
import ScoringExplanation from './components/ScoringExplanation';
import TeacherNotes from './components/TeacherNotes';

const StudentDetailView = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentRole] = useState('teacher');

  const studentData = {
    id: 'STU-2024-1847',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@learningpulse.edu',
    course: 'Advanced Mathematics',
    learningPulse: 67,
    riskStatus: 'Warning',
    cluster: 'Moderate Engagement'
  };

  const trendData = [
    { date: '12/19', score: 72, classAverage: 75 },
    { date: '12/22', score: 70, classAverage: 76 },
    { date: '12/25', score: 68, classAverage: 75 },
    { date: '12/28', score: 65, classAverage: 77 },
    { date: '12/31', score: 64, classAverage: 76 },
    { date: '01/03', score: 66, classAverage: 78 },
    { date: '01/06', score: 67, classAverage: 77 },
    { date: '01/09', score: 68, classAverage: 79 },
    { date: '01/12', score: 67, classAverage: 78 },
    { date: '01/15', score: 69, classAverage: 80 },
    { date: '01/18', score: 67, classAverage: 79 }
  ];

  const behavioralMetrics = {
    timePerQuestion: 145,
    reWatchCount: 8,
    typingSpeed: 42,
    inactivityDays: 3,
    studyHours: 12,
    quizScore: 72
  };

  const classAverages = {
    timePerQuestion: 120,
    reWatchCount: 5,
    typingSpeed: 55,
    inactivityDays: 2,
    studyHours: 15,
    quizScore: 78
  };

  const aiInsights = [
    {
      type: 'concern',
      title: 'Declining Engagement Pattern Detected',
      description: 'Analysis shows a 12% decrease in study hours over the past 3 weeks, correlating with a 7-point drop in Learning Pulse Score. This pattern is consistent with students experiencing increased academic stress or external distractions.',
      confidence: 87,
      recommendation: 'Schedule a one-on-one check-in to identify potential barriers to engagement. Consider offering flexible study schedule options or connecting with academic support services.'
    },
    {
      type: 'pattern',
      title: 'Extended Time Per Question Trend',
      description: 'Student consistently spends 20% more time per question compared to class average, particularly on complex problem-solving tasks. This may indicate thorough analytical thinking or potential comprehension challenges.',
      confidence: 92,
      recommendation: 'Provide additional practice materials with step-by-step solutions. Consider pairing with a peer mentor for collaborative problem-solving sessions.'
    },
    {
      type: 'positive',
      title: 'Strong Content Review Behavior',
      description: 'Re-watch frequency is 60% higher than class average, demonstrating proactive learning approach and commitment to mastery. This behavior correlates with improved retention in previous assessments.',
      confidence: 95,
      recommendation: 'Acknowledge this positive learning strategy. Encourage continued use of review materials and consider this student as a potential peer mentor for others.'
    },
    {
      type: 'concern',
      title: 'Typing Speed Below Optimal Range',
      description: 'Current typing speed of 42 WPM is 24% below class average, potentially impacting assessment completion times and creating unnecessary time pressure during timed evaluations.',
      confidence: 78,
      recommendation: 'Recommend typing practice resources or consider extended time accommodations for assessments. Monitor if this affects performance on timed tasks.'
    }
  ];

  const recommendations = [
    {
      priority: 'high',
      title: 'Immediate Academic Support Intervention',
      description: 'Schedule a comprehensive academic support session within the next 48 hours to address declining engagement patterns and identify specific learning barriers.',
      timeframe: 'Next 2 days',
      actionSteps: [
        'Contact student via email and learning platform messaging',
        'Schedule 30-minute one-on-one meeting during office hours',
        'Prepare personalized learning plan based on behavioral data',
        'Connect with academic advisor for additional support resources'
      ]
    },
    {
      priority: 'high',
      title: 'Customized Study Resource Package',
      description: 'Provide targeted supplementary materials focusing on areas where extended time per question indicates comprehension challenges, particularly in complex problem-solving.',
      timeframe: 'This week',
      actionSteps: [
        'Identify specific topics with longest completion times',
        'Compile step-by-step solution guides and practice problems',
        'Share video tutorials for visual learning reinforcement',
        'Schedule follow-up to assess resource effectiveness'
      ]
    },
    {
      priority: 'medium',
      title: 'Peer Collaboration Program',
      description: 'Facilitate peer study group participation to leverage collaborative learning benefits and provide social academic support structure.',
      timeframe: 'Next 2 weeks',
      actionSteps: [
        'Identify compatible study group based on learning cluster',
        'Introduce student to peer mentor with similar course challenges',
        'Establish weekly group study session schedule',
        'Monitor participation and engagement levels'
      ]
    },
    {
      priority: 'medium',
      title: 'Assessment Accommodation Review',
      description: 'Evaluate need for extended time or alternative assessment formats based on typing speed and processing time patterns.',
      timeframe: 'Next 2 weeks',
      actionSteps: [
        'Review current assessment performance data',
        'Consult with accessibility services if appropriate',
        'Consider untimed practice assessments',
        'Document accommodation effectiveness'
      ]
    }
  ];

  const scoringBreakdown = [
    {
      metric: 'Quiz Performance',
      icon: 'Award',
      weight: 30,
      contribution: 21.6,
      explanation: 'Current quiz score of 72% contributes 21.6 points to the overall Learning Pulse Score. This metric has the highest weight as it directly reflects content mastery and academic achievement.'
    },
    {
      metric: 'Study Hours',
      icon: 'BookOpen',
      weight: 25,
      contribution: 20.0,
      explanation: 'Weekly study hours of 12 (80% of recommended 15 hours) contributes 20.0 points. Consistent study time is a strong predictor of academic success and engagement.'
    },
    {
      metric: 'Time Management',
      icon: 'Clock',
      weight: 15,
      contribution: 9.0,
      explanation: 'Time per question efficiency (145 seconds vs 120 average) contributes 9.0 points. This metric reflects problem-solving speed and content familiarity.'
    },
    {
      metric: 'Content Review',
      icon: 'RotateCcw',
      weight: 15,
      contribution: 12.0,
      explanation: 'Re-watch behavior (8 times vs 5 average) contributes 12.0 points. Higher review frequency indicates proactive learning approach and commitment to mastery.'
    },
    {
      metric: 'Platform Engagement',
      icon: 'Activity',
      weight: 10,
      contribution: 2.5,
      explanation: 'Recent inactivity period of 3 days contributes 2.5 points. Regular platform engagement is essential for maintaining learning momentum and staying current with course materials.'
    },
    {
      metric: 'Technical Proficiency',
      icon: 'Keyboard',
      weight: 5,
      contribution: 1.9,
      explanation: 'Typing speed of 42 WPM (76% of class average) contributes 1.9 points. While less weighted, this affects assessment completion efficiency and overall learning experience.'
    }
  ];

  const teacherNotes = [
    {
      id: 1,
      content: 'Student showed significant improvement in problem-solving approach during last office hours session. Recommended additional practice with algebraic word problems. Will follow up next week to assess progress.',
      timestamp: '2026-01-15T14:30:00',
      author: 'Prof. Sarah Mitchell'
    },
    {
      id: 2,
      content: 'Noticed decreased participation in class discussions over past two weeks. Reached out via email to check on well-being and offer support. Student mentioned increased workload from other courses.',
      timestamp: '2026-01-10T09:15:00',
      author: 'Prof. Sarah Mitchell'
    },
    {
      id: 3,
      content: 'Connected student with peer tutor for additional support with calculus concepts. Tutor reports positive engagement and willingness to learn. Scheduling weekly sessions.',
      timestamp: '2026-01-05T16:45:00',
      author: 'Academic Advisor - James Chen'
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleRoleChange = (newRole) => {
    if (newRole === 'student') {
      navigate('/student-dashboard');
    } else {
      navigate('/teacher-dashboard');
    }
  };

  const handleExportReport = () => {
    console.log('Exporting comprehensive student report...');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <DataLoadingIndicator 
          isLoading={true} 
          message="Loading student behavioral analysis..." 
          variant="overlay"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <RoleAdaptiveSidebar 
        role={currentRole}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      <main className={`transition-smooth ${isSidebarCollapsed ? 'lg:ml-20' : 'lg:ml-60'}`}>
        <div className="p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <NavigationBreadcrumb />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 md:mb-8">
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                  Student Detail Analysis
                </h1>
                <p className="text-sm md:text-base text-muted-foreground font-caption">
                  Comprehensive behavioral analysis and intervention planning
                </p>
              </div>
              <div className="flex gap-2 md:gap-3">
                <Button 
                  variant="outline" 
                  size="sm" 
                  iconName="ArrowLeft" 
                  iconPosition="left"
                  onClick={() => navigate('/teacher-dashboard')}
                >
                  Back to Dashboard
                </Button>
                <Button 
                  variant="default" 
                  size="sm" 
                  iconName="Download" 
                  iconPosition="left"
                  onClick={handleExportReport}
                >
                  Export Report
                </Button>
              </div>
            </div>

            <div className="space-y-6 md:space-y-8">
              <StudentHeader student={studentData} />

              <TrendVisualization trendData={trendData} />

              <BehavioralMetrics 
                metrics={behavioralMetrics} 
                classAverages={classAverages} 
              />

              <AllInsightsPanel insights={aiInsights} />

              <RecommendationCards recommendations={recommendations} />

              <ScoringExplanation scoringBreakdown={scoringBreakdown} />

              <TeacherNotes existingNotes={teacherNotes} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDetailView;