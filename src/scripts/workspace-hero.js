import $ from 'jquery/slim';

const $hero = $('[data-workspace-hero]');
const hero = $hero.get(0);
const $art = $hero.find('[data-workspace-art]');
const art = $art.get(0);
const $image = $art.find('.workspace-image');
const image = $image.get(0);

if (hero && art && image) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const precisePointer = window.matchMedia('(min-width: 48.0625rem) and (hover: hover) and (pointer: fine)');
  const transforms = ['--scene-x', '--scene-y', '--scene-scale', '--robot-x', '--robot-y', '--stage-scale', '--copy-y'];
  let isVisible = true;
  let frame = null;
  let pointer = null;
  let imageFailed = false;

  function clearMotion() {
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null;
    pointer = null;
    transforms.forEach((property) => hero.style.removeProperty(property));
  }

  function updateMotion() {
    frame = null;
    const box = hero.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, -box.top / box.height));
    const x = pointer?.x ?? 0;
    const y = pointer?.y ?? 0;

    hero.style.setProperty('--scene-x', `${x * 6}px`);
    hero.style.setProperty('--scene-y', `${y * 5}px`);
    hero.style.setProperty('--scene-scale', pointer ? '1.025' : '1');
    hero.style.setProperty('--robot-x', `${x * 13}px`);
    hero.style.setProperty('--robot-y', `${y * 9}px`);
    hero.style.setProperty('--stage-scale', String(1 + progress * 0.035));
    hero.style.setProperty('--copy-y', `${progress * -18}px`);
  }

  function scheduleMotion() {
    if (frame === null && !imageFailed && isVisible && precisePointer.matches && !reducedMotion.matches) {
      frame = window.requestAnimationFrame(updateMotion);
    }
  }

  function updateVisibility(visible) {
    isVisible = visible;
    if (visible) scheduleMotion();
    else clearMotion();
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => updateVisibility(entry.isIntersecting));
    observer.observe(hero);
  }

  $art.on('pointermove', (event) => {
    if (!precisePointer.matches || reducedMotion.matches || !isVisible ||
        event.originalEvent.pointerType !== 'mouse') return;

    const bounds = art.getBoundingClientRect();
    pointer = {
      x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
      y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
    };
    scheduleMotion();
  });

  $art.on('pointerleave pointercancel', () => {
    pointer = null;
    scheduleMotion();
  });

  $(window).on('scroll resize', scheduleMotion);

  [reducedMotion, precisePointer].forEach((query) => {
    query.addEventListener('change', () => {
      clearMotion();
      scheduleMotion();
    });
  });

  const showFallback = () => {
    imageFailed = true;
    $art.addClass('workspace-image-unavailable');
    clearMotion();
  };

  $image.on('error', showFallback);
  if (image.complete && !image.naturalWidth) showFallback();

  const $robot = $art.find('.workspace-robot img');
  const hideRobot = () => $robot.parent().prop('hidden', true);
  $robot.on('error', hideRobot);
  if ($robot.get(0)?.complete && !$robot.get(0).naturalWidth) hideRobot();
}
