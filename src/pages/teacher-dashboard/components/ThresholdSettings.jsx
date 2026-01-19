import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ThresholdSettings = ({ thresholds, onThresholdChange, onSave }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [localThresholds, setLocalThresholds] = useState(thresholds);

  const handleLocalChange = (key, value) => {
    setLocalThresholds(prev => ({
      ...prev,
      [key]: parseInt(value) || 0
    }));
  };

  const handleSave = () => {
    onSave(localThresholds);
    setIsExpanded(false);
  };

  const handleReset = () => {
    setLocalThresholds(thresholds);
  };

  return (
    <div className="bg-card border border-primary/20 rounded-xl overflow-hidden aurora-glow-sm">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 md:p-6 hover:bg-muted/20 transition-smooth"
        aria-expanded={isExpanded}
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
            <Icon name="Settings" size={20} color="var(--color-accent)" />
          </div>
          <div className="text-left">
            <h3 className="text-lg font-heading font-semibold text-foreground">Risk Threshold Settings</h3>
            <p className="text-xs font-caption text-muted-foreground">Adjust classification boundaries</p>
          </div>
        </div>
        <Icon 
          name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
          size={20} 
          color="var(--color-muted-foreground)" 
        />
      </button>
      {isExpanded && (
        <div className="p-4 md:p-6 border-t border-primary/10 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="number"
              label="At-Risk Threshold"
              description="Learning Pulse below this value"
              value={localThresholds?.atRisk}
              onChange={(e) => handleLocalChange('atRisk', e?.target?.value)}
              min="0"
              max="100"
            />
            <Input
              type="number"
              label="Warning Threshold"
              description="Learning Pulse below this value"
              value={localThresholds?.warning}
              onChange={(e) => handleLocalChange('warning', e?.target?.value)}
              min="0"
              max="100"
            />
          </div>

          <div className="bg-muted/20 rounded-lg p-4 border border-primary/10">
            <div className="flex items-start space-x-3">
              <Icon name="Info" size={16} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-caption text-muted-foreground">
                  Current Classification: At-Risk (&lt; {localThresholds?.atRisk}), Warning ({localThresholds?.atRisk}-{localThresholds?.warning}), Stable (&gt; {localThresholds?.warning})
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Button
              variant="default"
              iconName="Save"
              iconPosition="left"
              onClick={handleSave}
            >
              Save Changes
            </Button>
            <Button
              variant="outline"
              iconName="RotateCcw"
              iconPosition="left"
              onClick={handleReset}
            >
              Reset
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThresholdSettings;