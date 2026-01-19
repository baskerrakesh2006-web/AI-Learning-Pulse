import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const FilterPanel = ({ filters, onFilterChange, onReset, onExport }) => {
  const courseOptions = [
    { value: 'all', label: 'All Courses' },
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'science', label: 'Science' },
    { value: 'english', label: 'English' },
    { value: 'history', label: 'History' },
    { value: 'computer-science', label: 'Computer Science' }
  ];

  const timePeriodOptions = [
    { value: 'last-7-days', label: 'Last 7 Days' },
    { value: 'last-30-days', label: 'Last 30 Days' },
    { value: 'last-90-days', label: 'Last 90 Days' },
    { value: 'semester', label: 'Current Semester' },
    { value: 'year', label: 'Academic Year' }
  ];

  const riskLevelOptions = [
    { value: 'all', label: 'All Risk Levels' },
    { value: 'stable', label: 'Stable' },
    { value: 'warning', label: 'Warning' },
    { value: 'at-risk', label: 'At-Risk' }
  ];

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 aurora-glow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
            <Icon name="Filter" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-foreground">Filter Insights</h3>
            <p className="text-xs md:text-sm font-caption text-muted-foreground">Customize analysis scope</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="RotateCcw"
          onClick={onReset}
        >
          Reset
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <Select
          label="Course"
          options={courseOptions}
          value={filters?.course}
          onChange={(e) => onFilterChange('course', e.target.value)}
        />

        <Select
          label="Time Period"
          options={timePeriodOptions}
          value={filters?.timePeriod}
          onChange={(e) => onFilterChange('timePeriod', e.target.value)}
        />

        <Select
          label="Risk Level"
          options={riskLevelOptions}
          value={filters?.riskLevel}
          onChange={(e) => onFilterChange('riskLevel', e.target.value)}
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="default"
          iconName="RefreshCw"
          iconPosition="left"
          onClick={() => onFilterChange('refresh', true)}
          className="flex-1"
        >
          Apply Filters
        </Button>
        <Button
          variant="outline"
          iconName="Download"
          iconPosition="left"
          onClick={onExport}
          className="flex-1"
        >
          Export Insights
        </Button>
      </div>
      <div className="mt-4 pt-4 border-t border-primary/10">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={14} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
          <p className="text-xs font-caption text-muted-foreground">
            Filters apply to all insight cards and visualizations. Data updates in real-time based on selected criteria.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;