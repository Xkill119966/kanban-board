import React from 'react';
import { ErrorBoundary } from '../ErrorBoundary';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-gray-50 overflow-x-hidden">
        {children}
      </div>
    </ErrorBoundary>
  );
};