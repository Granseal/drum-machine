const drumPads = document.querySelectorAll('.drum-pad');

drumPads.forEach(pad => {
  pad.addEventListener('click', () => {
    const audio = pad.querySelector('audio');
    audio.currentTime = 0;
    audio.play();

    const display = document.getElementById('display');
    display.textContent = pad.id
  });
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toUpperCase();
  const audio = document.getElementById(key);

  if (audio) {
    const pad = audio.parentElement
    audio.currentTime = 0;
    audio.play();

    const display = document.getElementById('display');
    display.textContent = pad.id;
  };
});