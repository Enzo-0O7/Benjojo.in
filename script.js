// Reserved for future animations or music
console.log("Enzo site loaded");
const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");
const volume = document.getElementById("volumeSlider");

music.volume = volume.value;

let playing = false;

btn.addEventListener("click", () => {
  if (!playing) {
    music.play();
    btn.textContent = "⏸ Pause";
  } else {
    music.pause();
    btn.textContent = "▶ Play";
  }
  playing = !playing;
});

volume.addEventListener("input", () => {
  music.volume = volume.value;
});
