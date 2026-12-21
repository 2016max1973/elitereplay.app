(() => {
  const panel = document.querySelector('[data-coach-demo]');
  if (!panel) return;
  const video = panel.querySelector('video');
  const controls = panel.querySelector('.coach-actions');
  const play = controls.querySelector('.coach-play');
  const startLabel = play.getAttribute('aria-label');
  const slow = controls.querySelector('.coach-slow');
  const range = controls.querySelector('input');
  const clock = controls.querySelector('time');
  const mobile = matchMedia('(max-width: 700px)');
  let pendingPosition = null;
  let resume = false;
  const update = (time) => {
    range.value = time;
    range.style.setProperty('--progress', (time / Number(range.max) * 100) + '%');
    const label = '0:0' + Math.floor(time) + (document.documentElement.lang === 'en' ? '.' : ',') + Math.floor(time * 10) % 10;
    range.setAttribute('aria-valuetext', label);
    clock.textContent = label;
  };
  const playState = () => {
    play.classList.toggle('playing', !video.paused);
    play.setAttribute('aria-label', video.paused ? startLabel : play.dataset.pause);
  };
  const swap = () => {
    pendingPosition = pendingPosition ?? video.currentTime;
    resume = resume || !video.paused;
    const filename = (panel.dataset.videoPrefix || '/website-2026/assets/coach-replay-') + (mobile.matches ? 'tall' : 'wide');
    video.poster = filename + '.jpg';
    video.src = filename + '.mp4';
    video.preload = 'metadata';
    video.onloadedmetadata = () => {
      if (pendingPosition) video.currentTime = pendingPosition;
      pendingPosition = null;
      video.playbackRate = slow.getAttribute('aria-pressed') === 'true' ? 0.5 : 1;
      if (resume) video.play().catch(playState);
      resume = false;
    };
    update(pendingPosition);
    playState();
  };
  const toggle = () => {
    if (video.paused) video.play().catch(playState);
    else video.pause();
  };
  play.addEventListener('click', toggle);
  video.addEventListener('click', toggle);
  video.addEventListener('play', playState);
  video.addEventListener('pause', playState);
  video.addEventListener('timeupdate', () => update(pendingPosition ?? video.currentTime));
  slow.addEventListener('click', () => {
    const on = slow.getAttribute('aria-pressed') !== 'true';
    slow.setAttribute('aria-pressed', String(on));
    video.playbackRate = on ? 0.5 : 1;
  });
  range.addEventListener('input', () => {
    const next = range.valueAsNumber;
    resume = false;
    video.pause();
    if (pendingPosition !== null) pendingPosition = next;
    else video.currentTime = next;
    update(next);
  });
  video.addEventListener('error', () => {
    controls.hidden = true;
    video.controls = true;
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) video.pause();
    }).observe(video);
  }
  video.controls = false;
  controls.hidden = false;
  if (mobile.addEventListener) mobile.addEventListener('change', swap);
  else mobile.addListener(swap);
  swap();
})();
