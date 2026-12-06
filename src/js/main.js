// Учебные формы: отправки данных на сервер нет.
const header = document.querySelector('.header');
const menu = document.querySelector('.header__menu');

function closeMenu() {
  header.classList.remove('header--menu-open');
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', function () {
  const open = header.classList.toggle('header--menu-open');
  menu.setAttribute('aria-expanded', String(open));
});
header.querySelectorAll('.header__link').forEach(link => link.addEventListener('click', closeMenu));
window.matchMedia('(min-width: 1024px)').addEventListener('change', closeMenu);

const current = location.pathname.split('/').pop() || 'index.html';
header.querySelectorAll('.header__link').forEach(link => {
  const href = link.getAttribute('href');
  if (href === current || (current === 'event.html' && href === 'events.html')) {
    link.classList.add('header__link--active');
  }
});

// Форма заявки
const popup = document.querySelector('#event-pp');
let previousFocus;
function closePopup() {
  popup.hidden = true;
  document.body.classList.remove('page--popup-open');
  if (previousFocus) previousFocus.focus();
}

document.querySelectorAll('[data-popup-open]').forEach(link => {
  link.addEventListener('click', function (event) {
    event.preventDefault();
    previousFocus = document.activeElement;
    closeMenu();
    popup.hidden = false;
    document.body.classList.add('page--popup-open');
    popup.querySelector('.event-pp__close').focus();
  });
});
popup.querySelectorAll('[data-popup-close]').forEach(button => button.addEventListener('click', closePopup));
popup.addEventListener('click', event => { if (event.target === popup) closePopup(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (!popup.hidden) closePopup();
    else closeMenu();
  }
  if (event.key === 'Tab' && !popup.hidden) {
    const fields = popup.querySelectorAll('button, input, select, textarea');
    const first = fields[0];
    const last = fields[fields.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus();
    }
  }
});

const request = document.querySelector('#event-request-form');
const dateFields = ['day', 'month', 'year'].map(name => request.elements[name]);
function validateDate() {
  const [day, month, year] = dateFields.map(field => Number(field.value));
  const date = new Date(year, month - 1, day);
  const valid = day && month && year >= 1900 && date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  dateFields[0].setCustomValidity(valid ? '' : 'Укажите корректную дату');
}
dateFields.forEach(field => field.addEventListener('input', validateDate));
request.addEventListener('submit', event => {
  event.preventDefault();
  validateDate();
  if (request.reportValidity()) popup.querySelector('.event-pp__status').textContent = 'Учебная форма: заявка не отправлена.';
});
document.querySelector('.subscribe').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('.subscribe__status').textContent = 'Учебная форма: подписка не оформлена.';
});

// Бронирование столиков
const booking = document.querySelector('#table-booking-form');
if (booking) {
  const seats = {1: 5, 2: 7, 3: 7, 4: 5, 6: 7, 7: 4, 8: 3, 9: 3, 10: 4, 11: 7};
  const redTables = [1, 4, 7, 8, 9];
  const tables = booking.querySelectorAll('.scene__table');
  function updateTotal() {
    let red = 0;
    let black = 0;
    tables.forEach(group => {
      const input = booking.querySelector('input[value="' + group.dataset.table + '"]');
      group.classList.toggle('scene__table--selected', input.checked);
      group.classList.toggle('scene__table--disabled', input.disabled);
    });
    booking.querySelectorAll('input:checked:not(:disabled)').forEach(input => {
      const number = Number(input.value);
      if (redTables.includes(number)) red += seats[number];
      else black += seats[number];
    });
    booking.querySelector('.booking__summary').textContent = red + ' шт. × 1400 ₽; ' + black + ' шт. × 1250 ₽';
    booking.querySelector('.booking__amount').textContent = (red * 1400 + black * 1250).toLocaleString('ru-RU') + ' ₽';
  }
  booking.addEventListener('change', updateTotal);
  tables.forEach(group => group.addEventListener('click', () => {
    const input = booking.querySelector('input[value="' + group.dataset.table + '"]');
    if (!input.disabled) { input.checked = !input.checked; updateTotal(); }
  }));
  booking.addEventListener('submit', event => {
    event.preventDefault();
    booking.querySelector('.booking__status').textContent = 'Учебный проект: покупка не производится.';
  });
  updateTotal();
}

// Листание мероприятий
const cards = document.querySelector('.events__grid--home');
if (cards) {
  const arrows = document.querySelectorAll('[data-scroll]');
  function updateArrows() {
    arrows[0].disabled = cards.scrollLeft <= 1;
    arrows[1].disabled = cards.scrollLeft + cards.clientWidth >= cards.scrollWidth - 2;
  }
  arrows.forEach(button => button.addEventListener('click', () => {
    const first = cards.querySelector('.event-card');
    const gap = parseFloat(getComputedStyle(cards).columnGap) || 0;
    cards.scrollBy({left: Number(button.dataset.scroll) * (first.offsetWidth + gap), behavior: 'smooth'});
  }));
  cards.addEventListener('scroll', updateArrows);
  window.addEventListener('resize', updateArrows);
  updateArrows();
}
const showMore = document.querySelector('.show-more');
if (showMore) showMore.addEventListener('click', () => {
  document.querySelector('#events-status').textContent = 'Все мероприятия показаны.';
});
