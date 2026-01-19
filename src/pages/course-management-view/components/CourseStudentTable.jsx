import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { useNavigate } from 'react-router-dom';

const CourseStudentTable = ({ students, onBulkAction }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: 'learningPulse', direction: 'desc' });
  const [selectedStudents, setSelectedStudents] = useState([]);

  const riskFilterOptions = [
    { value: 'all', label: 'All Students' },
    { value: 'stable', label: 'Stable' },
    { value: 'warning', label: 'Warning' },
    { value: 'at-risk', label: 'At-Risk' }
  ];

  const getRiskColor = (status) => {
    const colors = {
      'Stable': 'text-success',
      'Warning': 'text-warning',
      'At-Risk': 'text-error'
    };
    return colors?.[status] || 'text-muted-foreground';
  };

  const getRiskBgColor = (status) => {
    const colors = {
      'Stable': 'bg-success/10',
      'Warning': 'bg-warning/10',
      'At-Risk': 'bg-error/10'
    };
    return colors?.[status] || 'bg-muted/10';
  };

  const filteredAndSortedStudents = students?.filter(student => {
      const matchesSearch = student?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      const matchesRisk = riskFilter === 'all' || student?.riskStatus?.toLowerCase() === riskFilter;
      return matchesSearch && matchesRisk;
    })?.sort((a, b) => {
      const aValue = a?.[sortConfig?.key];
      const bValue = b?.[sortConfig?.key];
      const direction = sortConfig?.direction === 'asc' ? 1 : -1;
      return aValue > bValue ? direction : -direction;
    });

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSelectAll = (e) => {
    if (e?.target?.checked) {
      setSelectedStudents(filteredAndSortedStudents?.map(s => s?.id));
    } else {
      setSelectedStudents([]);
    }
  };

  const handleSelectStudent = (studentId) => {
    setSelectedStudents(prev =>
      prev?.includes(studentId)
        ? prev?.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  return (
    <div className="bg-card border border-primary/20 rounded-xl overflow-hidden">
      <div className="p-4 md:p-6 border-b border-primary/20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex-1 max-w-md">
            <Input
              type="search"
              placeholder="Search students by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
            />
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Select
              placeholder="Filter by risk"
              options={riskFilterOptions}
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="w-full sm:w-48"
            />

            {selectedStudents?.length > 0 && (
              <Button
                variant="outline"
                iconName="Mail"
                iconPosition="left"
                onClick={() => onBulkAction('message', selectedStudents)}
              >
                Message ({selectedStudents?.length})
              </Button>
            )}
          </div>
        </div>
      </div>
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full">
          <thead className="bg-muted/20">
            <tr>
              <th className="px-4 md:px-6 py-3 md:py-4 text-left">
                <input
                  type="checkbox"
                  checked={selectedStudents?.length === filteredAndSortedStudents?.length && filteredAndSortedStudents?.length > 0}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded border-primary/20 text-primary focus:ring-primary"
                  aria-label="Select all students"
                />
              </th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-left">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Student Name</span>
                  <Icon
                    name={sortConfig?.key === 'name' ? (sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'}
                    size={16}
                    color="currentColor"
                  />
                </button>
              </th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-left">
                <button
                  onClick={() => handleSort('learningPulse')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Learning Pulse</span>
                  <Icon
                    name={sortConfig?.key === 'learningPulse' ? (sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'}
                    size={16}
                    color="currentColor"
                  />
                </button>
              </th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-left">
                <button
                  onClick={() => handleSort('assignmentCompletion')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Completion</span>
                  <Icon
                    name={sortConfig?.key === 'assignmentCompletion' ? (sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'}
                    size={16}
                    color="currentColor"
                  />
                </button>
              </th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-left">
                <span className="text-sm font-medium text-foreground">Participation</span>
              </th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-left">
                <span className="text-sm font-medium text-foreground">Risk Status</span>
              </th>
              <th className="px-4 md:px-6 py-3 md:py-4 text-left">
                <span className="text-sm font-medium text-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-primary/10">
            {filteredAndSortedStudents?.map((student) => (
              <tr key={student?.id} className="hover:bg-muted/10 transition-smooth">
                <td className="px-4 md:px-6 py-3 md:py-4">
                  <input
                    type="checkbox"
                    checked={selectedStudents?.includes(student?.id)}
                    onChange={() => handleSelectStudent(student?.id)}
                    className="w-4 h-4 rounded border-primary/20 text-primary focus:ring-primary"
                    aria-label={`Select ${student?.name}`}
                  />
                </td>
                <td className="px-4 md:px-6 py-3 md:py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-medium text-primary">
                        {student?.name?.split(' ')?.map(n => n?.[0])?.join('')}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{student?.name}</p>
                      <p className="text-xs font-caption text-muted-foreground">{student?.learningCluster}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 md:px-6 py-3 md:py-4">
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 max-w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary aurora-glow-sm transition-smooth"
                        style={{ width: `${student?.learningPulse}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-foreground data-text whitespace-nowrap">
                      {student?.learningPulse}
                    </span>
                  </div>
                </td>
                <td className="px-4 md:px-6 py-3 md:py-4">
                  <span className="text-sm text-foreground data-text whitespace-nowrap">
                    {student?.assignmentCompletion}%
                  </span>
                </td>
                <td className="px-4 md:px-6 py-3 md:py-4">
                  <span className="text-sm text-foreground data-text whitespace-nowrap">
                    {student?.participationLevel}%
                  </span>
                </td>
                <td className="px-4 md:px-6 py-3 md:py-4">
                  <span className={`inline-flex items-center px-2 md:px-3 py-1 rounded-full text-xs font-medium ${getRiskBgColor(student?.riskStatus)} ${getRiskColor(student?.riskStatus)}`}>
                    {student?.riskStatus}
                  </span>
                </td>
                <td className="px-4 md:px-6 py-3 md:py-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Eye"
                    onClick={() => navigate('/student-detail-view', { state: { studentId: student?.id } })}
                  >
                    View
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredAndSortedStudents?.length === 0 && (
        <div className="p-8 md:p-12 text-center">
          <Icon name="Search" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">No students found matching your filters</p>
        </div>
      )}
    </div>
  );
};

export default CourseStudentTable;