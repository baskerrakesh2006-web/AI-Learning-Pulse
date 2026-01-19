import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleAdaptiveSidebar from '../../components/ui/RoleAdaptiveSidebar';
import NavigationBreadcrumb from '../../components/ui/NavigationBreadcrumb';
import DataLoadingIndicator from '../../components/ui/DataLoadingIndicator';
import RoleToggleComponent from '../../components/ui/RoleToggleComponent';
import LearningPulseCard from './components/LearningPulseCard';
import BehavioralMetricsPanel from './components/BehavioralMetricsPanel';
import AIRecommendationPanel from './components/AIRecommendationPanel';
import LearningClusterVisualization from './components/LearningClusterVisualization';
import PerformanceTrendChart from './components/PerformanceTrendChart';
import QuickActionPanel from './components/QuickActionPanel';
import Icon from '../../components/AppIcon';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [metrics, setMetrics] = useState({
    timePerQuestion: 120,
    reWatchCount: 5,
    typingSpeed: 45,
    inactivityDays: 2,
    studyHours: 15,
    quizScore: 75
  });

  const defaultMetrics = {
    timePerQuestion: 120,
    reWatchCount: 5,
    typingSpeed: 45,
    inactivityDays: 2,
    studyHours: 15,
    quizScore: 75
  };

  const calculatePulseScore = (currentMetrics) => {
    const weights = {
      timePerQuestion: 0.15,
      reWatchCount: 0.10,
      typingSpeed: 0.15,
      inactivityDays: 0.20,
      studyHours: 0.25,
      quizScore: 0.15
    };

    const normalizedScores = {
      timePerQuestion: Math.max(0, Math.min(100, ((180 - currentMetrics?.timePerQuestion) / 180) * 100)),
      reWatchCount: Math.max(0, Math.min(100, (1 - (currentMetrics?.reWatchCount / 10)) * 100)),
      typingSpeed: Math.max(0, Math.min(100, (currentMetrics?.typingSpeed / 80) * 100)),
      inactivityDays: Math.max(0, Math.min(100, ((30 - currentMetrics?.inactivityDays) / 30) * 100)),
      studyHours: Math.max(0, Math.min(100, (currentMetrics?.studyHours / 30) * 100)),
      quizScore: currentMetrics?.quizScore
    };

    const weightedScore = Object.keys(weights)?.reduce((sum, key) => {
      return sum + (normalizedScores?.[key] * weights?.[key]);
    }, 0);

    return Math.round(weightedScore);
  };

  const [pulseScore, setPulseScore] = useState(calculatePulseScore(metrics));

  const getRiskStatus = (score) => {
    if (score >= 70) return 'Stable';
    if (score >= 50) return 'Warning';
    return 'At-Risk';
  };

  const [riskStatus, setRiskStatus] = useState(getRiskStatus(pulseScore));

  const generateRecommendations = (currentMetrics, score) => {
    const recommendations = [];

    if (currentMetrics?.inactivityDays > 5) {
      recommendations?.push({
        title: 'Reduce Platform Inactivity',
        description: 'You have been inactive for several days. Regular engagement improves retention and learning outcomes. Try to log in daily, even for short sessions.',
        priority: 'High',
        expectedImpact: 12
      });
    }

    if (currentMetrics?.studyHours < 10) {
      recommendations?.push({
        title: 'Increase Weekly Study Time',
        description: 'Your current study hours are below the recommended threshold. Aim for at least 15-20 hours per week for optimal learning progress.',
        priority: 'High',
        expectedImpact: 15
      });
    }

    if (currentMetrics?.quizScore < 70) {
      recommendations?.push({
        title: 'Focus on Quiz Performance',
        description: 'Your quiz scores indicate knowledge gaps. Review course materials, practice more problems, and consider forming study groups.',
        priority: 'High',
        expectedImpact: 10
      });
    }

    if (currentMetrics?.timePerQuestion > 180) {
      recommendations?.push({
        title: 'Improve Time Management',
        description: 'You are spending excessive time per question. Practice timed exercises to build speed and confidence without sacrificing accuracy.',
        priority: 'Medium',
        expectedImpact: 8
      });
    }

    if (currentMetrics?.reWatchCount > 10) {
      recommendations?.push({
        title: 'Enhance Content Comprehension',
        description: 'High re-watch counts suggest difficulty understanding material on first viewing. Try taking notes during lectures and reviewing them before re-watching.',
        priority: 'Medium',
        expectedImpact: 7
      });
    }

    if (currentMetrics?.typingSpeed < 30) {
      recommendations?.push({
        title: 'Develop Typing Skills',
        description: 'Slow typing speed can hinder assignment completion. Practice typing exercises to improve speed and efficiency.',
        priority: 'Low',
        expectedImpact: 5
      });
    }

    if (recommendations?.length === 0) {
      recommendations?.push({
        title: 'Maintain Current Performance',
        description: 'Your learning behaviors are excellent! Continue your current study habits and consider mentoring peers who need support.',
        priority: 'Low',
        expectedImpact: 3
      });
    }

    return recommendations?.slice(0, 4);
  };

  const [recommendations, setRecommendations] = useState(generateRecommendations(metrics, pulseScore));

  const clusterData = {
    'High Performers': 145,
    'Steady Learners': 312,
    'Needs Support': 98,
    'At-Risk': 45
  };

  const getCurrentCluster = (score) => {
    if (score >= 80) return 'High Performers';
    if (score >= 60) return 'Steady Learners';
    if (score >= 40) return 'Needs Support';
    return 'At-Risk';
  };

  const [currentCluster, setCurrentCluster] = useState(getCurrentCluster(pulseScore));

  const trendData = [
    { date: '01/12', pulseScore: 68, quizScore: 72 },
    { date: '01/13', pulseScore: 71, quizScore: 75 },
    { date: '01/14', pulseScore: 69, quizScore: 70 },
    { date: '01/15', pulseScore: 73, quizScore: 78 },
    { date: '01/16', pulseScore: 75, quizScore: 80 },
    { date: '01/17', pulseScore: 72, quizScore: 76 },
    { date: '01/18', pulseScore: pulseScore, quizScore: metrics?.quizScore }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const newScore = calculatePulseScore(metrics);
    setPulseScore(newScore);
    setRiskStatus(getRiskStatus(newScore));
    setCurrentCluster(getCurrentCluster(newScore));
    setRecommendations(generateRecommendations(metrics, newScore));
  }, [metrics]);

  const handleMetricChange = (key, value) => {
    setMetrics(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleExportDashboard = () => {
    alert('Dashboard export functionality will capture current analytics and generate a PDF report for your records.');
  };

  const handleResetMetrics = () => {
    setMetrics(defaultMetrics);
    alert('All behavioral metrics have been reset to default values.');
  };

  const handleRoleChange = (newRole) => {
    if (newRole === 'teacher') {
      navigate('/teacher-dashboard');
    } else if (newRole === 'home') {
      navigate('/');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <DataLoadingIndicator
          isLoading={true}
          message="Loading your learning analytics..."
          variant="overlay"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      <RoleAdaptiveSidebar
        role="student"
        isCollapsed={isSidebarCollapsed}
        onCollapseChange={(collapsed) => setIsSidebarCollapsed(collapsed)}
      />
      <main className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        <div className="p-4 md:p-6 lg:p-8 max-w-full">
          <div className="mb-6 md:mb-8">
            <NavigationBreadcrumb items={[{ label: 'Dashboard', href: '/student-dashboard' }, { label: 'Learning Pulse', href: '#' }]} />
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-semibold text-foreground mb-2">
                  My Learning Pulse
                </h1>
                <p className="text-sm md:text-base font-caption text-muted-foreground">
                  Track your academic performance with AI-driven insights and personalized recommendations
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-lg">
                  <Icon name="Sparkles" size={18} color="var(--color-primary)" />
                  <span className="text-sm font-medium text-primary">AI-Powered Analytics</span>
                </div>
                <RoleToggleComponent currentRole="student" onRoleChange={handleRoleChange} />
              </div>
            </div>
          </div>

          <div className="space-y-6 md:space-y-8">
            <LearningPulseCard pulseScore={pulseScore} riskStatus={riskStatus} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              <BehavioralMetricsPanel metrics={metrics} onMetricChange={handleMetricChange} />
              <AIRecommendationPanel recommendations={recommendations} riskStatus={riskStatus} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              <LearningClusterVisualization clusterData={clusterData} currentCluster={currentCluster} />
              <PerformanceTrendChart trendData={trendData} />
            </div>

            <QuickActionPanel
              onExportDashboard={handleExportDashboard}
              onResetMetrics={handleResetMetrics}
            />
          </div>

          <footer className="mt-12 pt-8 border-t border-primary/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs md:text-sm font-caption text-muted-foreground text-center md:text-left">
                &copy; {new Date()?.getFullYear()} LearningPulseAI. All rights reserved. Empowering students through intelligent analytics.
              </p>
              <div className="flex items-center space-x-4">
                <button className="text-xs md:text-sm font-caption text-muted-foreground hover:text-primary transition-smooth">
                  Privacy Policy
                </button>
                <span className="text-muted-foreground">•</span>
                <button className="text-xs md:text-sm font-caption text-muted-foreground hover:text-primary transition-smooth">
                  Terms of Service
                </button>
                <span className="text-muted-foreground">•</span>
                <button className="text-xs md:text-sm font-caption text-muted-foreground hover:text-primary transition-smooth">
                  Help Center
                </button>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;