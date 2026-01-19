import React from 'react';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const CourseSelector = ({ courses, selectedCourse, onCourseChange, isLoading }) => {
  const courseOptions = courses?.map(course => ({
    value: course?.id,
    label: course?.name,
    description: `${course?.enrolledStudents} students enrolled`
  }));

  const selectedCourseData = courses?.find(c => c?.id === selectedCourse);

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 lg:p-8 aurora-glow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 md:gap-6">
        <div className="flex-1 min-w-0">
          <Select
            label="Select Course"
            placeholder="Choose a course to analyze"
            options={courseOptions}
            value={selectedCourse}
            onChange={(e) => onCourseChange(e.target.value)}
            searchable
            loading={isLoading}
            className="max-w-md"
          />
        </div>

        {selectedCourseData && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
            <div className="bg-primary/10 rounded-lg p-3 md:p-4">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name="Users" size={16} color="var(--color-primary)" />
                <p className="text-xs font-caption text-muted-foreground">Enrolled</p>
              </div>
              <p className="text-xl md:text-2xl font-heading font-semibold text-foreground data-text">
                {selectedCourseData?.enrolledStudents}
              </p>
            </div>

            <div className="bg-success/10 rounded-lg p-3 md:p-4">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name="TrendingUp" size={16} color="var(--color-success)" />
                <p className="text-xs font-caption text-muted-foreground">Avg Pulse</p>
              </div>
              <p className="text-xl md:text-2xl font-heading font-semibold text-foreground data-text">
                {selectedCourseData?.averagePulse}
              </p>
            </div>

            <div className="bg-warning/10 rounded-lg p-3 md:p-4">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name="AlertTriangle" size={16} color="var(--color-warning)" />
                <p className="text-xs font-caption text-muted-foreground">Warning</p>
              </div>
              <p className="text-xl md:text-2xl font-heading font-semibold text-foreground data-text">
                {selectedCourseData?.warningStudents}
              </p>
            </div>

            <div className="bg-error/10 rounded-lg p-3 md:p-4">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name="AlertCircle" size={16} color="var(--color-error)" />
                <p className="text-xs font-caption text-muted-foreground">At-Risk</p>
              </div>
              <p className="text-xl md:text-2xl font-heading font-semibold text-foreground data-text">
                {selectedCourseData?.atRiskStudents}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseSelector;