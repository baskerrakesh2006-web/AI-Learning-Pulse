import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RoleCard = ({ 
  role, 
  title, 
  description, 
  features, 
  icon, 
  route, 
  gradient 
}) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  const handleRoleSelect = () => {
    navigate(route);
  };

  return (
    <div
      className={`relative bg-card border border-primary/20 rounded-2xl p-6 md:p-8 lg:p-10 transition-smooth ${
        isHovered ? 'aurora-glow-lg scale-105' : 'aurora-glow-sm'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`absolute inset-0 rounded-2xl opacity-10 ${gradient}`} />
      <div className="relative z-10">
        <div className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 mx-auto mb-4 md:mb-6 lg:mb-8 rounded-2xl bg-primary/20 aurora-glow-md">
          <Icon 
            name={icon} 
            size={isHovered ? 48 : 40} 
            color="var(--color-primary)" 
            className="transition-smooth"
          />
        </div>

        <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-semibold text-center text-foreground mb-3 md:mb-4">
          {title}
        </h2>

        <p className="text-sm md:text-base lg:text-lg text-center text-muted-foreground mb-6 md:mb-8 lg:mb-10 line-clamp-3">
          {description}
        </p>

        <div className="space-y-3 md:space-y-4 mb-6 md:mb-8 lg:mb-10">
          {features?.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                <Icon name="Check" size={14} color="var(--color-primary)" />
              </div>
              <p className="text-sm md:text-base text-foreground flex-1">
                {feature}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <Button
            variant="default"
            size="lg"
            onClick={handleRoleSelect}
            iconName="ArrowRight"
            iconPosition="right"
            className="aurora-glow-md hover:aurora-glow-lg"
          >
            Continue as {title}
          </Button>
        </div>

        <div className="mt-4 md:mt-6 p-3 md:p-4 bg-muted/20 rounded-lg border border-primary/10">
          <div className="flex items-start space-x-2">
            <Icon 
              name="Info" 
              size={16} 
              color="var(--color-primary)" 
              className="flex-shrink-0 mt-0.5" 
            />
            <p className="text-xs md:text-sm font-caption text-muted-foreground">
              You can switch roles anytime from the dashboard settings
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleCard;