import { AlertCircle, CheckCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NotificationBannerProps {
  variant: 'info' | 'success' | 'warning';
  title: string;
  message?: string;
  onClose?: () => void;
}

export function NotificationBanner({ 
  variant, 
  title, 
  message, 
  onClose 
}: NotificationBannerProps) {
  const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertCircle,
  };

  const styles = {
    info: 'bg-blue-50 text-blue-800 border-blue-200',
    success: 'bg-green-50 text-green-800 border-green-200',
    warning: 'bg-orange-50 text-orange-800 border-orange-200',
  };

  const Icon = icons[variant];

  return (
    <div className={cn(
      'p-4 rounded-lg border flex items-start space-x-3',
      styles[variant]
    )}>
      <Icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
      
      <div className="flex-1 min-w-0">
        <h4 className="font-medium">{title}</h4>
        {message && (
          <p className="text-sm mt-1 opacity-90">{message}</p>
        )}
      </div>
      
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 p-1 hover:bg-black/10 rounded-md transition-colors duration-200"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
