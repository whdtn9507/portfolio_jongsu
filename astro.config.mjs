import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://whdtn9507.github.io',
  base: '/portfolio_jongsu/',
  trailingSlash: 'always',
  output: 'static',
  // 예전 전체 프로젝트 목록 주소는 홈의 프로젝트 섹션으로 보냅니다.
  redirects: { '/projects': '/portfolio_jongsu/#projects' },
});
