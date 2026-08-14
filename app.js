(() => {
  "use strict";

  const stepNumbers = { rise: "01", water: "02", cool: "03", move: "04", breakfast: "05" };
  const petStates = [
    ["0 из 5", "Петровна проснулась. Пока просто лежит"],
    ["1 из 5", "Встала. Уже хорошо"],
    ["2 из 5", "Вода на месте. Петровна тоже"],
    ["3 из 5", "Прохладный компресс — и лицо просыпается"],
    ["4 из 5", "Мягкое движение. Без кроссфита на выживание"],
    ["5 из 5", "Петровна проснулась и готова к своему дню"]
  ];
  const videos = {
    training: ["Мягкая тренировка Soft&Power", "https://kinescope.io/skSt4VXuMPoo1P6ZDB8GpY"],
    massage: ["Массаж лица", "https://kinescope.io/bgXFcid5Fd58WmdchV1dLx"],
    guasha: ["Гуаша-эксперимент с Олей Маркес", "https://kinescope.io/ebMtPvrvzqGTgiwddmZXF4"]
  };
  const done = new Set();

  const card = document.querySelector(".pet-card");
  const finish = document.getElementById("finish-section");
  const practice = document.getElementById("practice-section");
  const modal = document.getElementById("video-modal");
  const frame = document.getElementById("video-frame");
  const videoTitle = document.getElementById("video-title");
  const videoLink = document.getElementById("video-link");

  function renderProgress() {
    const count = done.size;
    const progress = Math.round((count / 5) * 100);
    card.className = `pet-card pet-level-${count}`;
    document.getElementById("progress-value").textContent = `${progress}%`;
    document.getElementById("progress-bar").style.width = `${Math.max(progress, 6)}%`;
    document.getElementById("pet-mode").textContent = petStates[count][0];
    document.getElementById("pet-state").textContent = petStates[count][1];
    document.querySelectorAll(".pet-sprite").forEach((image) => image.classList.toggle("active", Number(image.dataset.state) === count));
    finish.hidden = count !== 5;
    practice.hidden = count !== 5;
  }

  document.querySelectorAll("[data-step]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.step;
      if (done.has(id)) done.delete(id); else done.add(id);
      const checked = done.has(id);
      const item = document.querySelector(`[data-item="${id}"]`);
      item.classList.toggle("checked", checked);
      button.setAttribute("aria-pressed", String(checked));
      button.querySelector(".check-number").textContent = checked ? "✓" : stepNumbers[id];
      button.querySelector(".check-action").textContent = checked ? "готово" : "отметить";
      renderProgress();
    });
  });

  document.querySelectorAll("[data-feeling]").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll("[data-feeling]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  }));

  document.querySelectorAll("[data-tomorrow]").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll("[data-tomorrow]").forEach((item) => { item.classList.remove("selected"); item.querySelector("i").textContent = ""; });
    button.classList.add("selected");
    button.querySelector("i").textContent = "✓";
    document.getElementById("tomorrow-result").hidden = false;
  }));

  function closeVideo() {
    modal.hidden = true;
    frame.src = "";
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-video]").forEach((button) => button.addEventListener("click", () => {
    const [title, url] = videos[button.dataset.video];
    videoTitle.textContent = title;
    frame.title = title;
    frame.src = url.replace("kinescope.io/", "kinescope.io/embed/");
    videoLink.href = url;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("close-video").focus();
  }));

  document.getElementById("close-video").addEventListener("click", closeVideo);
  document.getElementById("video-backdrop").addEventListener("click", closeVideo);
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !modal.hidden) closeVideo(); });

  const nudge = document.getElementById("course-nudge");
  let nudgeClosed = false;
  let heroVisible = true;
  let courseVisible = false;
  const updateNudge = () => { nudge.hidden = nudgeClosed || heroVisible || courseVisible; };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.target.classList.contains("hero")) heroVisible = entry.isIntersecting;
      if (entry.target.classList.contains("course-bridge")) courseVisible = entry.isIntersecting;
    });
    updateNudge();
  }, { threshold: 0.01 });
  observer.observe(document.querySelector(".hero"));
  observer.observe(document.querySelector(".course-bridge"));
  document.getElementById("close-nudge").addEventListener("click", () => { nudgeClosed = true; updateNudge(); });
})();
