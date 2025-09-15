// App.tsx
import React from 'react';
import { usePersistence } from './hooks/usePersistence';
import { AppLayout, AppHeader, AppMain } from './components/layouts';
import './App.css';

function App() {
  const { isLoading, error, retryLoad, clearError } = usePersistence();

  return (
    <AppLayout>
      <AppHeader title="Kanban Board" />
      <AppMain
        isLoading={isLoading}
        error={error}
        onRetry={retryLoad}
        onDismiss={clearError}
      />
    </AppLayout>
  );
}

export default App;