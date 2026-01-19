import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const FilterControls = ({ 
  searchQuery, 
  onSearchChange, 
  selectedCourse, 
  onCourseChange, 
  selectedRisk, 
  onRiskChange,
  onResetFilters,
  courses 
}) => {
  const riskOptions = [
    { value: 'all', label: 'All Risk Levels' },
    { value: 'Stable', label: 'Stable' },
    { value: 'Warning', label: 'Warning' },
    { value: 'At-Risk', label: 'At-Risk' }
  ];

  const courseOptions = [
    { value: 'all', label: 'All Courses' },
    ...courses?.map(course => ({ value: course?.id, label: course?.name }))
  ];

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-4 md:p-6 mb-6 aurora-glow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          type="search"
          placeholder="Search students..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e?.target?.value)}
          className="w-full"
        />
        
        <Select
          placeholder="Filter by course"
          options={courseOptions}
          value={selectedCourse}
          onChange={(e) => onCourseChange(e.target.value)}
        />
        
        <Select
          placeholder="Filter by risk level"
          options={riskOptions}
          value={selectedRisk}
          onChange={(e) => onRiskChange(e.target.value)}
        />
        
        <Button
          variant="outline"
          iconName="RotateCcw"
          iconPosition="left"
          onClick={onResetFilters}
          fullWidth
        >
          Reset Filters
        </Button>
      </div>
    </div>
  );
};

export default FilterControls;