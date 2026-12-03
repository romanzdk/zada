import { Eye, EyeOff } from 'lucide-react';

interface DetailToggleProps {
  showDetails: boolean;
  onToggle: () => void;
}

const DetailToggle = ({ showDetails, onToggle }: DetailToggleProps) => {
  return (
    <button
      onClick={onToggle}
      aria-pressed={showDetails}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
        showDetails
          ? 'bg-primary text-primary-foreground'
          : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
      }`}
    >
      {showDetails ? (
        <>
          <EyeOff className="w-4 h-4" strokeWidth={2} />
          <span>Skrýt detaily</span>
        </>
      ) : (
        <>
          <Eye className="w-4 h-4" strokeWidth={2} />
          <span>Zobrazit detaily</span>
        </>
      )}
    </button>
  );
};

export default DetailToggle;
