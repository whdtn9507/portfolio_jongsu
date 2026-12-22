# portfolio_jongsu

## 한종수 웹 퍼블리셔 포트폴리오

채용용 포트폴리오입니다. Astro로 홈과 프로젝트 상세 18개를 정적 HTML로 빌드합니다. 홈은 첫 화면, 소개, 실무 경력, 프로젝트, 교육·인턴, 채용 문의로 구성됩니다.

## 로컬 실행

Node.js 24를 기준으로 합니다. 저장소 루트에서 실행합니다.

```sh
npm ci
npm run dev
```

브라우저에서 `http://localhost:4321/portfolio_jongsu/`를 엽니다. 개발 서버에서 파일을 수정하면 변경 내용을 바로 확인할 수 있습니다.

```sh
npm run build
npm run preview
```

`dist/`에 생성된 결과를 미리보기 서버의 `http://localhost:4321/portfolio_jongsu/`에서 확인합니다. `astro.config.mjs`의 `base`를 바꾸면 로컬 주소도 함께 바뀝니다.

## 콘텐츠 수정

| 수정 대상 | 파일 |
| --- | --- |
| 홈 문구, 경력, 프로젝트, 교육, 자격증, 이메일 | [`src/pages/index.astro`](src/pages/index.astro) |
| 글자 크기 (PC·휴대폰) | [`src/styles/main.css`](src/styles/main.css) 맨 위의 `--text-` 변수 |
| 첫 화면의 노트북·태블릿·휴대폰 화면 | [`src/components/DeviceShowcase.astro`](src/components/DeviceShowcase.astro) |
| 프로젝트 상세 글 | [`src/content/projects/`](src/content/projects/) |
| 상세 페이지 순서와 사용 기술 | [`src/data/projects.ts`](src/data/projects.ts) |
| 상세 페이지 구조 | [`src/pages/projects/[slug].astro`](src/pages/projects/%5Bslug%5D.astro) |
| 공통 헤더, 푸터, 공유 정보 | [`src/layouts/PageLayout.astro`](src/layouts/PageLayout.astro) |
| 전체 스타일 | [`src/styles/main.css`](src/styles/main.css) |

자격증은 `src/pages/index.astro`의 `certificates`에 `{ title: '자격증 이름', period: '2024.05' }` 형식으로 추가합니다. 비어 있으면 홈에 표시되지 않습니다.

상세 글을 추가할 때는 `src/content/projects/`의 Markdown 파일을 새 이름으로 복사해 `title`, `description`, `##` 본문을 수정합니다. 파일명이 상세 주소의 마지막 경로가 됩니다. 홈과 이전·다음 링크에 넣으려면 `src/data/projects.ts`와 `src/pages/index.astro`에도 추가합니다. 목록에 없는 글은 주소로만 열립니다.

글에 넣는 이미지는 `src/assets/projects/`에 두고 `../../assets/projects/파일명.webp`로 연결합니다. 한 줄에 휴대폰 화면 두 장을 적으면 나란히 표시됩니다. 예전 목록 주소 `/projects/`는 홈의 프로젝트 섹션으로 이동합니다.

## Framer에서 옮긴 콘텐츠

- [홈](https://jongsu.framer.website/)과 [이력서](https://jongsu.framer.website/resume)를 바탕으로 실무 경력과 인턴 경험을 정리했습니다.
- Framer 사이트맵에 공개된 프로젝트 17개의 글을 옮겼고, 홈에는 대표 작업만 연결했습니다. 각 글의 `source`에 원본 주소를 적었으며, 공개 데모와 소스가 있는 작업은 상세에서 바로 열 수 있습니다.
- 건국대 메인 화면은 Framer에 게시된 사용자 제공 화면입니다. ANIMALS 이미지는 2026년 12월에 새로 디자인한 화면이고, MOODY 앱 목업은 4인 팀의 공동 산출물입니다. 이미지는 `src/assets/projects/`에 WebP로 보관합니다.
- LG전자 이미지는 Framer 원본에 게시된 Uptodown 제공 공개 소개 화면입니다. 인턴 업무의 내부 화면은 사이트에 포함하지 않았습니다. 환류 효과나 접근성 인증 등 원문에서 확인되지 않는 성과는 추가하지 않습니다.

## 이전 디자인

WORKROOM 디자인에서 쓰던 파일(`SiteLayout`, `ProjectLayout`, `WorkspaceHero`, `WorkroomArchive`, `public/images/workspace/` 등)은 저장소에 남아 있지만 지금 페이지에서는 사용하지 않습니다.

## 경력 내용의 출처

Notion의 `종수 | Career Portfolio`와 샌드박스네트워크 업무 기록을 바탕으로 경력과 역량을 정리했습니다. 인턴 사례에는 경영지원봇 운영 점검, 전자계약 수신·대조 흐름 분석과 가이드 작성 범위를 담았습니다. 사내 원본 링크·계약 정보·운영 수치는 공개 페이지에 포함하지 않습니다.

홈의 채용 문의 이메일은 `src/pages/index.astro`의 `contactEmail`을 수정하면 됩니다. 링크를 공유할 때 보이는 이미지는 `src/data/project-previews.ts`에 등록하며, 등록하지 않은 페이지는 `public/images/share-default.jpg`를 사용합니다.

## GitHub Pages 설정

1. 현재 설정은 `whdtn9507/portfolio_jongsu`와 예상 주소 `https://whdtn9507.github.io/portfolio_jongsu/`를 기준으로 합니다. 다른 저장소로 옮길 때는 `astro.config.mjs`의 `site`를 `https://<소유자>.github.io`, `base`를 `/<저장소명>/`에 맞춥니다.
2. 저장소의 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다.
3. 추후 소스와 `package-lock.json`, `.github/workflows/deploy.yml`을 `main`에 반영합니다. 워크플로가 `npm ci`와 `npm run build`를 실행하고 `dist/`를 Pages에 배포합니다. **Actions** 탭에서 실행 결과와 배포 주소를 확인합니다. `main`의 워크플로는 수동으로도 실행할 수 있습니다.

공식 문서 [Astro의 GitHub Pages 배포](https://docs.astro.build/en/guides/deploy/github/) · [GitHub Pages 게시 소스 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 상세 글을 보강할 때 필요한 자료

- 건국대학교 글로컬캠퍼스 홈페이지 재구축의 작업 기간, 맡았던 화면 목록과 범위, 실제 검수 브라우저와 표시 차이를 수정한 사례
- 건국대 공식 메인 화면 외에 추가로 공개할 수 있는 실무 화면과 각 화면의 설명
- 기술이나 성과를 추가할 경우 실제 사용 내역과 수치의 근거
- LG전자 운영 화면 중 공개가 허용된 예시와 MOODY의 후속 사용자 검증 자료
