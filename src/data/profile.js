export const profile = {
  name: 'Heri Susilo',
  initials: 'HS',
  email: {
    address: 'heri.susilo0607@gmail.com',
    subjectKey: 'email.subject',
  },
  contacts: [
    {
      id: 'github',
      labelKey: 'contact.github',
      href: 'https://github.com/herii9',
      apiUrl: 'https://api.github.com/users/herii9',
      icon: 'github',
      external: true,
    },
    {
      id: 'instagram',
      labelKey: 'contact.instagram',
      href: 'https://instagram.com/heri_6819',
      count: 326,
      icon: 'instagram',
      external: true,
    },
    {
      id: 'linkedin',
      labelKey: 'contact.linkedin',
      href: 'https://linkedin.com/in/heri-susilo',
      count: 49,
      icon: 'linkedin',
      external: true,
    },
  ],
  techStack: [
    { id: 'laravel', name: 'Laravel', glow: '#FF2D20' },
    { id: 'php', name: 'PHP', glow: '#777BB4' },
    { id: 'mysql', name: 'MySQL', glow: '#4479A1' },
    { id: 'kotlin', name: 'Kotlin', glow: '#7F52FF' },
    { id: 'react', name: 'React', glow: '#61DAFB' },
    { id: 'nodejs', name: 'Node.js', glow: '#339933' },
    { id: 'github', name: 'GitHub', glow: 'var(--text)' },
  ],
};
