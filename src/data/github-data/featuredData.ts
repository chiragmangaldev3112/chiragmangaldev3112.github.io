import {PortfolioItem} from '../dataDef';

const defaultImageUrl = 'https://octodex.github.com/images/droidtocat.png';

/**
 * Projects that cannot be pinned on GitHub (the code is private) and
 * open-source projects the owner contributes to rather than owns.
 * Only public facts belong here.
 */
export const featuredItems: PortfolioItem[] = [
  {
    title: 'Triazz',
    description:
      'Self-hosted AI teammate for your inbox, team chat, tasks and code. Drafts replies in your voice, and nothing sends without your say. Runs on your own server.',
    siteUrl: 'https://www.triazz.com/',
    image: 'https://www.triazz.com/assets/screenshots/hero-1440.webp',
    tags: ['self-hosted', 'ai-assistant', 'claude-code'],
  },
  {
    title: 'Contributor: NVIDIA/SkillSpector',
    description:
      'Security scanner for AI agent skills. Merged: call-scoped OSV reachability, a langgraph security bump and Ruby/Go upload detection. Further detection fixes are under review.',
    githubUrl: 'https://github.com/NVIDIA/SkillSpector/pulls?q=author%3Achiragmangaldev3112',
    image: defaultImageUrl,
    tags: ['open-source', 'security', 'python'],
  },
  {
    title: 'Contributor: NVIDIA/gontainer',
    description:
      'Dependency injection container for Go. Merged: a circular dependency error when a factory resolves itself, and rejecting variadic factories, entrypoints and invoked functions.',
    githubUrl: 'https://github.com/NVIDIA/gontainer/pulls?q=author%3Achiragmangaldev3112',
    image: defaultImageUrl,
    tags: ['open-source', 'go'],
  },
];
