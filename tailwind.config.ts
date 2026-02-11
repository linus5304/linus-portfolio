import type { Config } from "tailwindcss";

function withOpacity(variableName: string) {
  return ({ opacityValue }: { opacityValue?: number }) => {
    if (opacityValue !== undefined) {
      return `rgba(var(${variableName}), ${opacityValue})`;
    }
    return `rgb(var(${variableName}))`;
  };
}

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        'nvim-bg': '#1c1c1c',
        'nvim-fg': '#d0d0d0',
        'nvim-gray': '#4e4e4e',
        'nvim-statusline': '#303030',
        skin: {
          hue: withOpacity("--color") as any,
          muted: withOpacity("--muted") as any,
        },
        nvim: {
          blue: withOpacity("--color-nvim-blue") as any,
          green: withOpacity("--color-nvim-green") as any,
        }
      },
      textColor: {
        skin: {
          base: withOpacity("--color-text-base") as any,
          muted: withOpacity("--color-text-muted") as any,
          inverted: withOpacity("--color-text-inverted") as any,
        },
        nvim: {
          green: withOpacity("--color-nvim-green") as any,
          blue: withOpacity("--color-nvim-blue") as any,
        }
      },
      backgroundColor: {
        skin: {
          fill: withOpacity("--color-fill") as any,
          "button-accent": withOpacity("--color-button-accent") as any,
          "button-accent-hover": withOpacity("--color-button-accent-hover") as any,
          "button-muted": withOpacity("--color-button-muted") as any,
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        'slide-enter': 'slide-enter 1s both',
        'marker': 'marker 4s ease-out infinite',
      },
      keyframes: {
        'slide-enter': {
          '0%': {
            transform: 'translateY(10px)',
            opacity: '0',
          },
          '100%': {
            transform: 'translateY(0)',
            opacity: '1',
          },
        },
        'marker': {
          '0%': {
            transform: 'translate(-50%, -50%) scale(1)',
            opacity: '1',
          },
          '35%': {
            transform: 'translate(-50%, -50%) scale(6)',
            opacity: '0',
          },
          '100%': {
            transform: 'translate(-50%, -50%) scale(6)',
            opacity: '0',
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
