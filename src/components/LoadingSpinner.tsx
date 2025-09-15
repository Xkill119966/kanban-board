import React from 'react';

interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  message?: string;
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'medium',
  message,
  className = '',
}) => {
  const sizeClasses = {
    small: 'w-5 h-5 border-2',
    medium: 'w-10 h-10 border-4',
    large: 'w-15 h-15 border-6',
  };

  return (
    <div className={`flex flex-col items-center justify-center p-8 ${className}`}>
      <div className={`border-gray-200 border-t-primary-600 rounded-full animate-spin ${sizeClasses[size]}`} />
      {message && <p className="mt-4 text-gray-600 text-sm">{message}</p>}
    </div>
  );
};