export const SITE = {
  name: 'Dario Vogogna',
  handle: 'akyrey',
  title: 'Dario Vogogna · backend lead and maker of small tools',
  description:
    'Dario Vogogna leads the backend team at Skiperformance in Turin, and builds desktop apps, self-hosted tools and editor plugins on the side.',
  email: 'dario.vogogna@proton.me',
  sourceUrl: 'https://github.com/akyrey/akyrey-website',
} as const;

export const NAV = [
  { href: '/work', label: 'work' },
  { href: '/about', label: 'about' },
  { href: '/uses', label: 'uses' },
  { href: '/now', label: 'now' },
] as const;

export const SOCIALS = [
  { label: 'GitHub', handle: '@akyrey', href: 'https://github.com/akyrey' },
  {
    label: 'LinkedIn',
    handle: 'dario-vogogna',
    href: 'https://www.linkedin.com/in/dario-vogogna',
  },
  { label: 'X', handle: '@akyrey90', href: 'https://x.com/akyrey90' },
  {
    label: 'Email',
    handle: 'dario.vogogna@proton.me',
    href: 'mailto:dario.vogogna@proton.me',
  },
] as const;

/** Update this together with src/pages/now.astro. */
export const NOW_UPDATED = '2026-12-20';
