import { ArrowLeft } from 'lucide-react';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
}

const Header = ({ title, showBack, onBack }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container max-w-lg mx-auto px-4">
        <div className="flex items-center h-14">
          {showBack && onBack && (
            <button
              onClick={onBack}
              className="flex items-center justify-center w-10 h-10 -ml-2 rounded-full hover:bg-muted transition-colors"
              aria-label="Zpět"
            >
              <ArrowLeft className="w-5 h-5" strokeWidth={2} />
            </button>
          )}
          
          {title && (
            <h1 className="font-semibold text-lg truncate">
              {title}
            </h1>
          )}
          
          {!showBack && !title && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">P</span>
              </div>
              <span className="font-semibold text-lg">PhysioCviky</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
