interface ProfileBadgeProps {
  name: string;
  avatar?: string;
  subtitle?: string;
  variant?: 'user';
}

export function ProfileBadge({ 
  name, 
  avatar, 
  subtitle, 
  variant = 'user' 
}: ProfileBadgeProps) {
  return (
    <div className="flex items-center space-x-3">
      <div className="relative">
        {avatar ? (
          <img
            src={avatar}
            alt={name}
            className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold text-lg">
            {name.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-accent rounded-full border-2 border-white"></div>
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-foreground truncate">
          Welcome, {name}!
        </h3>
        {subtitle && (
          <p className="text-sm text-text-secondary truncate">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
