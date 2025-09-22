import { cn } from '@/lib/utils';

interface CTAButtonProps {
  variant?: 'primary' | 'secondary' | 'iconOnly';
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

export function CTAButton({ 
  variant = 'primary', 
  onClick, 
  children, 
  className,
  disabled = false 
}: CTAButtonProps) {
  const baseClasses = "px-4 py-2 rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variantClasses = {
    primary: "bg-primary text-white hover:bg-primary/90 focus:ring-primary disabled:bg-gray-300 disabled:cursor-not-allowed",
    secondary: "bg-white text-foreground border border-border hover:bg-gray-50 focus:ring-primary disabled:bg-gray-100 disabled:cursor-not-allowed",
    iconOnly: "p-2 bg-white text-foreground border border-border hover:bg-gray-50 focus:ring-primary disabled:bg-gray-100 disabled:cursor-not-allowed"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(baseClasses, variantClasses[variant], className)}
    >
      {children}
    </button>
  );
}
