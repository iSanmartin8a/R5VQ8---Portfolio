import { useState, useEffect } from 'react';

type Breakpoint = 'sm' | 'md' | 'lg';

export function useBreakpoint(): Breakpoint {
    const getBreakpoint = () => {
        const width = window.innerWidth;
        if (width < 800) return 'sm';
        if (width < 1200) return 'md';
        return 'lg';
    };

    const [breakpoint, setBreakpoint] = useState<Breakpoint>(getBreakpoint);

    useEffect(() => {
        const handleResize = () => {
            setBreakpoint(getBreakpoint());
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return breakpoint;
}