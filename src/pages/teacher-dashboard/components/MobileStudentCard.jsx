import React from 'react';
import { useNavigate } from 'react-router-dom';

import Button from '../../../components/ui/Button';

const MobileStudentCard = ({ student }) => {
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

  return (
    <div className="bg-card border border-primary/20 rounded-xl p-4 aurora-glow-sm">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3 flex-1 min-w-0">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
            <span className="text-sm font-medium text-primary">
              {student?.name?.split(' ')?.map(n => n?.[0])?.join('')}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{student?.name}</p>
            <p className="text-xs font-caption text-muted-foreground truncate">{student?.email}</p>
          </div>
        </div>
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border flex-shrink-0 ${getRiskBadgeStyles(student?.riskLevel)}`}>
          {student?.riskLevel}
        </span>
      </div>
      <div className="space-y-3 mb-4">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-caption text-muted-foreground">Learning Pulse</span>
            <span className="text-sm font-medium data-text text-foreground">{student?.learningPulse}</span>
          </div>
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

        <div className="flex items-center justify-between">
          <span className="text-xs font-caption text-muted-foreground">Learning Cluster</span>
          <span className={`text-sm font-medium ${getClusterColor(student?.cluster)}`}>
            {student?.cluster}
          </span>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          iconName="Eye"
          iconPosition="left"
          onClick={() => navigate('/student-detail-view', { state: { studentId: student?.id } })}
          fullWidth
        >
          View Details
        </Button>
        <Button
          variant="ghost"
          size="icon"
          iconName="Brain"
          onClick={() => navigate('/ai-insights-panel', { state: { studentId: student?.id } })}
          className="w-10 h-10 flex-shrink-0"
        />
      </div>
    </div>
  );
};

export default MobileStudentCard;