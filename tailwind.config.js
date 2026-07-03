/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Palette Netalo — nettoyage premium B2B (bleu profond / propreté / rigueur)
        ink: "#0A1B2E", // noir premium / bleu nuit quasi-noir (footer, texte fort)
        navy: "#0F2A4D", // bleu profond (marque)
        navylight: "#1C4270", // bleu profond éclairci (hover, dégradés)
        fresh: "#0FA968", // vert propre (accent, succès, rassurance)
        freshdark: "#0B8A54",
        amber: "#F2A93B", // accent doré premium (variété services)
        coral: "#F2665B", // accent corail doux (variété services)
        teal: "#14919B", // accent bleu-vert (variété services)
        mist: "#F4F7FA", // gris clair très doux (fonds de section)
        cloud: "#EEF2F6", // gris clair cartes
        line: "#E2E8F0", // bordures subtiles
        slate: "#475569", // texte secondaire
      },
      fontFamily: {
        display: ["Manrope", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1280px",
      },
      boxShadow: {
        soft: "0 10px 40px -14px rgba(10, 27, 46, 0.16)",
        card: "0 4px 24px -8px rgba(10, 27, 46, 0.10)",
        lift: "0 28px 64px -20px rgba(10, 27, 46, 0.28)",
        glow: "0 0 0 1px rgba(15,169,104,0.15), 0 12px 40px -12px rgba(15,169,104,0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%,100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
        float: "float 7s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
