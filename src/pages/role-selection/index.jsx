import React from 'react';
import ApplicationHeader from './components/ApplicationHeader';
import RoleCard from './components/RoleCard';
import FeatureHighlight from './components/FeatureHighlight';

const RoleSelection = () => {
  const roles = [
    {
      role: 'student',
      title: 'Student',
      description: 'Access your personalized Learning Pulse Score, track your progress, and receive AI-powered recommendations to improve your academic performance',
      features: [
        'Real-time Learning Pulse Score (0-100) with instant updates',
        'Interactive behavioral metrics adjustment sliders',
        'Personalized AI-generated study recommendations',
        'Risk status monitoring (Stable/Warning/At-Risk)',
        'Detailed performance analytics and insights'
      ],
      icon: 'GraduationCap',
      route: '/student-dashboard',
      gradient: 'bg-gradient-to-br from-cyan-500/20 to-indigo-500/20'
    },
    {
      role: 'teacher',
      title: 'Teacher',
      description: 'Monitor all students comprehensively, identify at-risk learners early, and access powerful analytics tools to support effective intervention strategies',
      features: [
        'Comprehensive student overview with KPI dashboard',
        'Sortable and filterable student data tables',
        'Course-based student performance filtering',
        'Individual student behavioral analysis views',
        'AI-powered pattern recognition and insights panel'
      ],
      icon: 'Users',
      route: '/teacher-dashboard',
      gradient: 'bg-gradient-to-br from-indigo-500/20 to-purple-500/20'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12 lg:py-16">
        <ApplicationHeader />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 max-w-7xl mx-auto">
          {roles?.map((role) => (
            <RoleCard
              key={role?.role}
              role={role?.role}
              title={role?.title}
              description={role?.description}
              features={role?.features}
              icon={role?.icon}
              route={role?.route}
              gradient={role?.gradient}
            />
          ))}
        </div>

        <FeatureHighlight />

        <div className="mt-12 md:mt-16 lg:mt-20 text-center">
          <div className="inline-flex items-center space-x-2 px-4 md:px-6 py-3 md:py-4 bg-muted/20 rounded-lg border border-primary/10">
            <p className="text-xs md:text-sm font-caption text-muted-foreground">
              &copy; {new Date()?.getFullYear()} LearningPulseAI. All rights reserved. | Privacy-first educational analytics
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;