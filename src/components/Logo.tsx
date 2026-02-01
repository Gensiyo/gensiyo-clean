import Image from 'next/image';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  variant?: 'default' | 'white' | 'icon-only';
  showText?: boolean;
  priority?: boolean;
  className?: string;
}

export default function Logo({ 
  size = 'md', 
  variant = 'default', 
  showText = true,
  priority = false,
  className = '' 
}: LogoProps) {
  const sizeClasses = {
    sm: { container: 'h-6', text: 'text-sm', icon: 'w-6 h-6' },
    md: { container: 'h-8', text: 'text-lg', icon: 'w-8 h-8' },
    lg: { container: 'h-10', text: 'text-xl', icon: 'w-10 h-10' },
    xl: { container: 'h-12', text: 'text-2xl', icon: 'w-12 h-12' },
    '2xl': { container: 'h-16', text: 'text-3xl', icon: 'w-16 h-16' }
  };

  const classes = sizeClasses[size];
  
  if (variant === 'icon-only' || !showText) {
    return (
      <div className={`flex items-center ${className}`}>
        <div className={`${classes.icon} bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold`}>
          <span className="text-sm">G</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className="relative">
        {variant === 'white' ? (
          <div className={`${classes.icon} bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold`}>
            <span className="text-sm">G</span>
          </div>
        ) : (
          <Image
            src="/assets/logos/gensiyo-logo-mit-text.jpg"
            alt="Gensiyo Logo"
            width={32}
            height={32}
            className={`${classes.icon} rounded-lg`}
            priority={priority}
            onError={( _e) => {
              console.warn('Logo image failed to load, showing fallback');
            }}
          />
        )}
      </div>
      
      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold text-gray-900 dark:text-white ${classes.text}`}>
            Gensiyo
          </span>
        </div>
      )}
    </div>
  );
}

