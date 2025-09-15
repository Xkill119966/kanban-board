import { useState, useEffect } from 'react';

interface ResponsiveState {
    isMobile: boolean;
    isTablet: boolean;
    isDesktop: boolean;
    isLargeDesktop: boolean;
    screenWidth: number;
    screenHeight: number;
}

export const useResponsive = (): ResponsiveState => {
    const [state, setState] = useState<ResponsiveState>({
        isMobile: false,
        isTablet: false,
        isDesktop: false,
        isLargeDesktop: false,
        screenWidth: 0,
        screenHeight: 0,
    });

    useEffect(() => {
        const updateResponsiveState = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;

            setState({
                isMobile: width < 768,
                isTablet: width >= 768 && width < 1024,
                isDesktop: width >= 1024 && width < 1280,
                isLargeDesktop: width >= 1280,
                screenWidth: width,
                screenHeight: height,
            });
        };

        // Initial check
        updateResponsiveState();

        // Add event listener
        window.addEventListener('resize', updateResponsiveState);

        // Cleanup
        return () => window.removeEventListener('resize', updateResponsiveState);
    }, []);

    return state;
};