/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#4338ca', // indigo-700
                    light: '#6366f1',   // indigo-500
                    dark: '#312e81',    // indigo-900
                },
                secondary: {
                    DEFAULT: '#10b981', // emerald-500
                    light: '#34d399',   // emerald-400
                    dark: '#059669',    // emerald-600
                },
                background: '#f8fafc', // slate-50
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
