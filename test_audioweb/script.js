const audios = {
  sound1: document.getElementById("sound1"),
  sound2: document.getElementById("sound2"),
  sound3: document.getElementById("sound3")
};

const volumeControl = document.getElementById("volumeControl");

let currentAudio = null;
let currentButton = null;

/* =====================
   VOLUMEN GLOBAL
===================== */

Object.values(audios).forEach(audio => {
  audio.volume = volumeControl.value;
});

volumeControl.addEventListener("input", () => {
  Object.values(audios).forEach(audio => {
    audio.volume = volumeControl.value;
  });
});

/* =====================
   PLAY / PAUSE + PROGRESO
===================== */

document.querySelectorAll(".play-btn").forEach(btn => {
  const audio = audios[btn.dataset.audio];
  const progressBar = btn
    .closest(".track")
    .querySelector(".track-progress-bar");

  btn.addEventListener("click", () => {

    // Detener otro audio
    if (currentAudio && currentAudio !== audio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentButton.textContent = "▶";
    }

    if (audio.paused) {
      audio.play();
      btn.textContent = "⏸";
      currentAudio = audio;
      currentButton = btn;
    } else {
      audio.pause();
      btn.textContent = "▶";
    }
  });

  // Progreso independiente
  audio.addEventListener("timeupdate", () => {
    const percent = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = percent + "%";
  });

  // Reset al terminar
  audio.addEventListener("ended", () => {
    btn.textContent = "▶";
    progressBar.style.width = "0%";
  });
});

/* =====================
   LINKS EXTERNOS
===================== */

document.getElementById("spotify")?.addEventListener("click", () => {
  window.open(
    "https://open.spotify.com/user/31o7devnhw3vgxmjm4uyjdrnx4di",
    "_blank"
  );
});

document.getElementById("soundcloud")?.addEventListener("click", () => {
  window.open(
    "https://soundcloud.com/dalo-tachado",
    "_blank"
  );
});

document.getElementById("youtube")?.addEventListener("click", () => {
  window.open(
    "https://www.youtube.com/channel/UCxwyWwZheoEN59EKLlfg3xg",
    "_blank"
  );
});
