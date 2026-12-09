import type { MarkdownInstance } from 'astro';

interface ProjectFrontmatter {
  title: string;
  description: string;
  category: string;
  group?: string;
  period?: string;
}

export const projectGroups = [
  { id: 'web', label: '웹 퍼블리싱' },
  { id: 'ux', label: 'UX/UI 디자인' },
  { id: 'ops', label: '업무 개선' },
  { id: 'design', label: '그래픽 작업' },
  { id: 'other', label: '기타' },
];

const order = [
  'lg-membership', 'konkuk-glocal', 'animals', 'moody', 'incheon-easy', 'cheer-now',
  'marvel', 'product-ui', 'cgv', 'bvb-history', 'chainit', 'flame-fighters',
  'support-bot', 'e-contract', 'graphic-gallery', 'illustrator-gallery', 'previous-portfolio',
];

const groups = new Set(projectGroups.map(({ id }) => id));
const rank = new Map(order.map((slug, index) => [slug, index]));
const pages = import.meta.glob<MarkdownInstance<ProjectFrontmatter>>('../pages/projects/*.md', { eager: true });

export function getProjects() {
  return Object.entries(pages).map(([file, { frontmatter }]) => {
    const slug = file.split('/').at(-1)!.slice(0, -3);
    const group = groups.has(frontmatter.group ?? '') ? frontmatter.group! : 'other';
    const years = [...new Set(frontmatter.period?.match(/20\d{2}/g) ?? [])];
    return {
      ...frontmatter,
      slug,
      group,
      year: years.join('–'),
      href: `${import.meta.env.BASE_URL}projects/${slug}/`,
    };
  }).sort((a, b) => (rank.get(a.slug) ?? order.length) - (rank.get(b.slug) ?? order.length)
    || a.title.localeCompare(b.title, 'ko'));
}

export const selectedSlugs = new Set(['lg-membership', 'konkuk-glocal']);
