const scrollProgress = document.getElementById("scrollProgress");
const viewerCount = document.getElementById("viewerCount");
const revealItems = document.querySelectorAll(".reveal");
const timerDays = document.getElementById("timerDays");
const timerHours = document.getElementById("timerHours");
const timerMinutes = document.getElementById("timerMinutes");
const ageGate = document.getElementById("ageGate");
const enterAgeGate = document.getElementById("enterAgeGate");
const promoPopup = document.getElementById("promoPopup");
const closePromoPopup = document.getElementById("closePromoPopup");
const dismissPromoPopup = document.getElementById("dismissPromoPopup");
const toggleSubscriberInfo = document.getElementById("toggleSubscriberInfo");
const subscriberPanel = document.getElementById("subscriberPanel");
const toggleCategoriesPanel = document.getElementById("toggleCategoriesPanel");
const categoriesPanel = document.getElementById("categoriesPanel");

const showPromoPopup = () => {
  if (!promoPopup) return;

  const dismissedKey = "sweetlu_promo_popup_dismissed_at";
  const dismissedAt = Number(window.localStorage.getItem(dismissedKey)) || 0;
  const oneDay = 1000 * 60 * 60 * 24;
  const dismissedRecently = dismissedAt > 0 && (Date.now() - dismissedAt) < oneDay;

  if (dismissedRecently) return;

  promoPopup.classList.add("is-visible");
  promoPopup.setAttribute("aria-hidden", "false");
  document.body.classList.add("promo-popup-open");
};

const hidePromoPopup = () => {
  if (!promoPopup) return;

  window.localStorage.setItem("sweetlu_promo_popup_dismissed_at", String(Date.now()));
  promoPopup.classList.remove("is-visible");
  promoPopup.setAttribute("aria-hidden", "true");
  document.body.classList.remove("promo-popup-open");
};

if (ageGate && enterAgeGate) {
  const ageGateKey = "sweetlu_age_gate_accepted";
  const accepted = window.localStorage.getItem(ageGateKey) === "true";

  if (!accepted) {
    document.body.classList.add("age-gate-open");
  } else {
    ageGate.classList.add("is-hidden");
    window.setTimeout(showPromoPopup, 800);
  }

  enterAgeGate.addEventListener("click", () => {
    window.localStorage.setItem(ageGateKey, "true");
    ageGate.classList.add("is-hidden");
    document.body.classList.remove("age-gate-open");
    window.setTimeout(showPromoPopup, 400);
  });
}

if (closePromoPopup) {
  closePromoPopup.addEventListener("click", hidePromoPopup);
}

if (dismissPromoPopup) {
  dismissPromoPopup.addEventListener("click", hidePromoPopup);
}

if (promoPopup) {
  promoPopup.addEventListener("click", (event) => {
    if (event.target === promoPopup) {
      hidePromoPopup();
    }
  });
}

if (toggleSubscriberInfo && subscriberPanel) {
  toggleSubscriberInfo.addEventListener("click", () => {
    const isOpen = subscriberPanel.classList.toggle("is-open");
    toggleSubscriberInfo.textContent = isOpen ? "Ocultar contenido del mes" : "Ver contenido del mes";
  });
}

if (toggleCategoriesPanel && categoriesPanel) {
  toggleCategoriesPanel.addEventListener("click", () => {
    const isOpen = categoriesPanel.classList.toggle("is-open");
    toggleCategoriesPanel.textContent = isOpen ? "Ocultar categorias" : "Categorias";
  });
}

window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
});

if (viewerCount) {
  const nextViewerCount = () => Math.floor(Math.random() * 7) + 27;
  viewerCount.textContent = `${nextViewerCount()}`;

  setInterval(() => {
    viewerCount.textContent = `${nextViewerCount()}`;
  }, 4500);
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.14
});

revealItems.forEach((item) => revealObserver.observe(item));

if (timerDays && timerHours && timerMinutes) {
  const storageKey = "sweetlu_launch_offer_deadline";
  const existingDeadline = window.localStorage.getItem(storageKey);
  const now = Date.now();
  const threeDays = 1000 * 60 * 60 * 24 * 3;
  const deadline = existingDeadline ? Number(existingDeadline) : now + threeDays;

  if (!existingDeadline || Number.isNaN(deadline) || deadline < now) {
    window.localStorage.setItem(storageKey, String(now + threeDays));
  }

  const getDeadline = () => Number(window.localStorage.getItem(storageKey)) || now + threeDays;

  const formatTime = (value) => String(value).padStart(2, "0");

  const updateLaunchTimer = () => {
    const target = getDeadline();
    const diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    timerDays.textContent = formatTime(days);
    timerHours.textContent = formatTime(hours);
    timerMinutes.textContent = formatTime(minutes);

    if (diff <= 0) {
      const reset = Date.now() + threeDays;
      window.localStorage.setItem(storageKey, String(reset));
    }
  };

  updateLaunchTimer();
  window.setInterval(updateLaunchTimer, 1000 * 30);
}

const canvas = document.getElementById("particlesCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;
let particles = [];

if (canvas && ctx) {
  const palette = [
    "223, 156, 212",
    "246, 214, 164",
    "123, 156, 255",
    "172, 186, 255",
    "255, 233, 193"
  ];

  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const density = Math.min(125, Math.max(48, Math.floor((canvas.width * canvas.height) / 22000)));
    particles = Array.from({ length: density }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() > 0.88 ? Math.random() * 6 + 3.2 : Math.random() * 2.8 + 0.9,
      speedY: Math.random() * 0.12 + 0.02,
      speedX: Math.random() * 0.14 - 0.07,
      alpha: Math.random() > 0.84 ? Math.random() * 0.22 + 0.34 : Math.random() * 0.32 + 0.1,
      blur: Math.random() > 0.84 ? 20 : 10,
      color: palette[Math.floor(Math.random() * palette.length)]
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle) => {
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      if (particle.y > canvas.height + 8) particle.y = -8;
      if (particle.x > canvas.width + 8) particle.x = -8;
      if (particle.x < -8) particle.x = canvas.width + 8;

      ctx.beginPath();
      ctx.fillStyle = `rgba(${particle.color}, ${particle.alpha})`;
      ctx.shadowBlur = particle.blur;
      ctx.shadowColor = `rgba(${particle.color}, 0.85)`;
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.closePath();
    });

    requestAnimationFrame(draw);
  };

  resizeCanvas();
  draw();
  window.addEventListener("resize", resizeCanvas);
}
