import React from 'react';
import { useNavigate } from 'react-router-dom';

import Button from '../../../components/ui/Button';

const StudentTableRow = ({ student }) => {
  const navigate = useNavigate();

  const getRiskBadgeStyles = (risk) => {
    const styles = {
      Stable: 'bg-success/20 text-success border-success/30',
      Warning: 'bg-warning/20 text-warning border-warning/30',
      'At-Risk': 'bg-error/20 text-error border-error/30'
    };
    return styles?.[risk] || styles?.Stable;
  };

  const getClusterColor = (cluster) => {
    const colors = {
      'High Performers': 'text-success',
      'Steady Learners': 'text-primary',
      'Needs Support': 'text-warning',
      'Critical Attention': 'text-error'
    };
    return colors?.[cluster] || 'text-muted-foreground';
  };

  const handleViewDetails = () => {
    navigate('/student-detail-view', { state: { studentId: student?.id } });
  };

  const handleViewInsights = () => {
    navigate('/ai-insights-panel', { state: { studentId: student?.id } });
  };

  return (
    <tr className="border-b border-primary/10 hover:bg-muted/20 transition-smooth">
      <td className="px-4 py-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
            <span className="text-sm font-medium text-primary">
              {student?.name?.split(' ')?.map(n => n?.[0])?.join('')}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{student?.name}</p>
            <p className="text-xs font-caption text-muted-foreground truncate">{student?.email}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-4">
        <div className="flex items-center space-x-2">
          <div className="flex-1 min-w-0">
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full transition-smooth ${
                  student?.learningPulse >= 70 ? 'bg-success' : 
                  student?.learningPulse >= 40 ? 'bg-warning' : 'bg-error'
                }`}
                style={{ width: `${student?.learningPulse}%` }}
              />
            </div>
          </div>
          <span className="text-sm font-medium data-text text-foreground whitespace-nowrap">
            {student?.learningPulse}
          </span>
        </div>
      </td>
      <td className="px-4 py-4">
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getRiskBadgeStyles(student?.riskLevel)}`}>
          {student?.riskLevel}
        </span>
      </td>
      <td className="px-4 py-4">
        <span className={`text-sm font-medium ${getClusterColor(student?.cluster)}`}>
          {student?.cluster}
        </span>
      </td>
      <td className="px-4 py-4">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Eye"
            iconPosition="left"
            onClick={handleViewDetails}
          >
            Details
          </Button>
          <Button
            variant="ghost"
            size="icon"
            iconName="Brain"
            onClick={handleViewInsights}
            className="w-8 h-8"
          />
        </div>
      </td>
    </tr>
  );
};

export default StudentTableRow;