// 상세 글의 HTML을 새 디자인에 맞게 나눕니다.
export function splitArticle(source: string) {
  // 이미지만 있는 문단을 화면 묶음으로 바꿉니다. 같은 줄의 이미지는 비율에 맞춰 높이가 같아집니다.
  const html = source.replace(
    /<p>((?:\s*<img[^>]*>\s*)+)<\/p>/g,
    (_, group: string) => {
      const images = group.match(/<img[^>]*>/g)!.map((tag) => {
        const ratio = Number(tag.match(/\bwidth="(\d+)"/)?.[1]) / Number(tag.match(/\bheight="(\d+)"/)?.[1]);
        return { tag, ratio: ratio || 1 };
      });
      const kind = images.length === 1 ? 'single' : images.every(({ ratio }) => ratio < 0.7) ? 'phones' : 'mixed';
      const items = images.map(({ tag, ratio }) => `<div style="flex:${ratio.toFixed(3)} 1 0">${tag}</div>`);
      return `<div class="shots shots-${kind}">${items.join('')}</div>`;
    },
  );
  const start = html.indexOf('<h2');
  const intro = start < 0 ? html : html.slice(0, start);
  const sections = start < 0 ? [] : html.slice(start).split(/(?=<h2)/);
  const parts = sections.map((section) => {
    const end = section.indexOf('</h2>') + 5;
    return { heading: section.slice(0, end), body: section.slice(end) };
  });
  return { intro: intro.trim(), parts };
}
