import React from 'react';
import Icon from '../../../components/AppIcon';

const StudentHeader = ({ student }) => {
  const getRiskColor = (status) => {
    switch (status) {
      case 'Stable':
        return 'text-success';
      case 'Warning':
        return 'text-warning';
      case 'At-Risk':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getRiskBgColor = (status) => {
    switch (status) {
      case 'Stable':
        return 'bg-success/20 border-success/30';
      case 'Warning':
        return 'bg-warning/20 border-warning/30';
      case 'At-Risk':
        return 'bg-error/20 border-error/30';
      default:
        return 'bg-muted/20 border-muted/30';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-primary/20 p-4 md:p-6 lg:p-8 aurora-glow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 md:gap-6">
        <div className="flex items-start gap-4 md:gap-6">
          <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
            <Icon name="User" size={32} color="var(--color-primary)" className="md:w-10 md:h-10 lg:w-12 lg:h-12" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-semibold text-foreground mb-2">
              {student?.name}
            </h1>
            <div className="flex flex-wrap items-center gap-3 md:gap-4 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <Icon name="Mail" size={16} color="var(--color-muted-foreground)" />
                <span className="text-muted-foreground font-caption">{student?.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="BookOpen" size={16} color="var(--color-muted-foreground)" />
                <span className="text-muted-foreground font-caption">{student?.course}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Hash" size={16} color="var(--color-muted-foreground)" />
                <span className="text-muted-foreground font-caption">ID: {student?.id}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 md:gap-4">
          <div className="bg-primary/10 rounded-lg p-4 md:p-6 border border-primary/20 text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary mb-1 md:mb-2">
              {student?.learningPulse}
            </div>
            <div className="text-xs md:text-sm font-caption text-muted-foreground">Learning Pulse Score</div>
          </div>
          <div className={`rounded-lg p-4 md:p-6 border text-center ${getRiskBgColor(student?.riskStatus)}`}>
            <div className={`text-lg md:text-xl lg:text-2xl font-heading font-semibold mb-1 ${getRiskColor(student?.riskStatus)}`}>
              {student?.riskStatus}
            </div>
            <div className="text-xs md:text-sm font-caption text-muted-foreground">Risk Status</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentHeader;