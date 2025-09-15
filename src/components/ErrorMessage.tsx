import React from 'react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  onDismiss?: () => void;
  className?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  onRetry,
  onDismiss,
  className = '',
}) => {
  return (
    <div className={`bg-red-50 border border-red-200 rounded-lg p-4 my-4 ${className}`} role="alert">
      <div className="flex items-start gap-3">
        <div className="text-xl flex-shrink-0">⚠️</div>
        <div className="flex-1">
          <p className="text-red-800 text-sm">{message}</p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          {onRetry && (
            <button 
              onClick={onRetry}
              className="border border-red-200 text-red-800 px-2 py-1 rounded text-xs hover:bg-red-100 transition-colors"
              aria-label="Retry operation"
            >
              Retry
            </button>
          )}
          {onDismiss && (
            <button 
              onClick={onDismiss}
              className="border border-red-200 text-red-800 px-2 py-1 rounded text-xs hover:bg-red-100 transition-colors"
              aria-label="Dismiss error"
            >
              ✕
            </button>
          )}
        </div>
      </div>
    </div>
  );
};