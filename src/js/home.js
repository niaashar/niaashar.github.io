// Карточки главной: Swiper управляет размерами, свайпом и стрелками.
const slider = document.querySelector('#home-events');
const track = slider.querySelector('.events__grid--home');
const previous = document.querySelector('[data-scroll="-1"]');
const next = document.querySelector('[data-scroll="1"]');

if (typeof window.Swiper === 'function') {
  slider.classList.add('swiper');
  track.classList.add('swiper-wrapper');
  for (const card of track.children) card.classList.add('swiper-slide');

  new window.Swiper(slider, {
    slidesPerView: 1,
    spaceBetween: 20,
    navigation: { prevEl: previous, nextEl: next },
    keyboard: { enabled: true, onlyInViewport: true },
    a11y: { prevSlideMessage: 'Предыдущее мероприятие', nextSlideMessage: 'Следующее мероприятие' },
    breakpoints: {
      600: { slidesPerView: 2, spaceBetween: 30 },
      1024: { slidesPerView: 3, spaceBetween: 56 }
    }
  });
} else {
  // Резерв: если скрипт Swiper не загрузился, карточки ещё можно листать.
  for (const arrow of [previous, next]) {
    arrow.addEventListener('click', () => {
      const card = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      track.scrollBy({ left: Number(arrow.dataset.scroll) * (card.offsetWidth + gap), behavior: 'smooth' });
    });
  }
}

// Контакты: Leaflet + данные OpenStreetMap, без ключа и платного аккаунта.
const mapElement = document.querySelector('#lenni-map');
const mapStatus = document.querySelector('#lenni-map-status');
const mapFallback = document.querySelector('.contacts__map-fallback');

if (window.L) {
  const location = [56.454001, 84.978389];
  mapElement.hidden = false;
  mapFallback.hidden = true;
  const map = window.L.map(mapElement, { scrollWheelZoom: false }).setView(location, 16);
  window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  })
    .on('tileerror', () => {
      mapStatus.textContent = 'Часть карты не загрузилась. Можно открыть карту отдельно.';
      mapStatus.hidden = false;
    })
    .addTo(map);
  window.L.marker(location, { title: 'Lenni Art' })
    .addTo(map)
    .bindPopup('Lenni Art<br>Томск, ул. Красноармейская, 146');
}
