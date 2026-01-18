import localFont from "next/font/local";

/**
 * Sofia Pro local font family.
 *
 * We map weights to standard numeric values so you can use normal CSS:
 * - light: 300
 * - regular: 400
 * - medium: 500
 * - semibold: 600
 * - bold: 700
 * - black: 900
 */
export const sofiaPro = localFont({
  variable: "--font-sofia-pro",
  display: "swap",
  src: [
    { path: "./Sofia Pro Light.otf", weight: "300", style: "normal" },
    { path: "./Sofia Pro Light Italic.otf", weight: "300", style: "italic" },

    { path: "./Sofia Pro Regular.otf", weight: "400", style: "normal" },
    { path: "./Sofia Pro Regular Italic.otf", weight: "400", style: "italic" },

    { path: "./Sofia Pro Medium.otf", weight: "500", style: "normal" },
    { path: "./Sofia Pro Medium Italic.otf", weight: "500", style: "italic" },

    { path: "./Sofia Pro Semi Bold.otf", weight: "600", style: "normal" },
    { path: "./Sofia Pro Semi Bold Italic.otf", weight: "600", style: "italic" },

    { path: "./Sofia Pro Bold.otf", weight: "700", style: "normal" },
    { path: "./Sofia Pro Bold Italic.otf", weight: "700", style: "italic" },

    { path: "./Sofia Pro Black.otf", weight: "900", style: "normal" },
    { path: "./Sofia Pro Black Italic.otf", weight: "900", style: "italic" },
  ],
});

