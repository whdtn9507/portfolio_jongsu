---
title: ANIMALS
description: 동물 보호와 진로 안내를 연결하는 개인 웹사이트에서 스크롤, 반응형 화면, 키보드 조작을 개선했습니다.
category: 개인 · 기획·디자인·웹 퍼블리싱
group: web
source: https://jongsu.framer.website/work/animals
---

## 어떤 문제를 개선했는지

섹션마다 화면 높이를 고정하고 스크롤 스냅을 써서, 모바일에서 글을 읽다가 다음 섹션으로 넘어가기가 쉬웠습니다. 스냅과 높이 고정을 제거하고 화면 폭에 맞춰 카드, 메뉴, 진로 안내 페이지가 재배치되도록 수정했습니다.

![ANIMALS 데스크톱 홈 화면](../../assets/projects/animals.webp) ![ANIMALS 모바일 천연기념물 소개 화면](../../assets/projects/animals-mobile.webp)

## 메뉴와 동물 카드 구현

모바일 메뉴는 Escape나 바깥 영역을 눌러 닫을 수 있게 했습니다. 천연기념물 카드는 마우스, 터치, 키보드로 모두 열 수 있고 한 번에 한 장만 펼쳐집니다. Escape를 누르면 닫히고, 닫힌 설명은 화면 낭독기에서도 읽지 않습니다. 슬라이드는 수동으로 전환하도록 바꾸고 jQuery와 Slick 의존성을 제거했습니다.

## 공개한 결과

고친 화면을 공개 중인 웹사이트에 반영했습니다. 무엇을 어떻게 바꿨는지는 GitHub에서 볼 수 있습니다.

[웹사이트 보기](https://whdtn9507.github.io/port/08/) · [반응형 개선 코드](https://github.com/whdtn9507/port/pull/3) · [카드·가독성 개선 코드](https://github.com/whdtn9507/port/commit/9f5d3a23aaa2a488585807b15e9977fe4ce7f990)
