import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleAdaptiveSidebar from '../../components/ui/RoleAdaptiveSidebar';
import NavigationBreadcrumb from '../../components/ui/NavigationBreadcrumb';
import DataLoadingIndicator from '../../components/ui/DataLoadingIndicator';
import RoleToggleComponent from '../../components/ui/RoleToggleComponent';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import KPICard from './components/KPICard';
import FilterControls from './components/FilterControls';
import StudentTableRow from './components/StudentTableRow';
import MobileStudentCard from './components/MobileStudentCard';
import AnalyticsCharts from './components/AnalyticsCharts';
import ThresholdSettings from './components/ThresholdSettings';

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [selectedRisk, setSelectedRisk] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [thresholds, setThresholds] = useState({
    atRisk: 40,
    warning: 70
  });

  const courses = [
    { id: 'math101', name: 'Mathematics 101' },
    { id: 'phys201', name: 'Physics 201' },
    { id: 'chem101', name: 'Chemistry 101' },
    { id: 'bio101', name: 'Biology 101' },
    { id: 'eng201', name: 'English Literature 201' }
  ];

  const studentsData = [
    {
      id: 'S001',
      name: 'Emma Thompson',
      email: 'emma.thompson@school.edu',
      learningPulse: 85,
      riskLevel: 'Stable',
      cluster: 'High Performers',
      courseId: 'math101'
    },
    {
      id: 'S002',
      name: 'Michael Chen',
      email: 'michael.chen@school.edu',
      learningPulse: 62,
      riskLevel: 'Warning',
      cluster: 'Steady Learners',
      courseId: 'phys201'
    },
    {
      id: 'S003',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@school.edu',
      learningPulse: 35,
      riskLevel: 'At-Risk',
      cluster: 'Critical Attention',
      courseId: 'chem101'
    },
    {
      id: 'S004',
      name: 'David Martinez',
      email: 'david.martinez@school.edu',
      learningPulse: 78,
      riskLevel: 'Stable',
      cluster: 'High Performers',
      courseId: 'bio101'
    },
    {
      id: 'S005',
      name: 'Lisa Anderson',
      email: 'lisa.anderson@school.edu',
      learningPulse: 55,
      riskLevel: 'Warning',
      cluster: 'Needs Support',
      courseId: 'eng201'
    },
    {
      id: 'S006',
      name: 'James Wilson',
      email: 'james.wilson@school.edu',
      learningPulse: 92,
      riskLevel: 'Stable',
      cluster: 'High Performers',
      courseId: 'math101'
    },
    {
      id: 'S007',
      name: 'Maria Garcia',
      email: 'maria.garcia@school.edu',
      learningPulse: 28,
      riskLevel: 'At-Risk',
      cluster: 'Critical Attention',
      courseId: 'phys201'
    },
    {
      id: 'S008',
      name: 'Robert Taylor',
      email: 'robert.taylor@school.edu',
      learningPulse: 71,
      riskLevel: 'Stable',
      cluster: 'Steady Learners',
      courseId: 'chem101'
    },
    {
      id: 'S009',
      name: 'Jennifer Lee',
      email: 'jennifer.lee@school.edu',
      learningPulse: 48,
      riskLevel: 'Warning',
      cluster: 'Needs Support',
      courseId: 'bio101'
    },
    {
      id: 'S010',
      name: 'Christopher Brown',
      email: 'christopher.brown@school.edu',
      learningPulse: 88,
      riskLevel: 'Stable',
      cluster: 'High Performers',
      courseId: 'eng201'
    }
  ];

  const calculateRiskLevel = (pulse) => {
    if (pulse < thresholds?.atRisk) return 'At-Risk';
    if (pulse < thresholds?.warning) return 'Warning';
    return 'Stable';
  };

  const studentsWithUpdatedRisk = useMemo(() => {
    return studentsData?.map(student => ({
      ...student,
      riskLevel: calculateRiskLevel(student?.learningPulse)
    }));
  }, [thresholds]);

  const filteredStudents = useMemo(() => {
    return studentsWithUpdatedRisk?.filter(student => {
      const matchesSearch = student?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                          student?.email?.toLowerCase()?.includes(searchQuery?.toLowerCase());
      const matchesCourse = selectedCourse === 'all' || student?.courseId === selectedCourse;
      const matchesRisk = selectedRisk === 'all' || student?.riskLevel === selectedRisk;
      return matchesSearch && matchesCourse && matchesRisk;
    });
  }, [studentsWithUpdatedRisk, searchQuery, selectedCourse, selectedRisk]);

  const sortedStudents = useMemo(() => {
    const sorted = [...filteredStudents];
    sorted?.sort((a, b) => {
      if (sortConfig?.key === 'name') {
        return sortConfig?.direction === 'asc' 
          ? a?.name?.localeCompare(b?.name)
          : b?.name?.localeCompare(a?.name);
      }
      if (sortConfig?.key === 'learningPulse') {
        return sortConfig?.direction === 'asc'
          ? a?.learningPulse - b?.learningPulse
          : b?.learningPulse - a?.learningPulse;
      }
      return 0;
    });
    return sorted;
  }, [filteredStudents, sortConfig]);

  const kpiData = useMemo(() => {
    const total = filteredStudents?.length;
    const avgPulse = total > 0 ? Math.round(
      filteredStudents?.reduce((sum, s) => sum + s?.learningPulse, 0) / total
    ) : 0;
    const warningCount = filteredStudents?.filter(s => s?.riskLevel === 'Warning')?.length;
    const atRiskCount = filteredStudents?.filter(s => s?.riskLevel === 'At-Risk')?.length;

    return {
      total,
      avgPulse,
      warningCount,
      atRiskCount
    };
  }, [filteredStudents]);

  const performanceData = useMemo(() => {
    const ranges = [
      { range: '0-20', count: 0 },
      { range: '21-40', count: 0 },
      { range: '41-60', count: 0 },
      { range: '61-80', count: 0 },
      { range: '81-100', count: 0 }
    ];

    filteredStudents?.forEach(student => {
      const pulse = student?.learningPulse;
      if (pulse <= 20) ranges[0].count++;
      else if (pulse <= 40) ranges[1].count++;
      else if (pulse <= 60) ranges[2].count++;
      else if (pulse <= 80) ranges[3].count++;
      else ranges[4].count++;
    });

    return ranges;
  }, [filteredStudents]);

  const riskDistribution = useMemo(() => {
    const stable = filteredStudents?.filter(s => s?.riskLevel === 'Stable')?.length;
    const warning = filteredStudents?.filter(s => s?.riskLevel === 'Warning')?.length;
    const atRisk = filteredStudents?.filter(s => s?.riskLevel === 'At-Risk')?.length;

    return [
      { name: 'Stable', value: stable },
      { name: 'Warning', value: warning },
      { name: 'At-Risk', value: atRisk }
    ];
  }, [filteredStudents]);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCourse('all');
    setSelectedRisk('all');
  };

  const handleThresholdSave = (newThresholds) => {
    setIsLoading(true);
    setTimeout(() => {
      setThresholds(newThresholds);
      setIsLoading(false);
    }, 1000);
  };

  const handleRoleChange = (newRole) => {
    if (newRole === 'student') {
      navigate('/student-dashboard');
    } else if (newRole === 'home') {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <RoleAdaptiveSidebar
        role="teacher"
        isCollapsed={isSidebarCollapsed}
        onCollapseChange={(collapsed) => setIsSidebarCollapsed(collapsed)}
      />
      <div className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        <div className="p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex-1 min-w-0">
                <NavigationBreadcrumb items={[{ label: 'Dashboard', href: '/teacher-dashboard' }, { label: 'Students', href: '#' }]} />
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-semibold text-foreground mb-2">
                  Teacher Dashboard
                </h1>
                <p className="text-sm md:text-base text-muted-foreground">
                  Comprehensive student monitoring and early intervention analytics
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  icon={{ name: 'Download' }}
                  onClick={() => window.print()}
                >
                  Export Report
                </Button>
                <RoleToggleComponent currentRole="teacher" onRoleChange={handleRoleChange} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <KPICard
                title="Total Students"
                value={kpiData?.total}
                subtitle="Active learners"
                icon="Users"
                variant="default"
                trend={undefined}
                trendValue={undefined}
              />
              <KPICard
                title="Average Learning Pulse"
                value={kpiData?.avgPulse}
                subtitle="Overall performance"
                icon="Activity"
                trend="up"
                trendValue="+5%"
                variant="success"
              />
              <KPICard
                title="Warning Students"
                value={kpiData?.warningCount}
                subtitle="Needs attention"
                icon="AlertTriangle"
                variant="warning"
                trend={undefined}
                trendValue={undefined}
              />
              <KPICard
                title="At-Risk Students"
                value={kpiData?.atRiskCount}
                subtitle="Critical intervention"
                icon="AlertCircle"
                trend="down"
                trendValue="-2"
                variant="danger"
              />
            </div>

            <FilterControls
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCourse={selectedCourse}
              onCourseChange={setSelectedCourse}
              selectedRisk={selectedRisk}
              onRiskChange={setSelectedRisk}
              onResetFilters={handleResetFilters}
              courses={courses}
            />

            <div className="hidden lg:block bg-card border border-primary/20 rounded-xl overflow-hidden aurora-glow-sm">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full">
                  <thead className="bg-muted/30 border-b border-primary/10">
                    <tr>
                      <th className="px-4 py-4 text-left">
                        <button
                          onClick={() => handleSort('name')}
                          className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
                        >
                          <span>Student</span>
                          <Icon 
                            name={sortConfig?.key === 'name' && sortConfig?.direction === 'desc' ? 'ChevronDown' : 'ChevronUp'} 
                            size={16} 
                          />
                        </button>
                      </th>
                      <th className="px-4 py-4 text-left">
                        <button
                          onClick={() => handleSort('learningPulse')}
                          className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
                        >
                          <span>Learning Pulse</span>
                          <Icon 
                            name={sortConfig?.key === 'learningPulse' && sortConfig?.direction === 'desc' ? 'ChevronDown' : 'ChevronUp'} 
                            size={16} 
                          />
                        </button>
                      </th>
                      <th className="px-4 py-4 text-left">
                        <span className="text-sm font-medium text-muted-foreground">Risk Level</span>
                      </th>
                      <th className="px-4 py-4 text-left">
                        <span className="text-sm font-medium text-muted-foreground">Learning Cluster</span>
                      </th>
                      <th className="px-4 py-4 text-left">
                        <span className="text-sm font-medium text-muted-foreground">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedStudents?.length > 0 ? (
                      sortedStudents?.map(student => (
                        <StudentTableRow key={student?.id} student={student} />
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="px-4 py-12 text-center">
                          <div className="flex flex-col items-center space-y-3">
                            <Icon name="Search" size={48} color="var(--color-muted-foreground)" />
                            <p className="text-sm text-muted-foreground">No students found matching your filters</p>
                            <Button variant="outline" onClick={handleResetFilters}>
                              Clear Filters
                            </Button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:hidden space-y-4">
              {sortedStudents?.length > 0 ? (
                sortedStudents?.map(student => (
                  <MobileStudentCard key={student?.id} student={student} />
                ))
              ) : (
                <div className="bg-card border border-primary/20 rounded-xl p-8 text-center">
                  <Icon name="Search" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground mb-4">No students found matching your filters</p>
                  <Button variant="outline" onClick={handleResetFilters}>
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>

            <AnalyticsCharts
              performanceData={performanceData}
              riskDistribution={riskDistribution}
            />

            <ThresholdSettings
              thresholds={thresholds}
              onThresholdChange={setThresholds}
              onSave={handleThresholdSave}
            />
          </div>
        </div>
      </div>
      <DataLoadingIndicator
        isLoading={isLoading}
        message="Updating risk classifications..."
        variant="overlay"
      />
    </div>
  );
};

export default TeacherDashboard;