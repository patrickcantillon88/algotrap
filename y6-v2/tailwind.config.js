/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                trust: {
                    DEFAULT: '#3B82F6', // Trust Blue
                    light: '#DBEAFE',   // Ice Blue
                },
                warning: '#F59E0B',   // Alert Orange
                danger: '#EF4444',    // Trap Red
                success: '#10B981',   // Escape Green
                neutral: {
                    dark: '#1F2937',
                    light: '#F3F4F6',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['monospace'], // Default mono for now
            },
            animation: {
                'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            }
        },
    },
    plugins: [],
}
