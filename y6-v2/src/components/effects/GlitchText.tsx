import React, { useEffect, useRef } from 'react';
import './GlitchText.css';

interface GlitchTextProps {
    children: string;
    speed?: number;
    enableShadows?: boolean;
    enableOnHover?: boolean;
    className?: string;
}

export const GlitchText: React.FC<GlitchTextProps> = ({
    children,
    speed = 500,
    enableShadows = true,
    enableOnHover = false,
    className = '',
}) => {
    const [displayText, setDisplayText] = React.useState(children);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#@$%&*!?<>[]{}';

    const createGlitch = () => {
        const original = children;
        let iterations = 0;

        if (intervalRef.current) clearInterval(intervalRef.current);

        intervalRef.current = setInterval(() => {
            setDisplayText(
                original
                    .split('')
                    .map((char, index) => {
                        if (index < iterations || char === ' ') {
                            return original[index];
                        }
                        return letters[Math.floor(Math.random() * letters.length)];
                    })
                    .join('')
            );

            if (iterations >= original.length) {
                if (intervalRef.current) clearInterval(intervalRef.current);
            }
            iterations += 1 / 3;
        }, 30);
    };

    useEffect(() => {
        if (!enableOnHover) {
            const glitchInterval = setInterval(createGlitch, speed);
            createGlitch();
            return () => {
                clearInterval(glitchInterval);
                if (intervalRef.current) clearInterval(intervalRef.current);
            };
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [children, speed, enableOnHover]);

    return (
        <div
            className={`glitch-text ${enableShadows ? 'glitch-shadows' : ''} ${className}`}
            onMouseEnter={enableOnHover ? createGlitch : undefined}
            data-text={children}
        >
            {displayText}
        </div>
    );
};

export default GlitchText;
