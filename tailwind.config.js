/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      /**
       * Type: the v3 pairing from the product site (sumansourabh.com).
       *
       *   grotesk  Schibsted Grotesk — everything structural.
       *   mono     IBM Plex Mono — the tracked-out label.
       *
       * `display` and `ui` are the older names, still used across the case
       * studies. They now resolve to the same grotesk, so every page speaks
       * the one language without touching each call site.
       */
      fontFamily: {
        grotesk: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        display: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
        ui: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
      },

      /**
       * Type scale, named as in Figma. Figma reports letterSpacing as a
       * percentage of the font size; each value below is the computed px.
       */
      fontSize: {
        'v3-display': ['72px', { lineHeight: '1.02', letterSpacing: '-2.52px', fontWeight: '500' }],
        'v3-h1': ['56px', { lineHeight: '1.04', letterSpacing: '-1.68px', fontWeight: '500' }],
        'v3-h2': ['42px', { lineHeight: '1.08', letterSpacing: '-1.05px', fontWeight: '500' }],
        'v3-h3': ['24px', { lineHeight: '1.25', letterSpacing: '-0.24px', fontWeight: '600' }],
        'v3-h4': ['18px', { lineHeight: '1.35', letterSpacing: '0', fontWeight: '600' }],
        'v3-metric': ['44px', { lineHeight: '1', letterSpacing: '-1.54px', fontWeight: '500' }],
        'v3-body-l': ['19px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
        'v3-body': ['15px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
        'v3-body-s': ['14px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
        'v3-label': ['12px', { lineHeight: '1.4', letterSpacing: '0.48px', fontWeight: '500' }],
      },

      colors: {
        // v3 palette, verbatim from the Figma variables.
        'v3-text': '#0e0e10',
        'v3-text-2': '#56575c',
        'v3-text-3': '#6e6f74',
        'v3-paper': '#ffffff',
        'v3-sunk': '#f4f4f1',
        'v3-inverse': '#0e0e10',
        'v3-on-inverse': '#ededea',
        'v3-on-inverse-muted': '#a3a3a9',
        'v3-border': '#e4e4e0',
        'v3-border-strong': '#0e0e10',
        'v3-border-inverse': '#2a2a2e',

        // The one accent. `redline` is the pure fill; `redline-text` the
        // darkened cut for type on paper (#ff4d00 is only ~2.6:1 on white);
        // `redline-on-dark` the lifted cut for the inverse band.
        'v3-redline': '#ff4d00',
        'v3-redline-text': '#d63f00',
        'v3-redline-on-dark': '#ff6a2b',

        // Older semantic names, remapped onto the v3 palette so the long-form
        // case studies inherit the new language without a rewrite.
        surface: '#ffffff',
        'surface-2': '#f4f4f1',
        'surface-3': '#ecece7',
        cream: '#f4f4f1',

        ink: '#0e0e10',
        'ink-soft': '#26262a',
        'ink-muted': '#56575c',
        'ink-faint': '#6e6f74',
        'ink-ghost': '#6e6f74',

        line: '#e4e4e0',
        'line-soft': '#efefeb',
        'line-strong': '#b8b8b3',

        // Was brand lime. Now the redline: tints of it (`bg-accent/15`) read as
        // a warm wash, and `accent-ink` is the AA-safe text cut.
        accent: '#ff4d00',
        'accent-ink': '#d63f00',
      },
      animation: {
        'infinite-scroll': 'infinite-scroll 35s linear infinite',
      },
      keyframes: {
        'infinite-scroll': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}
