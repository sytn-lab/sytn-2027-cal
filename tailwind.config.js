/** @type {import('tailwindcss').Config} */
// Maps design tokens (defined as RGB triplets in index.html :root) to Tailwind
// color utilities. The <alpha-value> placeholder lets opacity modifiers work:
//   bg-temple-maroon      -> rgb(var(--temple-maroon) / 1)
//   bg-temple-maroon/95   -> rgb(var(--temple-maroon) / 0.95)
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        // Brand
        'temple-maroon': token('temple-maroon'),
        'maroon-rich': token('maroon-rich'),
        'maroon-dark': token('maroon-dark'),
        'maroon-deepest': token('maroon-deepest'),
        'maroon-hover': token('maroon-hover'),
        'maroon-ink': token('maroon-ink'),
        'royal-gold': token('royal-gold'),
        'gold-royal': token('gold-royal'),
        'gold-pale': token('gold-pale'),
        'gold-border': token('gold-border'),
        'gold-text': token('gold-text'),
        'gold-pale-text': token('gold-pale-text'),
        // Surfaces
        'old-parchment': token('old-parchment'),
        'card-cream': token('card-cream'),
        'cream-bg': token('cream-bg'),
        'cream-text': token('cream-text'),
        // Text
        'ink-charcoal': token('ink-charcoal'),
        'pill-text-dark': token('pill-text-dark'),
        'text-brown': token('text-brown'),
        'text-brown-dark': token('text-brown-dark'),
        // Borders
        'tan-border': token('tan-border'),
        'tan-border-light': token('tan-border-light'),
        'regular-row-border': token('regular-row-border'),
        // Day types — holiday
        'holiday-red': token('holiday-red'),
        'holiday-red-dark': token('holiday-red-dark'),
        'holiday-border': token('holiday-border'),
        'holiday-row-bg': token('holiday-row-bg'),
        // Day types — sabbath
        'sabbath-amber': token('sabbath-amber'),
        'sabbath-amber-dark': token('sabbath-amber-dark'),
        'sabbath-border': token('sabbath-border'),
        'sabbath-text': token('sabbath-text'),
        'sabbath-row-border': token('sabbath-row-border'),
        // Day types — weekend
        'weekend-bg': token('weekend-bg'),
        'weekend-border': token('weekend-border'),
        'weekend-text': token('weekend-text'),
        // Misc
        'danger-red': token('danger-red'),
        'white': token('white'),
      },
    },
  },
};
