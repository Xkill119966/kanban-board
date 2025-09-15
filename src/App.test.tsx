import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  test('renders Kanban Board title', () => {
    render(<App />);
    const titleElement = screen.getByText(/kanban board/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('renders header with correct styling', () => {
    render(<App />);
    const headerElement = screen.getByRole('banner');
    expect(headerElement).toBeInTheDocument();
    expect(headerElement).toHaveClass('bg-gradient-to-r');
  });

  test('renders main content area', () => {
    render(<App />);
    const mainElement = screen.getByRole('main');
    expect(mainElement).toBeInTheDocument();
  });
});
