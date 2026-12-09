import $ from 'jquery/slim';

const $art = $('[data-workspace-art]');
const $image = $art.find('.workspace-image');
const $robot = $art.find('.workspace-robot');
const image = $image.get(0);
const robot = $robot.get(0);

if (image) {
  const showFallback = () => {
    $image.add($robot).prop('hidden', true);
    $art.find('.workspace-image-status').prop('hidden', false);
  };

  $image.one('error', showFallback);
  if (image.complete && !image.naturalWidth) showFallback();
}

if (robot) {
  const hideRobot = () => $robot.prop('hidden', true);
  $robot.one('error', hideRobot);
  if (robot.complete && !robot.naturalWidth) hideRobot();
}
