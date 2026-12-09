---
layout: ../../layouts/ProjectLayout.astro
title: ANIMALS
description: 동물 보호와 진로 안내를 연결하는 개인 웹사이트에서 스크롤, 반응형 화면, 키보드 조작을 개선했습니다.
category: 개인 · 기획·디자인·웹 퍼블리싱
group: web
source: https://jongsu.framer.website/work/animals
---

## 어떤 문제를 개선했는지

섹션마다 화면 높이를 고정하고 스크롤 스냅을 써서, 모바일에서 글을 읽다가 다음 섹션으로 넘어가기가 쉬웠습니다. 스냅과 높이 고정을 제거하고 화면 폭에 맞춰 카드, 메뉴, 진로 안내 페이지가 재배치되도록 수정했습니다.

![ANIMALS 반응형 수정본의 데스크톱 홈 화면](../../assets/projects/animals.webp) ![ANIMALS 반응형 수정본의 모바일 홈 화면](../../assets/projects/animals-mobile.webp)

## 메뉴·탭·팝업 구현

모바일 메뉴는 Escape나 바깥 영역을 눌러 닫을 수 있게 했습니다. 탭은 방향키와 Home·End로 이동하고, 팝업을 닫으면 열었던 요소로 포커스가 돌아갑니다. 슬라이드는 수동으로 전환하도록 바꾸고 jQuery와 Slick 의존성을 제거했습니다.

## 개선본과 공개 사이트

이 페이지에 첨부한 화면은 Framer에 게시된 검토용 반응형 개선본입니다. 원본 포트폴리오는 이 버전을 미병합 PR로 안내합니다. [공개 웹사이트 보기](https://whdtn9507.github.io/port/08/) · [개선 PR 확인](https://github.com/whdtn9507/port/pull/3)
