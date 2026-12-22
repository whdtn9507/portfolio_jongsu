// 홈에서 연결하는 상세 페이지 목록입니다. 순서는 홈에 나오는 순서와 같고, 이전·다음 링크에도 쓰입니다.
// 여기에 없는 글도 src/content/projects에 있으면 /projects/파일명/ 주소로 열립니다.
export const home = import.meta.env.BASE_URL;
export const projectUrl = (slug: string) => `${home}projects/${slug}/`;

export const sections = {
  career: '실무 경력',
  projects: '프로젝트',
  education: '교육·인턴',
};

export const listedProjects: { slug: string; section: keyof typeof sections; skills?: string }[] = [
  { slug: 'konkuk-glocal', section: 'career', skills: 'HTML, CSS, JavaScript' },
  { slug: 'lg-membership', section: 'career', skills: 'HTML, CSS, JavaScript, jQuery' },
  { slug: 'fc-insight', section: 'projects', skills: 'HTML, CSS, JavaScript' },
  { slug: 'animals', section: 'projects' },
  { slug: 'moody', section: 'projects' },
  { slug: 'incheon-easy', section: 'projects' },
  { slug: 'support-bot', section: 'education' },
  { slug: 'e-contract', section: 'education' },
];
