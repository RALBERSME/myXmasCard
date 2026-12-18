document.addEventListener("DOMContentLoaded", () => {
  const sleighTeam = document.getElementById("sleigh-team");
  const envelopeScene = document.getElementById("envelope-scene");
  const envelope = document.getElementById("envelope");
  const flap = document.getElementById("envelope-flap");
  const card = document.getElementById("greeting-card");
  const replayBtn = document.getElementById("replay-btn");

  function startSequence() {
    sleighTeam.classList.remove("fly-right", "fly-left");
    envelopeScene.classList.add("hidden");
    envelope.classList.remove("dropped", "lowered");
    flap.classList.remove("open");
    card.classList.remove("pulled-out");
    replayBtn.classList.add("hidden");

    void sleighTeam.offsetWidth;

    sleighTeam.classList.add("fly-right");

    setTimeout(() => {
      sleighTeam.classList.remove("fly-right");
      void sleighTeam.offsetWidth;
      sleighTeam.classList.add("fly-left");
    }, 4500);

    setTimeout(() => {
      envelopeScene.classList.remove("hidden");
      envelope.classList.add("dropped");
    }, 6700);

    setTimeout(() => {
      flap.classList.add("open");
    }, 8700);

    setTimeout(() => {
      envelope.classList.add("lowered");
      card.classList.add("pulled-out");
    }, 9600);

    setTimeout(() => {
      replayBtn.classList.remove("hidden");
    }, 11000);
  }

  replayBtn.addEventListener("click", startSequence);
  startSequence();

  const canvas = document.getElementById("sky-canvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const stars = Array.from({ length: 70 }, () => ({
    x: Math.random() * width,
    y: Math.random() * (height * 0.65),
    r: Math.random() * 1.4 + 0.4,
    alpha: Math.random(),
    delta: Math.random() * 0.02 + 0.005,
  }));

  const snowflakes = Array.from({ length: 70 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.3 + 0.8,
    speedY: Math.random() * 0.7 + 0.25,
    speedX: Math.random() * 0.4 - 0.2,
    opacity: Math.random() * 0.6 + 0.2,
  }));

  function animateSky() {
    ctx.clearRect(0, 0, width, height);

    stars.forEach((star) => {
      star.alpha += star.delta;
      if (star.alpha >= 1 || star.alpha <= 0.15) star.delta *= -1;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 250, 230, ${star.alpha})`;
      ctx.fill();
    });

    snowflakes.forEach((flake) => {
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
      ctx.fill();

      flake.y += flake.speedY;
      flake.x += flake.speedX;

      if (flake.y > height) {
        flake.y = -5;
        flake.x = Math.random() * width;
      }
      if (flake.x > width) flake.x = 0;
      if (flake.x < 0) flake.x = width;
    });

    requestAnimationFrame(animateSky);
  }

  animateSky();
});
