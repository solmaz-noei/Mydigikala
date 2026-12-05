import Swiper from "swiper/bundle";

const compactSlides = {
  480: { slidesPerView: 2.5 },
  768: { slidesPerView: 4 },
  1200: { slidesPerView: 6.5 },
};

function mountCarousels(selector, options = {}) {
  document.querySelectorAll(selector).forEach((carousel) => {
    const nextEl = carousel.querySelector(".swiper-button-next");
    const prevEl = carousel.querySelector(".swiper-button-prev");
    const pagination = carousel.querySelector(".swiper-pagination");

    new Swiper(carousel, {
      spaceBetween: 10,
      navigation: nextEl && prevEl ? { nextEl, prevEl } : false,
      pagination: pagination ? { el: pagination, clickable: true } : false,
      ...options,
    });
  });
}

mountCarousels(".mySwiper, .offer-hero-track", {
  spaceBetween: 0,
  loop: true,
  autoplay: { delay: 2500, disableOnInteraction: false },
});
mountCarousels(".story-track", {
  slidesPerView: 3.5,
  breakpoints: {
    480: { slidesPerView: 4.5 },
    768: { slidesPerView: 7 },
    1200: { slidesPerView: 11 },
  },
});
mountCarousels(".daily-deals-track, .express-track, .collection-track", {
  slidesPerView: 1.65,
  breakpoints: compactSlides,
});
mountCarousels(".featured-offer-track", {
  slidesPerView: 1,
  breakpoints: { 768: { slidesPerView: 1.5 }, 1200: { slidesPerView: 2 } },
});
mountCarousels(".offer-category-track", { slidesPerView: "auto" });

const clocks = document.querySelectorAll(".deal-clock");
const clockNumber = new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 });
const deadline = Date.now() + 7 * 60 * 60 * 1000;

function updateClocks() {
  const totalSeconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  const parts = {
    ".deal-hours": Math.floor(totalSeconds / 3600),
    ".deal-minutes": Math.floor(totalSeconds / 60) % 60,
    ".deal-seconds": totalSeconds % 60,
  };

  clocks.forEach((clock) => {
    Object.entries(parts).forEach(([selector, number]) => {
      const field = clock.querySelector(selector);
      if (field) field.textContent = clockNumber.format(number);
    });
  });
  return totalSeconds;
}

if (clocks.length) {
  updateClocks();
  const clockInterval = setInterval(() => {
    if (!updateClocks()) clearInterval(clockInterval);
  }, 1000);
}

const expressTabs = document.querySelector(".express-tabs");
expressTabs?.addEventListener("click", (event) => {
  const tab = event.target.closest(".express-tab");
  if (!tab) return;
  expressTabs.querySelector(".is-selected")?.classList.remove("is-selected");
  tab.classList.add("is-selected");
});

const departmentPicker = document.querySelector(".department-picker");
document.addEventListener("click", (event) => {
  if (departmentPicker.open && !departmentPicker.contains(event.target)) {
    departmentPicker.open = false;
  }
});
departmentPicker.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && departmentPicker.open) {
    departmentPicker.open = false;
    departmentPicker.querySelector("summary").focus();
  }
});

const cityDialog = document.querySelector(".city-dialog");
const cityTrigger = document.querySelector(".city-trigger");
const citySelect = cityDialog.querySelector("select");
const expressAddress = document.querySelector(".shop-three-hour-delivery-address-text");

function showCity(city) {
  cityTrigger.textContent = city;
  if (expressAddress) expressAddress.textContent = `تحویل در ${city}`;
}

const savedCity = localStorage.getItem("mydigikala-city");
if ([...citySelect.options].some((option) => option.value === savedCity)) {
  citySelect.value = savedCity;
  showCity(savedCity);
}

cityTrigger.addEventListener("click", () => {
  cityDialog.returnValue = "";
  cityDialog.showModal();
});
cityDialog.addEventListener("close", () => {
  if (cityDialog.returnValue !== "save") return;
  const city = citySelect.value;
  localStorage.setItem("mydigikala-city", city);
  showCity(city);
});
