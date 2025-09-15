import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../../components/ui/Button';

describe('Button Component', () => {
    it('renders with default props', () => {
        render(<Button>Click me</Button>);

        const button = screen.getByRole('button', { name: /click me/i });
        expect(button).toBeInTheDocument();
        expect(button).toHaveClass('bg-primary-600'); // primary variant
    });

    it('renders different variants correctly', () => {
        const { rerender } = render(<Button variant="secondary">Secondary</Button>);
        expect(screen.getByRole('button')).toHaveClass('bg-white');

        rerender(<Button variant="danger">Danger</Button>);
        expect(screen.getByRole('button')).toHaveClass('bg-red-600');

        rerender(<Button variant="ghost">Ghost</Button>);
        expect(screen.getByRole('button')).toHaveClass('bg-transparent');

        rerender(<Button variant="dashed">Dashed</Button>);
        expect(screen.getByRole('button')).toHaveClass('border-dashed');
    });

    it('renders different sizes correctly', () => {
        const { rerender } = render(<Button size="xs">Extra Small</Button>);
        expect(screen.getByRole('button')).toHaveClass('px-2');

        rerender(<Button size="sm">Small</Button>);
        expect(screen.getByRole('button')).toHaveClass('px-3');

        rerender(<Button size="lg">Large</Button>);
        expect(screen.getByRole('button')).toHaveClass('px-6');
    });

    it('handles click events', () => {
        const handleClick = jest.fn();
        render(<Button onClick={handleClick}>Click me</Button>);

        fireEvent.click(screen.getByRole('button'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('shows loading state', () => {
        render(<Button loading>Loading</Button>);

        const button = screen.getByRole('button');
        expect(button).toBeDisabled();
        expect(button).toHaveClass('opacity-75');
        expect(screen.getByRole('button')).toContainHTML('svg'); // loading spinner
    });

    it('can be disabled', () => {
        render(<Button disabled>Disabled</Button>);

        const button = screen.getByRole('button');
        expect(button).toBeDisabled();
    });

    it('renders full width when specified', () => {
        render(<Button fullWidth>Full Width</Button>);

        expect(screen.getByRole('button')).toHaveClass('w-full');
    });

    it('renders with icon', () => {
        const icon = <span data-testid="icon">🔥</span>;
        render(<Button icon={icon}>With Icon</Button>);

        expect(screen.getByTestId('icon')).toBeInTheDocument();
    });

    it('handles touch events', () => {
        const handleTouchStart = jest.fn();
        render(<Button onTouchStart={handleTouchStart}>Touch me</Button>);

        fireEvent.touchStart(screen.getByRole('button'));
        expect(handleTouchStart).toHaveBeenCalledTimes(1);
    });
});