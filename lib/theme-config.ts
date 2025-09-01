// Cyberpunk theme configuration for easy template reuse
export const cyberpunkTheme = {
  colors: {
    primary: "orange-500",
    primaryHover: "orange-400",
    background: "neutral-900",
    surface: "neutral-800",
    border: "neutral-700",
    text: {
      primary: "white",
      secondary: "neutral-400",
      muted: "neutral-500",
    },
    accent: "cyan-400",
    success: "green-400",
    warning: "yellow-400",
  },
  fonts: {
    mono: "font-mono",
    size: {
      xs: "text-xs",
      sm: "text-sm",
      base: "text-base",
      lg: "text-lg",
      xl: "text-xl",
      "2xl": "text-2xl",
      "3xl": "text-3xl",
    },
  },
  spacing: {
    section: "space-y-8",
    component: "space-y-4",
    tight: "space-y-2",
  },
  effects: {
    glow: "shadow-lg shadow-orange-500/20",
    pulse: "animate-pulse",
    transition: "transition-all duration-300",
  },
} as const
