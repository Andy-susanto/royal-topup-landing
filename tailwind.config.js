export default {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            colors: {
                primary: '#D4AF37',
                'primary-hover': '#B5952F',
                secondary: '#1E293B',
                'bg-light': '#F8FAFC',
                'bg-dark': '#0B1120',
                'surface-light': '#FFFFFF',
                'surface-dark': '#151F32',
                'accent-silver': '#E2E8F0',
            },
            fontFamily: {
                display: ['Cinzel', 'serif'],
                body: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
