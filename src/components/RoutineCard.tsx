import { Armchair, Zap, Activity, ChevronRight } from 'lucide-react';
import { Routine } from '@/data/exercises';

interface RoutineCardProps {
  routine: Routine;
  onClick: () => void;
}

const iconMap = {
  office: Armchair,
  '5min': Zap,
  '15min': Activity,
};

const RoutineCard = ({ routine, onClick }: RoutineCardProps) => {
  const Icon = iconMap[routine.icon];
  
  const cardClasses = {
    office: 'routine-card routine-card-office',
    '5min': 'routine-card routine-card-5min',
    '15min': 'routine-card routine-card-15min',
  };

  const iconContainerClasses = {
    office: 'icon-container icon-container-office',
    '5min': 'icon-container icon-container-5min',
    '15min': 'icon-container icon-container-15min',
  };

  const accentColors = {
    office: 'text-routine-office',
    '5min': 'text-routine-5min',
    '15min': 'text-routine-15min',
  };

  return (
    <button
      onClick={onClick}
      className={`${cardClasses[routine.icon]} w-full text-left cursor-pointer group`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4 flex-1">
          <div className={`${iconContainerClasses[routine.icon]} group-hover:scale-110`}>
            <Icon className="w-6 h-6" strokeWidth={1.75} />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-foreground leading-tight mb-1">
              {routine.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-3">
              {routine.description}
            </p>
            <span className={`inline-flex items-center text-xs font-medium ${accentColors[routine.icon]}`}>
              {routine.duration}
            </span>
          </div>
        </div>
        
        <ChevronRight 
          className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform mt-1 flex-shrink-0" 
          strokeWidth={2}
        />
      </div>
    </button>
  );
};

export default RoutineCard;
