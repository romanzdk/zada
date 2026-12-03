import { useState } from 'react';
import { ChevronDown, Clock, Target, AlertCircle, Move } from 'lucide-react';
import { Exercise } from '@/data/exercises';
import ExerciseAnimation from '@/components/ExerciseAnimation';

interface ExerciseItemProps {
  exercise: Exercise;
  index: number;
  showDetails: boolean;
}

const ExerciseItem = ({ exercise, index, showDetails }: ExerciseItemProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <div className="exercise-item">
      <div className="flex items-start gap-3">
        <div className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-sm font-semibold flex-shrink-0 mt-0.5">
          {index + 1}
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-foreground leading-tight">
            {exercise.name}
          </h4>
          
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
            {exercise.focus}
          </p>

          <ExerciseAnimation exerciseId={exercise.id} name={exercise.name} />
          
          <div className="flex items-center gap-2 mt-2">
            <Clock className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={2} />
            <span className="text-xs text-muted-foreground">{exercise.duration}</span>
          </div>
          
          {showDetails && (
            <div className="mt-4 space-y-3 detail-expand">
              <div className="flex items-start gap-2">
                <Target className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" strokeWidth={2} />
                <div>
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Výchozí pozice</span>
                  <p className="text-sm text-foreground mt-0.5">{exercise.startPosition}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-2">
                <Move className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" strokeWidth={2} />
                <div>
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Pohyb</span>
                  <p className="text-sm text-foreground mt-0.5">{exercise.movement}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" strokeWidth={2} />
                <div>
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Pozor</span>
                  <p className="text-sm text-foreground mt-0.5">{exercise.caution}</p>
                </div>
              </div>
              
              {exercise.detailedDescription && (
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="flex items-center gap-1.5 text-sm text-primary font-medium mt-2 hover:underline"
                >
                  <span>{isExpanded ? 'Skrýt podrobnosti' : 'Více podrobností'}</span>
                  <ChevronDown 
                    className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
                    strokeWidth={2}
                  />
                </button>
              )}
              
              {isExpanded && exercise.detailedDescription && (
                <div className="bg-muted/50 rounded-lg p-3 mt-2 detail-expand">
                  <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">
                    {exercise.detailedDescription}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExerciseItem;
