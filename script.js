const $ = id => document.getElementById(id);
const EMOJI = ['❤️','💖','💕','💗','💘','🌹'];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer, opened = false;

// 💗 floating hearts
function heart() {
  const h = document.createElement('span');
  h.className = 'heart';
  h.textContent = EMOJI[Math.random() * EMOJI.length | 0];
  h.style.left = Math.random() * 100 + '%';
  h.style.fontSize = (16 + Math.random() * 22) + 'px';
  h.style.setProperty('--d', (6 + Math.random() * 5) + 's');
  h.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
  h.style.setProperty('--r', (Math.random() * 90 - 45) + 'deg');
  h.addEventListener('animationend', () => h.remove());
  $('hearts').appendChild(h);
}
setInterval(heart, calm ? 1500 : 380);

// 👉 CHANGE THE DATE HERE: the gift opens on this day and month every year
const DAY = 13;    // day of month
const MONTH = 12;  // 12 = December
$('when').textContent = 'This gift opens only on ' + new Date(2000, MONTH - 1, DAY).toLocaleDateString('en-GB', {day: 'numeric', month: 'long'}) + ' 💝';

// Add #preview to the end of the address to test any day
function isBirthday() {
  const n = new Date();
  return location.hash === '#preview' || (n.getMonth() === MONTH - 1 && n.getDate() === DAY);
}

// ⏳ countdown
function nextBirthday() {
  const n = new Date();
  let t = new Date(n.getFullYear(), MONTH - 1, DAY);
  if (n >= t) t = new Date(n.getFullYear() + 1, MONTH - 1, DAY);
  return t;
}
const pad = v => String(v).padStart(2, '0');
function tick() {
  if (isBirthday()) return render();
  const s = Math.max(0, Math.floor((nextBirthday() - new Date()) / 1000));
  $('d').textContent = Math.floor(s / 86400);
  $('h').textContent = pad(Math.floor(s % 86400 / 3600));
  $('m').textContent = pad(Math.floor(s % 3600 / 60));
  $('s').textContent = pad(s % 60);
}
function render() {
  clearInterval(timer);
  if (opened) return;
  const b = isBirthday();
  $('locked').classList.toggle('hidden', b);
  $('ready').classList.toggle('hidden', !b);
  if (!b) { tick(); timer = setInterval(tick, 1000); }
}

// 🎁 click to open
$('gift').addEventListener('click', function () {
  if (opened) return;
  opened = true;
  this.classList.add('open');
  $('tap').style.visibility = 'hidden';
  for (let i = 0; i < 40; i++) setTimeout(heart, i * 60);
  setTimeout(() => {
    $('ready').classList.add('hidden');
    const m = $('msg');
    m.classList.remove('hidden');
    [...m.children].forEach((el, i) => setTimeout(() => el.classList.add('show'), 300 + i * 900));
  }, 1300);
});

addEventListener('hashchange', render);
render();