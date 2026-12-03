interface VariantTabsProps {
  activeVariant: 'varianta1' | 'varianta2';
  onVariantChange: (variant: 'varianta1' | 'varianta2') => void;
}

const VariantTabs = ({ activeVariant, onVariantChange }: VariantTabsProps) => {
  return (
    <div className="flex bg-muted rounded-xl p-1">
      <button
        onClick={() => onVariantChange('varianta1')}
        aria-pressed={activeVariant === 'varianta1'}
        className={`flex-1 py-2.5 px-4 text-sm font-medium rounded-lg transition-all duration-200 ${
          activeVariant === 'varianta1'
            ? 'bg-card text-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        Varianta 1
      </button>
      <button
        onClick={() => onVariantChange('varianta2')}
        aria-pressed={activeVariant === 'varianta2'}
        className={`flex-1 py-2.5 px-4 text-sm font-medium rounded-lg transition-all duration-200 ${
          activeVariant === 'varianta2'
            ? 'bg-card text-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        Varianta 2
      </button>
    </div>
  );
};

export default VariantTabs;
