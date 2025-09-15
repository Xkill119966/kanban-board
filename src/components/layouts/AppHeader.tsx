import React from 'react';

interface AppHeaderProps {
  title?: string;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title = "Kanban Board"
}) => {
  return (
    <header className="bg-gradient-to-r from-primary-600 to-purple-600 text-white p-4 sm:p-6 shadow-md">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-xl sm:text-2xl font-semibold">{title}</h1>
      </div>
    </header>
  );
};