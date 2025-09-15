import React from 'react';
import { LoadingSpinner } from '../LoadingSpinner';
import { ErrorMessage } from '../ErrorMessage';
import { BoardContainer } from '../Board';

interface AppMainProps {
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onDismiss: () => void;
}

export const AppMain: React.FC<AppMainProps> = ({
  isLoading,
  error,
  onRetry,
  onDismiss
}) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <LoadingSpinner 
          size="large" 
          message="Loading your board..." 
        />
      );
    }

    if (error) {
      return (
        <ErrorMessage
          message={error}
          onRetry={onRetry}
          onDismiss={onDismiss}
          className="mb-8"
        />
      );
    }

    return <BoardContainer />;
  };

  return (
    <main className="flex-1 p-8 overflow-x-auto">
      {renderContent()}
    </main>
  );
};