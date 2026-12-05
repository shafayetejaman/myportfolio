/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: "#22C55E",
                "primary-alt": "#86EFAC",
                background: "#000000",
                surface: "#0F2A1D",
                "surface-alt": "#1B4D34",
                secondary: "#1B4D34",
                border: "#1B4D34",
                natural: "#FFFFFF",
                subtitle: "#A3ACA7",
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                display: ["Space Grotesk", "sans-serif"],
            },
            backgroundImage: {
                "hero-glow":
                    "radial-gradient(circle at 50% 40%, rgba(180, 255, 210, 0.34) 0%, rgba(134, 239, 172, 0.22) 14%, rgba(34, 197, 94, 0.13) 30%, rgba(34, 197, 94, 0.06) 48%, rgba(34, 197, 94, 0.02) 64%, transparent 82%)",
                "name-gradient":
                    "linear-gradient(100deg, #0F5A35 0%, #1A8A50 28%, #5FE39A 60%, #EFFFF7 100%)",
                "card-gradient":
                    "linear-gradient(145deg, rgba(40, 110, 72, 0.72) 0%, rgba(16, 52, 35, 0.92) 42%, rgba(6, 20, 14, 0.98) 100%)",
                "contact-gradient":
                    "linear-gradient(120deg, #1F6A45 0%, #123D29 32%, #000000 100%)",
            },
            boxShadow: {
                glow: "0 0 90px rgba(34, 197, 94, 0.3)",
                "glow-sm": "0 0 28px rgba(34, 197, 94, 0.38)",
                sphere: "0 0 60px rgba(34, 197, 94, 0.7), 0 0 120px rgba(34, 197, 94, 0.28), inset -8px -10px 20px rgba(0, 0, 0, 0.35)",
            },
        },
    },
    plugins: [],
}
