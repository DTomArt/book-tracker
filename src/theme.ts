export const theme = {
  colors: {
    background: "#f1f5f9",
    surface: "white",
    sidebarBackground: "#1e293b",
    focusOnLight: "#1e293b",
    focusOnDark: "#f1f5f9",
    sidebarHover: "#334155",
    sidebarText: "#cbd5e1",
    sidebarTextActive: "white",
    rating: "#facc15",
    overlay: "rgba(0, 0, 0, 0.75)",
    backdrop: "rgba(15, 23, 42, 0.5)",
    border: "#64748b",
    coverPlaceholder: "#334155",
    text: "#1e293b",
    textMuted: "#475569",
  },
  radii: {
    small: "4px",
    medium: "8px",
    large: "20px",
    pill: "9999px",
  },
  shadows: {
    card: "0 14px 20px rgba(0, 0, 0, 0.6)",
    dialog: "0 20px 40px rgba(0, 0, 0, 0.25)",
  },
  fonts: {
    body: "system-ui, sans-serif",
  },
} as const;
