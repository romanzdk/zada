import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RoutineCard from '@/components/RoutineCard';
import { routines } from '@/data/exercises';

const Index = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 page-transition">
        <div className="container max-w-lg mx-auto px-4 py-6">
          {/* Hero section */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Cviky pro zdravá záda
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Jednoduché sestavy pro úlevu od bolesti krční a bederní páteře při sedavém zaměstnání.
            </p>
          </div>
          
          {/* Routine cards */}
          <div className="space-y-4">
            {routines.map((routine) => (
              <RoutineCard
                key={routine.id}
                routine={routine}
                onClick={() => navigate(`/sestava/${routine.slug}`)}
              />
            ))}
          </div>
          
          {/* Tip section */}
          <div className="mt-8 p-4 bg-primary/5 border border-primary/10 rounded-2xl">
            <h3 className="font-medium text-foreground text-sm mb-1">💡 Tip</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Provádějte kancelářskou sestavu každou hodinu při práci u počítače. Pro hlubší úlevu zkuste 15 minutovou sestavu ráno nebo večer.
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
