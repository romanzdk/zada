import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VariantTabs from '@/components/VariantTabs';
import DetailToggle from '@/components/DetailToggle';
import ExerciseItem from '@/components/ExerciseItem';
import { getRoutineBySlug } from '@/data/exercises';
import { Armchair, Zap, Activity, Clock } from 'lucide-react';

const iconMap = {
  office: Armchair,
  '5min': Zap,
  '15min': Activity,
};

const RoutineDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const routine = getRoutineBySlug(slug || '');
  
  const [activeVariant, setActiveVariant] = useState<'varianta1' | 'varianta2'>('varianta1');
  const [showDetails, setShowDetails] = useState(false);
  
  if (!routine) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header showBack onBack={() => navigate('/')} />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Sestava nenalezena</p>
        </div>
        <Footer />
      </div>
    );
  }
  
  const Icon = iconMap[routine.icon];
  const currentVariant = routine.variants.find(v => v.id === activeVariant);
  
  const accentColorClasses = {
    office: 'bg-routine-office/10 text-routine-office',
    '5min': 'bg-routine-5min/10 text-routine-5min',
    '15min': 'bg-routine-15min/10 text-routine-15min',
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header title={routine.title} showBack onBack={() => navigate('/')} />
      
      <main className="flex-1 page-transition">
        <div className="container max-w-lg mx-auto px-4 py-6">
          {/* Routine header */}
          <div className="flex items-center gap-4 mb-6">
            <div className={`icon-container ${accentColorClasses[routine.icon]}`}>
              <Icon className="w-6 h-6" strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">{routine.description}</p>
              <div className="flex items-center gap-2 mt-1">
                <Clock className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={2} />
                <span className="text-xs text-muted-foreground">{routine.duration}</span>
              </div>
            </div>
          </div>
          
          {/* Variant tabs */}
          <div className="mb-4">
            <VariantTabs 
              activeVariant={activeVariant} 
              onVariantChange={setActiveVariant} 
            />
          </div>
          
          {/* Detail toggle */}
          <div className="flex justify-end mb-4">
            <DetailToggle 
              showDetails={showDetails} 
              onToggle={() => setShowDetails(!showDetails)} 
            />
          </div>
          
          {/* Exercise list */}
          <div className="space-y-3">
            {currentVariant?.exercises.map((exercise, index) => (
              <ExerciseItem
                key={exercise.id}
                exercise={exercise}
                index={index}
                showDetails={showDetails}
              />
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default RoutineDetail;
