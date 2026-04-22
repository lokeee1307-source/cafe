@import 'tailwindcss';
@import 'tw-animate-css';

@custom-variant dark (&:is(.dark *));

:root {
  /* Cream & warm base */
  --background: oklch(0.97 0.018 85);
  --foreground: oklch(0.22 0.03 60);

  --card: oklch(0.99 0.012 85);
  --card-foreground: oklch(0.22 0.03 60);

  --popover: oklch(0.99 0.012 85);
  --popover-foreground: oklch(0.22 0.03 60);

  /* Deep forest green (brand) */
  --primary: oklch(0.34 0.06 155);
  --primary-foreground: oklch(0.97 0.018 85);

  /* Warm beige secondary */
  --secondary: oklch(0.93 0.03 80);
  --secondary-foreground: oklch(0.28 0.04 60);

  --muted: oklch(0.94 0.022 85);
  --muted-foreground: oklch(0.46 0.03 70);

  /* Terracotta / spiced orange accent */
  --accent: oklch(0.68 0.17 48);
  --accent-foreground: oklch(0.99 0.012 85);

  --destructive: oklch(0.58 0.24 27);
  --destructive-foreground: oklch(0.98 0.01 85);

  --border: oklch(0.88 0.02 80);
  --input: oklch(0.9 0.02 80);
  --ring: oklch(0.68 0.17 48);

  --chart-1: oklch(0.68 0.17 48);
  --chart-2: oklch(0.34 0.06 155);
  --chart-3: oklch(0.82 0.14 85);
  --chart-4: oklch(0.55 0.12 155);
  --chart-5: oklch(0.45 0.15 35);

  --radius: 0.875rem;

  --sidebar: oklch(0.97 0.018 85);
  --sidebar-foreground: oklch(0.22 0.03 60);
  --sidebar-primary: oklch(0.34 0.06 155);
  --sidebar-primary-foreground: oklch(0.97 0.018 85);
  --sidebar-accent: oklch(0.93 0.03 80);
  --sidebar-accent-foreground: oklch(0.28 0.04 60);
  --sidebar-border: oklch(0.88 0.02 80);
  --sidebar-ring: oklch(0.68 0.17 48);
}

.dark {
  --background: oklch(0.18 0.02 60);
  --foreground: oklch(0.96 0.02 85);
  --card: oklch(0.22 0.02 60);
  --card-foreground: oklch(0.96 0.02 85);
  --popover: oklch(0.22 0.02 60);
  --popover-foreground: oklch(0.96 0.02 85);
  --primary: oklch(0.55 0.1 155);
  --primary-foreground: oklch(0.12 0.02 60);
  --secondary: oklch(0.28 0.03 60);
  --secondary-foreground: oklch(0.96 0.02 85);
  --muted: oklch(0.28 0.03 60);
  --muted-foreground: oklch(0.72 0.03 80);
  --accent: oklch(0.72 0.17 48);
  --accent-foreground: oklch(0.12 0.02 60);
  --destructive: oklch(0.55 0.22 27);
  --destructive-foreground: oklch(0.96 0.02 85);
  --border: oklch(0.32 0.03 60);
  --input: oklch(0.32 0.03 60);
  --ring: oklch(0.72 0.17 48);
}

@theme inline {
  --font-sans: var(--font-sans-custom), 'DM Sans', system-ui, sans-serif;
  --font-serif: var(--font-serif-custom), 'Playfair Display', Georgia, serif;
  --font-mono: 'ui-monospace', 'SFMono-Regular', monospace;

  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  html {
    scroll-behavior: smooth;
  }
  body {
    @apply bg-background text-foreground;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
  .text-pretty {
    text-wrap: pretty;
  }

  /* Subtle marquee */
  @keyframes marquee {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
  .animate-marquee {
    animation: marquee 40s linear infinite;
  }

  @keyframes float-slow {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
  }
  .animate-float-slow {
    animation: float-slow 6s ease-in-out infinite;
  }

  @keyframes fade-up {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-up {
    animation: fade-up 0.8s ease-out both;
  }
}
