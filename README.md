# portfolio_jongsu

## 한종수 웹 퍼블리셔 포트폴리오

채용용 포트폴리오입니다. Astro로 홈과 건국대학교 글로컬캠퍼스 프로젝트 상세를 정적 HTML로 빌드합니다.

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
| 홈 소개, 실무 경험, 대표 프로젝트 목록 | [`src/pages/index.astro`](src/pages/index.astro) |
| 건국대학교 글로컬캠퍼스 프로젝트 글 | [`src/pages/projects/konkuk-glocal.md`](src/pages/projects/konkuk-glocal.md) |
| 프로젝트 상세 공통 구조 | [`src/layouts/ProjectLayout.astro`](src/layouts/ProjectLayout.astro) |
| 공통 헤더와 푸터 | [`src/layouts/SiteLayout.astro`](src/layouts/SiteLayout.astro) |
| 색, 글자, 간격, 반응형 스타일 | [`src/styles/site.css`](src/styles/site.css) |

상세 페이지를 추가할 때는 기존 Markdown 파일을 `src/pages/projects/`에 새 이름으로 복사합니다. 상단의 `layout`은 그대로 두고 `title`, `description`, `##` 본문을 수정합니다. 파일명이 상세 주소의 마지막 경로가 됩니다. 공개할 상세 글이 준비되면 홈의 해당 프로젝트 제목에 링크를 연결합니다.

Astro 파일의 내부 링크는 `import.meta.env.BASE_URL`에서 시작합니다. `public/images/`에 이미지가 있다면 Astro에서 `src={import.meta.env.BASE_URL + 'images/example.png'}`처럼 연결합니다. 상세 Markdown의 이미지는 글 옆에 두고 `![화면을 설명하는 대체 텍스트](./example.png)`처럼 상대 경로로 참조하면 Astro가 빌드 시 배포 경로를 적용합니다. [Astro 이미지 문서](https://docs.astro.build/en/guides/images/)

## Hero 작업 공간 에셋

작업 공간과 로봇은 첨부 이미지의 클레이 질감을 참고해 ImageGen으로 새로 제작했습니다. 코드 및 UI 화면은 연출 이미지입니다. HTML 링크의 위치는 `src/components/WorkspaceHero.astro`와 `src/styles/workspace-hero.css`에서 수정합니다.

| 에셋 | 경로와 규격 | 용도 |
| --- | --- | --- |
| 작업 공간 | `public/images/workspace/studio-1440.webp` (1440×960), `studio-760.webp` (760×507) | 캐릭터, 듀얼 모니터, 책상, 의자, 키보드, 마우스, 책, 노트, 메모 보드와 식물 |
| 로봇 | `public/images/workspace/robot.webp` (너비 320px, 알파 채널) | 작업 공간 위에서 별도의 깊이로 움직이는 층 |
| 실시간 3D용 장면 | `public/models/workspace.glb` (향후 제작 경로) | 캐릭터, 듀얼 모니터, 책상과 의자, 입력 기기, 로봇, 책과 노트, 보드와 식물 |
| 실시간 3D용 화면 텍스처 | `public/models/textures/code-screen.webp`, `design-screen.webp` (향후 제작 경로, 각 1024×512 권장) | HTML·CSS·JS 코드와 디자인 시안 |

실시간 3D 단계에서는 glTF 2.0 GLB에 미터 단위를 적용하고, 클릭 대상 노드를 `character`, `monitor-code`, `monitor-design`, `memo-board`, `robot`으로 구분합니다. 모바일용 GLB는 파일 3MB 이내와 최대 1024px 텍스처를 목표로 합니다. 코드에는 GLB를 가리키는 요청이 없으며, WebP가 표시와 대체 화면을 담당합니다. AI 자동화 링크는 실제 소개 자료를 추가할 때 연결합니다.

사용한 이미지 생성 프롬프트 요약

- 작업 공간: 아이보리 배경의 클레이 스타일 작업 공간, 남성 웹 퍼블리셔, 코드와 UI 디자인 듀얼 모니터, 네이비·오렌지 포인트.
- 로봇: 네이비 화면과 오렌지 안테나를 가진 크림색 클레이 로봇, 투명 배경.

## GitHub Pages 설정

1. 현재 설정은 `whdtn9507/portfolio_jongsu`와 예상 주소 `https://whdtn9507.github.io/portfolio_jongsu/`를 기준으로 합니다. 다른 저장소로 옮길 때는 `astro.config.mjs`의 `site`를 `https://<소유자>.github.io`, `base`를 `/<저장소명>/`에 맞춥니다.
2. 저장소의 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다.
3. 추후 소스와 `package-lock.json`, `.github/workflows/deploy.yml`을 `main`에 반영합니다. 워크플로가 `npm ci`와 `npm run build`를 실행하고 `dist/`를 Pages에 배포합니다. **Actions** 탭에서 실행 결과와 배포 주소를 확인합니다. `main`의 워크플로는 수동으로도 실행할 수 있습니다.

공식 문서 [Astro의 GitHub Pages 배포](https://docs.astro.build/en/guides/deploy/github/) · [GitHub Pages 게시 소스 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 상세 글을 보강할 때 필요한 자료

- 건국대학교 글로컬캠퍼스 홈페이지 재구축의 작업 기간, 맡았던 화면 목록과 범위, 실제 검수 브라우저와 표시 차이를 수정한 사례
- 공개가 허용된 PC·모바일 스크린샷과 각 화면의 설명
- 기술이나 성과를 추가할 경우 실제 사용 내역과 수치의 근거
- 향후 LG전자 멤버십 앱 운영과 MOODY의 상세 글에 담을 담당 범위. MOODY는 본인이 맡은 일과 팀의 공동 작업을 구분할 수 있는 자료
