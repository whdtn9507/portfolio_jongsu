import $ from 'jquery/slim';

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

function setupArchive() {
  const $archive = $('[data-project-archive]');
  const $preview = $archive.find('[data-archive-preview]');
  const $image = $preview.find('[data-preview-image]');
  const image = $image.get(0);
  if (!$archive.length || !image) return;

  const $fallback = $preview.find('[data-preview-fallback]');
  const $title = $preview.find('[data-preview-title]');
  const $description = $preview.find('[data-preview-description]');
  const $note = $preview.find('[data-preview-note]');
  const $rows = $archive.find('[data-project-group]');
  const $links = $archive.find('[data-archive-link]');
  const $controls = $archive.find('[data-archive-filters]');
  const $status = $archive.find('[data-archive-status]');
  let active;
  let imageMotion;

  function showFallback() {
    $image.prop('hidden', true);
    $fallback.prop('hidden', false);
  }

  function showPreview(link) {
    if (!link || link === active) return;
    const data = link.dataset;
    active = link;
    $links.removeClass('is-active');
    $(link).addClass('is-active');
    $title.text(data.title);
    $description.text(data.description);
    $note.text(data.previewNote ?? "").prop("hidden", !data.previewNote);
    $preview.attr('data-portrait', data.previewPortrait);
    imageMotion?.cancel();

    if (!data.previewSrc) {
      $image.removeAttr('src width height').attr('alt', '');
      showFallback();
      return;
    }

    $image.attr({ alt: data.previewAlt, width: data.previewWidth, height: data.previewHeight })
      .prop('hidden', false);
    $fallback.prop('hidden', true);
    if ($image.attr('src') !== data.previewSrc) $image.attr('src', data.previewSrc);
    if (image.complete && !image.naturalWidth) showFallback();
  }

  $image.on('error.archive', showFallback).on('load.archive', () => {
    if (!motion.matches && !image.hidden && image.animate) {
      imageMotion = image.animate([{ opacity: 0.72 }, { opacity: 1 }], { duration: 170, easing: 'ease-out' });
    }
  });

  $archive.on('focusin.archive mouseenter.archive', '[data-archive-link]', function () {
    showPreview(this);
  });

  $controls.on('click.archive', '[data-filter]', function () {
    const group = this.dataset.filter;
    $controls.find('[data-filter]').attr('aria-pressed', 'false');
    $(this).attr('aria-pressed', 'true');
    $rows.each(function () {
      this.hidden = group !== 'all' && this.dataset.projectGroup !== group;
    });

    const visible = $rows.filter((_, row) => !row.hidden);
    $status.text(`${visible.length}개 프로젝트 표시`);
    showPreview(visible.first().find('[data-archive-link]').get(0));
  });

  showPreview($links.get(0));
  $controls.prop('hidden', false);
}

function setupSectionNavigation() {
  const $links = $('.site-header [data-section-link]');
  const sections = [
    ['projects', 'projects'], ['about', 'about'],
    ['experience', 'about'], ['contact', 'contact'],
  ].map(([id, link]) => ({ section: document.getElementById(id), link }))
    .filter(({ section }) => section);
  if (!sections.length) return;

  let frame = null;
  let active = null;
  function update() {
    frame = null;
    const limit = Math.min(window.innerHeight * 0.35, 220);
    let name = null;
    for (const { section, link } of sections) {
      if (section.getBoundingClientRect().top <= limit) name = link;
    }

    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) name = 'contact';
    if (name === active) return;
    active = name;
    $links.removeAttr('aria-current').filter((_, link) => link.dataset.sectionLink === name)
      .attr('aria-current', 'location');
  }

  $(window).on('scroll.workroom resize.workroom hashchange.workroom', () => {
    if (frame === null) frame = requestAnimationFrame(update);
  });
  update();
}

function setupImageReveal() {
  if (!('IntersectionObserver' in window)) return;
  const images = document.querySelectorAll('.workroom-detail .project-prose img');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!motion.matches && !entry.target.matches(':focus-within')) entry.target.classList.add('workroom-image-enter');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.15 });
  for (const image of images) observer.observe(image);
}

setupArchive();
setupSectionNavigation();
setupImageReveal();
