
/** @type {import('tailwindcss').Config} */
import tailwindcssanimate from 'tailwindcss-animate'
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)'
        },
        popover: {
          DEFAULT: 'var(--popover)',
          foreground: 'var(--popover-foreground)'
        },
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
          50: 'var(--primary-50)',
          100: 'var(--primary-100)',
          200: 'var(--primary-200)',
          300: 'var(--primary-300)',
          400: 'var(--primary-400)',
          500: 'var(--primary-500)',
          600: 'var(--primary-600)',
          700: 'var(--primary-700)',
          800: 'var(--primary-800)',
          900: 'var(--primary-900)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)'
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)'
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)'
        },
        destructive: {
          DEFAULT: 'var(--destructive)',
        },
        border: {
          DEFAULT: 'var(--border)',
          50: 'var(--border-50)',
          100: 'var(--border-100)',
          200: 'var(--border-200)',
          300: 'var(--border-300)',
        },
        input: 'var(--input)',
        ring: 'var(--ring)',
        chart: {
          '1': 'var(--chart-1)',
          '2': 'var(--chart-2)',
          '3': 'var(--chart-3)',
          '4': 'var(--chart-4)',
          '5': 'var(--chart-5)'
        },
        sidebar: {
          DEFAULT: 'var(--sidebar)',
          foreground: 'var(--sidebar-foreground)',
          primary: 'var(--sidebar-primary)',
          'primary-foreground': 'var(--sidebar-primary-foreground)',
          accent: 'var(--sidebar-accent)',
          'accent-foreground': 'var(--sidebar-accent-foreground)',
          border: 'var(--sidebar-border)',
          ring: 'var(--sidebar-ring)'
        },
        success: 'var(--success)',
        warning: 'var(--warning)',
        info: 'var(--info)',
        blue: {
          50: 'var(--blue-50)',
          100: 'var(--blue-100)',
          500: 'var(--blue-500)',
          600: 'var(--blue-600)',
          700: 'var(--blue-700)',
        },
        amber: {
          50: 'var(--amber-50)',
          100: 'var(--amber-100)',
          500: 'var(--amber-500)',
          600: 'var(--amber-600)',
          700: 'var(--amber-700)',
        },
        purple: {
          50: 'var(--purple-50)',
          100: 'var(--purple-100)',
          500: 'var(--purple-500)',
          600: 'var(--purple-600)',
        },
        lime: {
          50: 'var(--lime-50)',
          100: 'var(--lime-100)',
          500: 'var(--lime-500)',
          600: 'var(--lime-600)',
        },
        emerald: {
          50: 'var(--emerald-50)',
          100: 'var(--emerald-100)',
          500: 'var(--emerald-500)',
          600: 'var(--emerald-600)',
        },
        rose: {
          50: 'var(--rose-50)',
          100: 'var(--rose-100)',
          500: 'var(--rose-500)',
          600: 'var(--rose-600)',
        },
        text: {
          900: 'var(--text-900)',
          800: 'var(--text-800)',
          700: 'var(--text-700)',
          600: 'var(--text-600)',
          500: 'var(--text-500)',
          400: 'var(--text-400)',
          300: 'var(--text-300)',
          200: 'var(--text-200)',
          100: 'var(--text-100)',
        },
        bg: {
          50: 'var(--bg-50)',
          100: 'var(--bg-100)',
          200: 'var(--bg-200)',
        }
      },
      boxShadow: {
        'xs': 'var(--shadow-xs)',
        'sm': 'var(--shadow-sm)',
        DEFAULT: 'var(--shadow)',
        'md': 'var(--shadow-md)',
        'lg': 'var(--shadow-lg)',
        'xl': 'var(--shadow-xl)',
        'primary': 'var(--shadow-primary)',
      }
    }
  },
  plugins: [tailwindcssanimate],
}
