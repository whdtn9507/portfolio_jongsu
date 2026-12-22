import type { ImageMetadata } from 'astro';

import lg from '../assets/projects/lg-membership.webp';
import konkuk from '../assets/projects/konkuk.webp';
import cheerExample from '../assets/projects/cheer-now-example.webp';
import product from '../assets/projects/product-ui.webp';
import flameExample from '../assets/projects/flame-fighters-example.webp';
import botExample from '../assets/projects/support-bot-example.webp';
import contractExample from '../assets/projects/e-contract-example.webp';
import fcInsight from '../assets/home/fc-insight.webp';
import animals from '../assets/projects/animals.webp';
import moody from '../assets/projects/moody-pick.webp';
import incheon from '../assets/projects/incheon-home.webp';
import marvel from '../assets/projects/marvel.webp';
import bvb from '../assets/projects/bvb-history.webp';
import previous from '../assets/projects/previous-portfolio.webp';
import cgv from '../assets/projects/cgv.webp';
import chainit from '../assets/projects/chainit.webp';
import graphic from '../assets/projects/photoshop-gallery.webp';
import illustrator from '../assets/projects/illustrator-gallery.webp';

export const previews: Record<string, { image: ImageMetadata; alt: string; example?: boolean; credit?: string }> = {
  'lg-membership': { image: lg, alt: 'LG전자 멤버십앱의 공개 소개 이미지', credit: '공개 앱 소개 이미지 · Uptodown' },
  'konkuk-glocal': { image: konkuk, alt: '건국대학교 글로컬캠퍼스 공식 홈페이지 화면' },
  'cheer-now': { image: cheerExample, alt: '스마트폰과 야구장 입장권, 야구공을 배치한 예시 이미지', example: true },
  'product-ui': { image: product, alt: 'NIKE 상품 이미지와 색상·사이즈 선택 요소가 있는 상품 상세 화면' },
  'flame-fighters': { image: flameExample, alt: '야구 모자, 경기장 배치와 일정표를 담은 예시 이미지', example: true },
  'support-bot': { image: botExample, alt: '말풍선과 안내 문서, 돋보기로 표현한 챗봇 점검 예시 이미지', example: true },
  'e-contract': { image: contractExample, alt: '문서와 체크리스트로 표현한 계약 대조 업무 예시 이미지', example: true },
  'fc-insight': { image: fcInsight, alt: 'FC INSIGHT 홈의 소개 문구와 포메이션 체험 화면' },
  animals: { image: animals, alt: 'ANIMALS 반응형 개선본의 데스크톱 홈' },
  moody: { image: moody, alt: 'MOODY의 모바일 무드 선택 화면' },
  'incheon-easy': { image: incheon, alt: '인천e지의 AI 여행 추천 홈 화면 개선안' },
  marvel: { image: marvel, alt: 'MARVEL 콘텐츠 사이트의 영화 포스터 목록' },
  'bvb-history': { image: bvb, alt: 'BVB History 홈페이지 상단 화면' },
  'previous-portfolio': { image: previous, alt: '이전 포트폴리오의 메인 화면' },
  cgv: { image: cgv, alt: '영화 콘텐츠를 배치한 CGV 개인 작업 화면' },
  chainit: { image: chainit, alt: 'CHAINIT 브랜드 소개 페이지 상단' },
  'graphic-gallery': { image: graphic, alt: 'Photoshop 그래픽 작업 갤러리 화면' },
  'illustrator-gallery': { image: illustrator, alt: 'Illustrator 작업 갤러리 화면' },
};
