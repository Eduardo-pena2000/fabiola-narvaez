import { useState, useEffect } from 'react';

export function useMediaQuery(maxWidth) {
    const [matches, setMatches] = useState(() => {
        if (typeof window !== 'undefined') {
            return window.innerWidth <= maxWidth;
        }
        return false;
    });

    useEffect(() => {
        const mq = window.matchMedia(`(max-width: ${maxWidth}px)`);
        const handler = (e) => setMatches(e.matches);
        setMatches(mq.matches);
        mq.addEventListener('change', handler);
        return () => mq.removeEventListener('change', handler);
    }, [maxWidth]);

    return matches;
}
