import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface DecryptedTextProps {
    text: string;
    speed?: number;
    maxIterations?: number;
    sequential?: boolean;
    revealDirection?: 'start' | 'end' | 'center';
    useOriginalCharsOnly?: boolean;
    characters?: string;
    className?: string;
    parentClassName?: string;
    encryptedClassName?: string;
    animateOn?: 'view' | 'hover';
}

export const DecryptedText: React.FC<DecryptedTextProps> = ({
    text,
    speed = 50,
    maxIterations = 10,
    sequential = false,
    revealDirection = 'start',
    useOriginalCharsOnly = false,
    characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+-=[]{}|;:,.<>?',
    className = '',
    parentClassName = '',
    encryptedClassName = '',
    animateOn = 'view',
}) => {
    const [displayText, setDisplayText] = useState(text);
    const [isHovering, setIsHovering] = useState(false);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        const shouldAnimate =
            animateOn === 'view' ? !hasAnimated : animateOn === 'hover' && isHovering;

        if (!shouldAnimate) return;

        let iteration = 0;
        const interval = setInterval(() => {
            setDisplayText(
                text
                    .split('')
                    .map((char, index) => {
                        if (char === ' ') return ' ';

                        const shouldReveal = sequential
                            ? revealDirection === 'start'
                                ? index <= iteration / (maxIterations / text.length)
                                : revealDirection === 'end'
                                    ? index >= text.length - iteration / (maxIterations / text.length)
                                    : Math.abs(text.length / 2 - index) <=
                                    iteration / (maxIterations / text.length)
                            : Math.random() < iteration / maxIterations;

                        if (shouldReveal) return text[index];

                        const availableChars = useOriginalCharsOnly
                            ? text.split('')
                            : characters.split('');
                        return availableChars[
                            Math.floor(Math.random() * availableChars.length)
                        ];
                    })
                    .join('')
            );

            iteration++;

            if (iteration >= maxIterations) {
                clearInterval(interval);
                setDisplayText(text);
                setHasAnimated(true);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [
        text,
        speed,
        maxIterations,
        sequential,
        revealDirection,
        useOriginalCharsOnly,
        characters,
        isHovering,
        animateOn,
        hasAnimated,
    ]);

    return (
        <motion.span
            className={`inline-block whitespace-pre-wrap ${parentClassName}`}
            onMouseEnter={() => animateOn === 'hover' && setIsHovering(true)}
            onMouseLeave={() => animateOn === 'hover' && setIsHovering(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            {displayText.split('').map((char, index) => (
                <span
                    key={index}
                    className={
                        char !== text[index]
                            ? `${encryptedClassName} opacity-50`
                            : className
                    }
                >
                    {char}
                </span>
            ))}
        </motion.span>
    );
};

export default DecryptedText;
