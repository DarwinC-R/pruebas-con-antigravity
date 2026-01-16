import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#1A202C",
                secondary: "#2D3748",
                accent: "#F6AD55",
                background: "#F7FAFC",
                surface: "#FFFFFF",
            },
            borderRadius: {
                "2xl": "1.25rem",
                "3xl": "1.5rem",
            },
            boxShadow: {
                "soft-md": "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)",
                "soft-xl": "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            }
        },
    },
    plugins: [],
};
export default config;
