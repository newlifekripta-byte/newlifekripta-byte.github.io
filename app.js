// ============================================================
// Единая настройка сайта RouterFix
// Позже поменяйте здесь контакты, город и цены — всё обновится автоматически.
// ============================================================
const SITE_CONFIG = {
  city: "Шатура и посёлки рядом",
  consultOption: {
    id: "Подбор роутера и проверка совместимости",
    label: "Подбор нового роутера и консультация",
    price: "от 500 ₽",
  },
  consultPrice: "от 500 ₽",
  contacts: {
    telegramUrl: "https://t.me/GriboEdov_ilya",
    telegramLabel: "Написать в Telegram (@GriboEdov_ilya)",
    avitoUrl: "https://www.avito.ru/shatura/predlozheniya_uslug/proshivka_i_nastroyka_routerov._wi-fi_bez_limitov_8550590947",
    avitoLabel: "Открыть объявление на Авито",
  },
  pricing: {
    remote: {
      hint: "Вся Россия и Москва: подключение через RustDesk или AnyDesk. Нужен ПК/ноутбук с кабелем к роутеру.",
      tiers: [
        {
          id: "Базовая настройка роутера / Wi-Fi",
          title: "Базовая настройка",
          desc: "Для обычной стабильной работы сети без прошивки.",
          price: "от 1 000 ₽",
          features: [
            "Настройка интернета и Wi-Fi",
            "Оптимизация каналов и DNS",
            "Проверка скорости и стабильности",
            "Короткая инструкция по роутеру",
          ],
        },
        {
          id: "Только прошивка OpenWrt",
          title: "Прошивка OpenWrt",
          desc: "Если нужно только установить чистую прошивку.",
          price: "от 1 500 ₽",
          features: [
            "Проверка модели и ревизии",
            "Безопасная установка OpenWrt",
            "Базовый доступ к панели LuCI",
            "Резервная копия исходного состояния",
          ],
        },
        {
          id: "Полная настройка «под ключ»",
          title: "Полная «под ключ»",
          desc: "Готовый роутер для всех устройств дома.",
          price: "от 2 500 ₽",
          featured: true,
          badge: "Популярный выбор",
          features: [
            "Прошивка OpenWrt (если требуется)",
            "Раздельная маршрутизация и DNS",
            "Проверка на ПК, телефоне и Smart TV",
            "Резервная копия настроек",
          ],
        },
      ],
    },
    visit: {
      hint: "Приеду домой, всё прошью, подключу и проверю на ваших устройствах.",
      tiers: [
        {
          id: "Базовая настройка роутера / Wi-Fi",
          title: "Базовая настройка",
          desc: "Выезд, подключение и стабильный Wi-Fi.",
          price: "от 1 500 ₽",
          features: [
            "Настройка интернета и Wi-Fi на месте",
            "Оптимизация каналов и DNS",
            "Проверка сигнала по комнатам",
            "Короткая инструкция по роутеру",
          ],
        },
        {
          id: "Только прошивка OpenWrt",
          title: "Прошивка OpenWrt",
          desc: "Установка OpenWrt лично на месте.",
          price: "от 2 500 ₽",
          features: [
            "Проверка модели и ревизии",
            "Установка OpenWrt без риска обрыва",
            "Базовая настройка панели LuCI",
            "Резервная копия исходного состояния",
          ],
        },
        {
          id: "Полная настройка «под ключ»",
          title: "Полная «под ключ»",
          desc: "Всё настрою и проверю прямо у вас дома.",
          price: "от 3 500 ₽",
          featured: true,
          badge: "Популярный выбор",
          features: [
            "Прошивка OpenWrt (если требуется)",
            "Раздельная маршрутизация и DNS",
            "Проверка на Smart TV, приставке и смартфонах",
            "Резервная копия + ответы на вопросы",
          ],
        },
      ],
    },
  },
};

const ROUTER_MODELS = [
  {
    brand: "Cudy",
    name: "WR3000 / WR3000E / WR3000S",
    status: "ok",
    statusLabel: "Подходит",
    note: "Популярная линейка с хорошей поддержкой OpenWrt и быстрым Wi-Fi 6.",
  },
  {
    brand: "Cudy",
    name: "TR3000 / M3000",
    status: "ok",
    statusLabel: "Подходит",
    note: "Компактные и mesh-модели — отлично подходят под маршрутизацию.",
  },
  {
    brand: "Cudy",
    name: "WR1300 / WR2100 / WR3000H",
    status: "ok",
    statusLabel: "Подходит",
    note: "Доступные модели с понятной установкой OpenWrt (уточняем ревизию).",
  },
  {
    brand: "Mercusys",
    name: "MR80X",
    status: "check",
    statusLabel: "Проверим ревизию",
    note: "Поддержка зависит от аппаратной версии (Ver. на наклейке снизу).",
  },
  {
    brand: "Mercusys",
    name: "MR70X / MR60X",
    status: "check",
    statusLabel: "Проверим ревизию",
    note: "Перед прошивкой обязательно уточняем ревизию и тип памяти.",
  },
  {
    brand: "Xiaomi",
    name: "AX3000T",
    status: "ok",
    statusLabel: "Подходит",
    note: "Одна из самых популярных моделей под OpenWrt (уточним ревизию RD03/RD23).",
  },
  {
    brand: "Xiaomi",
    name: "Redmi AX6000",
    status: "ok",
    statusLabel: "Подходит",
    note: "Мощный роутер с запасом производительности для дома и высокой скорости.",
  },
  {
    brand: "Xiaomi",
    name: "AX3200 / Redmi AX6S",
    status: "check",
    statusLabel: "Проверим ревизию",
    note: "Хорошо подходит под OpenWrt — перед работой проверим версию и telnet-доступ.",
  },
  {
    brand: "Xiaomi",
    name: "Router 4A Gigabit",
    status: "ok",
    statusLabel: "Подходит",
    note: "Проверенный бюджетный вариант (лучше не путать с обычной 100 Мбит версией).",
  },
  {
    brand: "GL.iNet",
    name: "Flint 2 (GL-MT6000)",
    status: "native",
    statusLabel: "Своя система",
    note: "С завода работает на OpenWrt — мощное железо и удобная панель без перепрошивки.",
  },
  {
    brand: "GL.iNet",
    name: "Beryl AX (GL-MT3000)",
    status: "native",
    statusLabel: "Своя система",
    note: "Компактный дорожный и домашний роутер с OpenWrt прямо «из коробки».",
  },
  {
    brand: "Keenetic",
    name: "Hopper / Giga / Sprinter",
    status: "native",
    statusLabel: "Своя система",
    note: "Можно настроить без смены прошивки — удобно для удалённой настройки.",
  },
  {
    brand: "Keenetic",
    name: "Speedster / Viva / Extra",
    status: "native",
    statusLabel: "Своя система",
    note: "Настраивается прямо в родной панели KeeneticOS и дополнительных модулях.",
  },
  {
    brand: "MikroTik",
    name: "hAP ax2 / hAP ax3",
    status: "native",
    statusLabel: "Своя система",
    note: "Профессиональная RouterOS: гибкая маршрутизация и туннели без смены прошивки.",
  },
  {
    brand: "TP-Link",
    name: "Archer C6 / C6U / AX23",
    status: "check",
    statusLabel: "Проверим ревизию",
    note: "Некоторые ревизии отлично шьются, другие требуют отдельного подхода.",
  },
  {
    brand: "TP-Link",
    name: "Archer C7 / A7",
    status: "ok",
    statusLabel: "Подходит",
    note: "Популярная недорогая модель на вторичке с долгой поддержкой OpenWrt.",
  },
  {
    brand: "ASUS",
    name: "RT-AX53U",
    status: "ok",
    statusLabel: "Подходит",
    note: "Компактный Wi-Fi 6 роутер с хорошей поддержкой OpenWrt.",
  },
  {
    brand: "Linksys",
    name: "E8450 / Belkin RT3200",
    status: "ok",
    statusLabel: "Подходит",
    note: "Популярная Wi-Fi 6 модель с отличной и стабильной поддержкой OpenWrt.",
  },
];

// State
let activeMode = "remote";
let activeBrand = "all";

// Elements
const pricingGrid = document.getElementById("pricing-grid");
const modeHint = document.getElementById("mode-hint");
const cityNoteLabel = document.getElementById("city-note-label");
const consultPriceEl = document.getElementById("consult-price");
const modeButtons = document.querySelectorAll(".mode-btn");

const modelsGrid = document.getElementById("models-grid");
const modelsStatus = document.getElementById("models-status");
const modelsEmpty = document.getElementById("models-empty");
const modelSearch = document.getElementById("model-search");
const brandChips = document.querySelectorAll(".chip");
const useSearchModelBtn = document.getElementById("use-search-model");

const orderForm = document.getElementById("order-form");
const orderMode = document.getElementById("order-mode");
const orderTier = document.getElementById("order-tier");
const orderModel = document.getElementById("order-model");
const orderNote = document.getElementById("order-note");
const messagePreview = document.getElementById("message-preview");
const previewPrice = document.getElementById("preview-price");
const copyMessageBtn = document.getElementById("copy-message-btn");

const toast = document.getElementById("toast");
let toastTimer = null;
let searchStatusTimer = null;

function getScrollBehavior() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function showToast(text) {
  toast.textContent = "";
  toast.classList.add("is-visible");
  requestAnimationFrame(() => {
    toast.textContent = text;
  });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

function populateOrderTiers() {
  const prevValue = orderTier.value;
  orderTier.innerHTML = "";
  const seen = new Set();

  [...SITE_CONFIG.pricing.remote.tiers, ...SITE_CONFIG.pricing.visit.tiers].forEach((tier) => {
    if (seen.has(tier.id)) return;
    seen.add(tier.id);
    const opt = document.createElement("option");
    opt.value = tier.id;
    opt.textContent = tier.id;
    orderTier.appendChild(opt);
  });

  if (SITE_CONFIG.consultOption) {
    const opt = document.createElement("option");
    opt.value = SITE_CONFIG.consultOption.id;
    opt.textContent = SITE_CONFIG.consultOption.label;
    orderTier.appendChild(opt);
  }

  if (prevValue && Array.from(orderTier.options).some((o) => o.value === prevValue)) {
    orderTier.value = prevValue;
  } else {
    const featured = SITE_CONFIG.pricing.remote.tiers.find((t) => t.featured);
    if (featured) orderTier.value = featured.id;
  }
}

function setMode(modeKey) {
  activeMode = modeKey === "visit" ? "visit" : "remote";
  modeButtons.forEach((b) => {
    const isCurrent = b.dataset.mode === activeMode;
    b.classList.toggle("is-active", isCurrent);
    b.setAttribute("aria-pressed", String(isCurrent));
  });
  orderMode.value = activeMode === "remote" ? "Удалённо" : "С выездом";
  renderPricing();
  updateMessagePreview();
}

// Render pricing cards
function renderPricing() {
  const modeData = SITE_CONFIG.pricing[activeMode];
  modeHint.textContent = modeData.hint;
  cityNoteLabel.textContent = SITE_CONFIG.city;
  consultPriceEl.textContent = SITE_CONFIG.consultPrice;

  pricingGrid.innerHTML = "";
  modeData.tiers.forEach((tier) => {
    const card = document.createElement("article");
    card.className = `price-card${tier.featured ? " is-featured" : ""}`;

    if (tier.badge) {
      const badge = document.createElement("span");
      badge.className = "price-badge";
      badge.textContent = tier.badge;
      card.appendChild(badge);
    }

    const h3 = document.createElement("h3");
    h3.textContent = tier.title;

    const desc = document.createElement("p");
    desc.className = "price-desc";
    desc.textContent = tier.desc;

    const price = document.createElement("div");
    price.className = "price-value";
    price.textContent = tier.price;

    const list = document.createElement("ul");
    list.className = "price-features";
    tier.features.forEach((feat) => {
      const li = document.createElement("li");
      li.textContent = feat;
      list.appendChild(li);
    });

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `btn ${tier.featured ? "btn-primary" : "btn-secondary"}`;
    btn.textContent = "Выбрать этот вариант";
    btn.addEventListener("click", () => {
      setMode(activeMode);
      orderTier.value = tier.id;
      updateMessagePreview();
      document.getElementById("order").scrollIntoView({ behavior: getScrollBehavior() });
    });

    card.append(h3, desc, price, list, btn);
    pricingGrid.appendChild(card);
  });
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => setMode(btn.dataset.mode));
});

// Router models filter
function statusBadgeInfo(status) {
  if (status === "ok") return { cls: "badge-ok", icon: "✓" };
  if (status === "native") return { cls: "badge-native", icon: "◆" };
  return { cls: "badge-check", icon: "!" };
}

function renderModels() {
  const query = modelSearch.value.trim().toLowerCase();
  const filtered = ROUTER_MODELS.filter((m) => {
    const brandOk = activeBrand === "all" || m.brand === activeBrand;
    const text = `${m.brand} ${m.name} ${m.note}`.toLowerCase();
    const queryOk = !query || text.includes(query);
    return brandOk && queryOk;
  });

  modelsGrid.innerHTML = "";
  modelsEmpty.hidden = filtered.length > 0;

  filtered.forEach((m) => {
    const card = document.createElement("article");
    card.className = "model-card";

    const top = document.createElement("div");
    top.className = "model-top";

    const titleWrap = document.createElement("div");
    const brand = document.createElement("div");
    brand.className = "model-brand";
    brand.textContent = m.brand;

    const name = document.createElement("h3");
    name.className = "model-name";
    name.textContent = m.name;
    titleWrap.append(brand, name);

    const badgeInfo = statusBadgeInfo(m.status);
    const badge = document.createElement("span");
    badge.className = `badge ${badgeInfo.cls}`;
    const iconSpan = document.createElement("span");
    iconSpan.setAttribute("aria-hidden", "true");
    iconSpan.textContent = badgeInfo.icon;
    const labelSpan = document.createElement("span");
    labelSpan.textContent = m.statusLabel;
    badge.append(iconSpan, labelSpan);

    top.append(titleWrap, badge);

    const note = document.createElement("p");
    note.className = "model-note";
    note.textContent = m.note;

    const selectBtn = document.createElement("button");
    selectBtn.type = "button";
    selectBtn.className = "btn btn-secondary btn-sm";
    selectBtn.textContent = "Подставить в заявку";
    selectBtn.addEventListener("click", () => {
      orderModel.value = `${m.brand} ${m.name}`;
      updateMessagePreview();
      document.getElementById("order").scrollIntoView({ behavior: getScrollBehavior() });
      showToast("Модель добавлена в заявку");
    });

    card.append(top, note, selectBtn);
    modelsGrid.appendChild(card);
  });

  clearTimeout(searchStatusTimer);
  searchStatusTimer = setTimeout(() => {
    modelsStatus.textContent = filtered.length
      ? `Найдено моделей: ${filtered.length}`
      : "Точных совпадений в списке нет.";
  }, 180);
}

modelSearch.addEventListener("input", renderModels);

brandChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    activeBrand = chip.dataset.brand;
    brandChips.forEach((c) => {
      const isCurrent = c === chip;
      c.classList.toggle("is-active", isCurrent);
      c.setAttribute("aria-pressed", String(isCurrent));
    });
    renderModels();
  });
});

useSearchModelBtn.addEventListener("click", () => {
  orderModel.value = modelSearch.value.trim();
  updateMessagePreview();
  document.getElementById("order").scrollIntoView({ behavior: getScrollBehavior() });
});

// Checklist progress
const checkboxes = document.querySelectorAll("[data-check]");
const checklistProgress = document.getElementById("checklist-progress");
const progressFill = document.getElementById("progress-fill");
const checklistStatus = document.getElementById("checklist-status");

function updateChecklist() {
  const total = checkboxes.length;
  const done = Array.from(checkboxes).filter((c) => c.checked).length;
  checklistProgress.textContent = `${done} / ${total}`;
  progressFill.style.width = `${(done / total) * 100}%`;

  if (done === total) {
    checklistStatus.textContent = "Отлично, всё готово для быстрой удалённой настройки!";
  } else if (done > 0) {
    checklistStatus.textContent = `Готово ${done} из ${total}. Оставшееся легко уточним в переписке.`;
  } else {
    checklistStatus.textContent = "Если чего-то нет — не страшно, подскажу или обсудим выезд.";
  }
}

checkboxes.forEach((c) => c.addEventListener("change", updateChecklist));

// Order message builder
function findSelectedPrice(modeText, tierText) {
  if (SITE_CONFIG.consultOption && tierText === SITE_CONFIG.consultOption.id) {
    return SITE_CONFIG.consultOption.price;
  }
  const modeKey = modeText === "С выездом" ? "visit" : "remote";
  const match = SITE_CONFIG.pricing[modeKey].tiers.find((t) => t.id === tierText);
  return match ? match.price : "по договорённости";
}

function updateMessagePreview() {
  const modeText = orderMode.value;
  const tierText = orderTier.value;
  const modelText = orderModel.value.trim() || "уточню по фото";
  const noteText = orderNote.value.trim();
  const priceText = findSelectedPrice(modeText, tierText);

  previewPrice.textContent = priceText;

  const lines = [
    "Здравствуйте! Хочу настроить роутер (RouterFix).",
    `Формат: ${modeText}`,
    `Услуга: ${tierText} (${priceText})`,
    `Модель роутера: ${modelText}`,
  ];

  if (noteText) {
    lines.push(`Комментарий: ${noteText}`);
  }

  messagePreview.textContent = lines.join("\n");
}

orderMode.addEventListener("change", () => {
  setMode(orderMode.value === "С выездом" ? "visit" : "remote");
});

[orderTier, orderModel, orderNote].forEach((el) => {
  el.addEventListener("input", updateMessagePreview);
  el.addEventListener("change", updateMessagePreview);
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  copyMessageBtn.click();
});

copyMessageBtn.addEventListener("click", async () => {
  const text = messagePreview.textContent;
  try {
    await navigator.clipboard.writeText(text);
    showToast("Текст заявки скопирован");
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.readOnly = true;
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, text.length);
    try {
      const ok = document.execCommand("copy");
      if (!ok) throw new Error("execCommand returned false");
      showToast("Текст заявки скопирован");
    } catch {
      showToast("Не удалось скопировать — выделите текст вручную");
    } finally {
      area.remove();
    }
  }
});

// Wire contact buttons only when valid URLs are configured in SITE_CONFIG
function isSafeUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function initContacts() {
  const container = document.getElementById("contact-links");
  const hint = document.getElementById("contact-hint");
  container.innerHTML = "";

  const entries = [
    { url: SITE_CONFIG.contacts.telegramUrl, label: SITE_CONFIG.contacts.telegramLabel },
    { url: SITE_CONFIG.contacts.avitoUrl, label: SITE_CONFIG.contacts.avitoLabel },
  ].filter((item) => item.url && isSafeUrl(item.url));

  if (!entries.length) {
    container.hidden = true;
    hint.hidden = false;
    return;
  }

  entries.forEach((item) => {
    const a = document.createElement("a");
    a.className = "contact-btn";
    a.href = item.url;
    a.textContent = item.label;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    container.appendChild(a);
  });

  container.hidden = false;
  hint.textContent = "Скопируйте текст и откройте удобный чат:";
}

// Mobile menu
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.getElementById("mobile-nav");
const mobileMedia = window.matchMedia("(max-width: 980px)");

function closeMobileMenu({ returnFocus = false } = {}) {
  menuToggle.setAttribute("aria-expanded", "false");
  mobileNav.hidden = true;
  if (returnFocus) menuToggle.focus();
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mobileNav.hidden = isOpen;
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => closeMobileMenu());
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !mobileNav.hidden) {
    closeMobileMenu({ returnFocus: true });
  }
});

document.addEventListener("click", (event) => {
  if (!mobileNav.hidden && !event.target.closest(".site-header")) {
    closeMobileMenu();
  }
});

mobileMedia.addEventListener("change", (event) => {
  if (!event.matches) closeMobileMenu();
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.querySelector(".lightbox-close");

document.querySelectorAll("[data-lightbox]").forEach((btn) => {
  btn.addEventListener("click", () => {
    lightboxImg.src = btn.dataset.lightbox;
    lightboxImg.alt = btn.dataset.caption || "Скриншот проверки";
    lightboxCaption.textContent = btn.dataset.caption || "";
    lightbox.showModal();
  });
});

lightboxClose.addEventListener("click", () => lightbox.close());

lightbox.addEventListener("close", () => {
  lightboxImg.removeAttribute("src");
  lightboxImg.alt = "";
});

// Backdrop click fallback for browsers without closedby="any"
if (!("closedBy" in HTMLDialogElement.prototype)) {
  let pointerStartedOutside = false;
  lightbox.addEventListener("pointerdown", (event) => {
    const rect = lightbox.getBoundingClientRect();
    pointerStartedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
  });
  lightbox.addEventListener("pointerup", (event) => {
    if (!pointerStartedOutside) return;
    const rect = lightbox.getBoundingClientRect();
    const endedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (endedOutside) lightbox.close();
  });
}

// Hero photo carousel
(function initHeroCarousel() {
  const root = document.getElementById("hero-carousel");
  if (!root) return;
  const slides = Array.from(root.querySelectorAll(".carousel-slide"));
  const dots = Array.from(root.querySelectorAll(".carousel-dot"));
  const prevBtn = root.querySelector(".carousel-prev");
  const nextBtn = root.querySelector(".carousel-next");
  const captionEl = document.getElementById("carousel-caption");
  let index = 0;

  function showSlide(nextIndex) {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === index));
    dots.forEach((d, i) => {
      const active = i === index;
      d.classList.toggle("is-active", active);
      d.setAttribute("aria-current", String(active));
    });
    if (captionEl) captionEl.textContent = slides[index].dataset.caption || "";
  }

  prevBtn.addEventListener("click", () => showSlide(index - 1));
  nextBtn.addEventListener("click", () => showSlide(index + 1));
  dots.forEach((d) => {
    d.addEventListener("click", () => showSlide(Number(d.dataset.slide)));
  });

  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showSlide(index - 1);
    if (event.key === "ArrowRight") showSlide(index + 1);
  });

  // Swipe support for phones
  let startX = null;
  const stage = root.querySelector(".carousel-stage");
  if (stage) {
    stage.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) startX = e.touches[0].clientX;
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (startX === null || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) showSlide(dx < 0 ? index + 1 : index - 1);
    }, { passive: true });
  }
})();

document.getElementById("year").textContent = String(new Date().getFullYear());

populateOrderTiers();
initContacts();
setMode("remote");
renderModels();
updateChecklist();
