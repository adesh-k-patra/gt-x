import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        'xs': '480px',    // Extra small devices (large phones)
        'sm': '640px',    // Small devices (landscape phones)
        'md': '768px',    // Medium devices (tablets)
        'lg': '1024px',   // Large devices (desktops)
        'xl': '1280px',   // Extra large devices (large desktops)
        '2xl': '1536px',  // 2X large devices (larger desktops)
        '3xl': '1920px',  // 3X large devices (ultra-wide)
        '4xl': '2560px',  // 4X large devices (4K displays)
        // Logical breakpoints
        'mobile': { 'max': '767px' },          // Mobile-only
        'tablet': { 'min': '768px', 'max': '1023px' }, // Tablet-only
        'desktop': { 'min': '1024px' },        // Desktop and up
        // Orientation breakpoints
        'portrait': { 'raw': '(orientation: portrait)' },
        'landscape': { 'raw': '(orientation: landscape)' },
        // High-DPI displays
        'retina': { 'raw': '(-webkit-min-device-pixel-ratio: 2)' },
        // Touch devices
        'touch': { 'raw': '(hover: none) and (pointer: coarse)' },
        'no-touch': { 'raw': '(hover: hover) and (pointer: fine)' },
      },
      fontSize: {
        // Fluid typography using clamp()
        'xs': ['clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)', { lineHeight: '1.5' }],
        'sm': ['clamp(0.875rem, 0.8rem + 0.375vw, 1rem)', { lineHeight: '1.5' }],
        'base': ['clamp(1rem, 0.9rem + 0.5vw, 1.125rem)', { lineHeight: '1.6' }],
        'lg': ['clamp(1.125rem, 1rem + 0.625vw, 1.25rem)', { lineHeight: '1.5' }],
        'xl': ['clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem)', { lineHeight: '1.4' }],
        '2xl': ['clamp(1.5rem, 1.3rem + 1vw, 2rem)', { lineHeight: '1.3' }],
        '3xl': ['clamp(1.875rem, 1.6rem + 1.375vw, 2.5rem)', { lineHeight: '1.2' }],
        '4xl': ['clamp(2.25rem, 1.9rem + 1.75vw, 3rem)', { lineHeight: '1.1' }],
        '5xl': ['clamp(3rem, 2.5rem + 2.5vw, 4rem)', { lineHeight: '1' }],
        '6xl': ['clamp(3.75rem, 3rem + 3.75vw, 5.5rem)', { lineHeight: '1' }],
        '7xl': ['clamp(4.5rem, 3.5rem + 5vw, 7rem)', { lineHeight: '1' }],
        '8xl': ['clamp(6rem, 4rem + 10vw, 9rem)', { lineHeight: '1' }],
        '9xl': ['clamp(8rem, 5rem + 15vw, 12rem)', { lineHeight: '1' }],
        // Display sizes
        'display-sm': ['clamp(2rem, 1.5rem + 2.5vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(2.5rem, 2rem + 2.5vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(3rem, 2.5rem + 2.5vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        'display-xl': ['clamp(4rem, 3rem + 5vw, 6rem)', { lineHeight: '1', letterSpacing: '-0.025em' }],
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
      },
      spacing: {
        // Responsive spacing using clamp()
        'fluid-1': 'clamp(0.25rem, 0.2rem + 0.25vw, 0.5rem)',
        'fluid-2': 'clamp(0.5rem, 0.4rem + 0.5vw, 1rem)',
        'fluid-3': 'clamp(0.75rem, 0.6rem + 0.75vw, 1.5rem)',
        'fluid-4': 'clamp(1rem, 0.8rem + 1vw, 2rem)',
        'fluid-5': 'clamp(1.25rem, 1rem + 1.25vw, 2.5rem)',
        'fluid-6': 'clamp(1.5rem, 1.2rem + 1.5vw, 3rem)',
        'fluid-8': 'clamp(2rem, 1.6rem + 2vw, 4rem)',
        'fluid-10': 'clamp(2.5rem, 2rem + 2.5vw, 5rem)',
        'fluid-12': 'clamp(3rem, 2.4rem + 3vw, 6rem)',
        'fluid-16': 'clamp(4rem, 3.2rem + 4vw, 8rem)',
        'fluid-20': 'clamp(5rem, 4rem + 5vw, 10rem)',
        'fluid-24': 'clamp(6rem, 4.8rem + 6vw, 12rem)',
        'fluid-32': 'clamp(8rem, 6.4rem + 8vw, 16rem)',
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar-background)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
      },
      aspectRatio: {
        'auto': 'auto',
        'square': '1 / 1',
        'video': '16 / 9',
        'cinema': '21 / 9',
        'photo': '4 / 3',
        'portrait': '3 / 4',
        'golden': '1.618 / 1',
        'ultra-wide': '32 / 9',
        'mobile': '9 / 16',
      },
      maxWidth: {
        // Content width constraints
        'content': '65ch',     // Optimal reading width
        'prose': '75ch',       // Prose content width
        'narrow': '45ch',      // Narrow content width
        'wide': '85ch',        // Wide content width
        // Responsive container sizes
        'container-sm': '640px',
        'container-md': '768px', 
        'container-lg': '1024px',
        'container-xl': '1280px',
        'container-2xl': '1536px',
        'container-3xl': '1920px',
      },
      minHeight: {
        'touch-target': '44px',  // Minimum touch target size
        'screen-sm': '100vh',    // Small screen height
        'screen-md': '100vh',    // Medium screen height
        'screen-lg': '100vh',    // Large screen height
        'dynamic': '100dvh',     // Dynamic viewport height
      },
      gridTemplateColumns: {
        // Responsive grid templates
        'auto-fit-sm': 'repeat(auto-fit, minmax(200px, 1fr))',
        'auto-fit-md': 'repeat(auto-fit, minmax(250px, 1fr))',
        'auto-fit-lg': 'repeat(auto-fit, minmax(300px, 1fr))',
        'auto-fill-sm': 'repeat(auto-fill, minmax(150px, 1fr))',
        'auto-fill-md': 'repeat(auto-fill, minmax(200px, 1fr))',
        'auto-fill-lg': 'repeat(auto-fill, minmax(250px, 1fr))',
        // Content-based grids
        'sidebar': '250px 1fr',
        'sidebar-md': '300px 1fr',
        'sidebar-lg': '350px 1fr',
        'main-sidebar': '1fr 250px',
        'three-column': '250px 1fr 250px',
        'header-main': '1fr auto',
        'icon-content': 'auto 1fr',
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        // Responsive animations
        "scale-in": {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "slide-in-up": {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "slide-in-down": {
          "0%": { transform: "translateY(-10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "slide-in-left": {
          "0%": { transform: "translateX(-10px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "slide-in-right": {
          "0%": { transform: "translateX(10px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "scale-in": "scale-in 0.2s ease-out",
        "slide-in-up": "slide-in-up 0.3s ease-out",
        "slide-in-down": "slide-in-down 0.3s ease-out",
        "slide-in-left": "slide-in-left 0.3s ease-out",
        "slide-in-right": "slide-in-right 0.3s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
