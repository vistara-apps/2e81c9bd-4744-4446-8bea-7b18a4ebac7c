interface ProgressIndicatorProps {
  current: number;
  total: number;
  variant?: 'mini';
  label?: string;
}

export function ProgressIndicator({ 
  current, 
  total, 
  variant = 'mini',
  label 
}: ProgressIndicatorProps) {
  const percentage = Math.min((current / total) * 100, 100);

  return (
    <div className="space-y-1">
      {label && (
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">{label}</span>
          <span className="text-foreground font-medium">{current}/{total}</span>
        </div>
      )}
      
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-accent h-2 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
