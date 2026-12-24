/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: "rgb(var(--color-primary) / <alpha-value>)",
                "primary-alt": "rgb(var(--color-primary-alt) / <alpha-value>)",
                background: "#000000",
                surface: "rgb(var(--color-surface) / <alpha-value>)",
                "surface-alt": "rgb(var(--color-surface-alt) / <alpha-value>)",
                secondary: "rgb(var(--color-secondary) / <alpha-value>)",
                border: "rgb(var(--color-border) / <alpha-value>)",
                natural: "#FFFFFF",
                subtitle: "#A3ACA7",
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                display: ["Space Grotesk", "sans-serif"],
            },
            backgroundImage: {
                "hero-glow":
                    "radial-gradient(circle at 50% 40%, rgb(var(--glow-1) / 0.34) 0%, rgb(var(--glow-2) / 0.22) 14%, rgb(var(--glow-3) / 0.13) 30%, rgb(var(--glow-3) / 0.06) 48%, rgb(var(--glow-3) / 0.02) 64%, transparent 82%)",
                "orbit-glow":
                    "radial-gradient(circle closest-side at 50% 45%, rgb(var(--glow-1) / 0.14) 0%, rgb(var(--glow-2) / 0.09) 28%, rgb(var(--glow-3) / 0.045) 55%, rgb(var(--glow-3) / 0.012) 78%, transparent 100%)",
                "name-gradient":
                    "linear-gradient(100deg, rgb(var(--name-1)) 0%, rgb(var(--name-2)) 28%, rgb(var(--name-3)) 60%, rgb(var(--name-4)) 100%)",
                "card-gradient":
                    "linear-gradient(145deg, rgb(var(--card-1) / 0.7) 0%, rgb(var(--card-2) / 0.85) 42%, rgb(var(--card-3) / 0.97) 100%)",
                "contact-gradient":
                    "linear-gradient(120deg, #1F6A45 0%, #123D29 32%, #000000 100%)",
            },
            boxShadow: {
                glow: "0 0 90px rgb(var(--color-primary) / 0.3)",
                "glow-sm": "0 0 28px rgb(var(--color-primary) / 0.38)",
                sphere: "0 0 60px rgb(var(--color-primary) / 0.7), 0 0 120px rgb(var(--color-primary) / 0.28), inset -8px -10px 20px rgba(0, 0, 0, 0.35)",
            },
        },
    },
    plugins: [],
}
