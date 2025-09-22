import { cn } from '@/lib/utils';

interface FilterChipProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  variant?: 'active' | 'inactive';
}

export function FilterChip({ 
  label, 
  isActive, 
  onClick,
  variant 
}: FilterChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-primary",
        isActive
          ? "bg-primary text-white"
          : "bg-white text-text-secondary border border-border hover:bg-gray-50"
      )}
    >
      {label}
    </button>
  );
}
