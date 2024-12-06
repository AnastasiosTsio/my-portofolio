/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}", // Ensure it includes all JSX/TSX files in src
    ],
    theme: {
        extend: {},
    },
    plugins: [],
}
