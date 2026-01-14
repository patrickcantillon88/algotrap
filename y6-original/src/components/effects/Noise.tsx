import React from 'react';

interface NoiseProps {
    patternSize?: number;
    patternScaleX?: number;
    patternScaleY?: number;
    patternRefreshInterval?: number;
    patternAlpha?: number;
}

export const Noise: React.FC<NoiseProps> = ({
    patternSize = 200,
    patternScaleX = 1,
    patternScaleY = 1,
    patternRefreshInterval = 2,
    patternAlpha = 15,
}) => {
    const patternId = React.useId();

    return (
        <div
            className="pointer-events-none absolute inset-0 z-0 opacity-100"
            style={{ mixBlendMode: 'overlay' }}
        >
            <svg
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <filter id={`noise-${patternId}`}>
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency={0.8}
                            numOctaves={4}
                            stitchTiles="stitch"
                            seed={Math.random() * 100}
                        >
                            <animate
                                attributeName="seed"
                                from="0"
                                to="100"
                                dur={`${patternRefreshInterval}s`}
                                repeatCount="indefinite"
                            />
                        </feTurbulence>
                        <feColorMatrix type="saturate" values="0" />
                    </filter>
                    <pattern
                        id={`pattern-${patternId}`}
                        x="0"
                        y="0"
                        width={patternSize}
                        height={patternSize}
                        patternUnits="userSpaceOnUse"
                        patternTransform={`scale(${patternScaleX} ${patternScaleY})`}
                    >
                        <rect
                            x="0"
                            y="0"
                            width={patternSize}
                            height={patternSize}
                            fill="white"
                            filter={`url(#noise-${patternId})`}
                        />
                    </pattern>
                </defs>
                <rect
                    x="0"
                    y="0"
                    width="100%"
                    height="100%"
                    fill={`url(#pattern-${patternId})`}
                    opacity={patternAlpha / 100}
                />
            </svg>
        </div>
    );
};

export default Noise;
