// Altere aqui para a data de início do namoro de vocês:
const DATA_INICIO_NAMORO = '2023-05-16T00:00:00'; // formato: ano-mês-diaThora:minuto:segundo

const startDate = new Date(DATA_INICIO_NAMORO);

function plural(value, singular, pluralText) {
  return value === 1 ? singular : pluralText;
}

function updateLoveCounter() {
  const now = new Date();
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();
  let hours = now.getHours() - startDate.getHours();
  let minutes = now.getMinutes() - startDate.getMinutes();
  let seconds = now.getSeconds() - startDate.getSeconds();

  if (seconds < 0) { seconds += 60; minutes--; }
  if (minutes < 0) { minutes += 60; hours--; }
  if (hours < 0) { hours += 24; days--; }
  if (days < 0) {
    const previousMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += previousMonth;
    months--;
  }
  if (months < 0) { months += 12; years--; }

  document.getElementById('years').textContent = Math.max(0, years);
  document.getElementById('months').textContent = Math.max(0, months);
  document.getElementById('days').textContent = Math.max(0, days);
  document.getElementById('hours').textContent = Math.max(0, hours);
  document.getElementById('minutes').textContent = Math.max(0, minutes);
  document.getElementById('seconds').textContent = Math.max(0, seconds);
}

updateLoveCounter();
setInterval(updateLoveCounter, 1000);

const revealElements = document.querySelectorAll('.section-reveal');

function showRevealElements() {
  revealElements.forEach(el => el.classList.add('visible'));
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });

  revealElements.forEach(el => observer.observe(el));
  window.addEventListener('load', () => setTimeout(showRevealElements, 1200), { once: true });
} else {
  showRevealElements();
}

const heartButton = document.getElementById('heartButton');
const finalMessage = document.getElementById('finalMessage');

heartButton.addEventListener('click', () => {
  finalMessage.classList.add('show');
  for (let i = 0; i < 70; i++) setTimeout(createHeart, i * 35);
});

function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = ['❤️', '💖', '💕', '💘'][Math.floor(Math.random() * 4)];
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.bottom = '-30px';
  heart.style.fontSize = (Math.random() * 18 + 18) + 'px';
  heart.style.opacity = Math.random() * 0.5 + 0.5;
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 3000);
}
