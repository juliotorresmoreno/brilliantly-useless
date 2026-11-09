/** @type {import('tailwindcss').Config} */
export default {
    content: ["./app/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            colors: {
                ivory: "#F4F0E7",
                ink: "#22211E",
                burgundy: "#762E38",
                sage: "#465849",
                muted: "#89867E",
            },
            fontFamily: {
                serif: ['"Iowan Old Style"', '"Palatino Linotype"', 'Palatino', 'Georgia', 'serif'],
                sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
                mono: ['"JetBrains Mono"', '"IBM Plex Mono"', 'ui-monospace', 'monospace'],
            },
        },
    },
    plugins: [],
}