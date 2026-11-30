// ===== Случайные фразы =====
const phrases = [
  "Ты круче, чем кажется! 🔥",
  "Даже если сейчас тяжело — ты уже молодец 💪",
  "Все проблемы — временные. А ты — постоянный 🕶️",
  "Ты не обязан быть продуктивным, чтобы быть ценным 🧸",
  "Если что — я рядом. И печеньки тоже 🍪",
  "Ты справилась со всем, что было раньше. Справишься и сейчас 🌟",
  "Плохой день — не плохая жизнь. Всё ок 💙",
  "Ты — главный герой этой истории. Продолжай 🎮",
  "Дыши. Всё идёт по плану (даже если план — просто дышать) 🌬️",
  "Ты заслуживаешь отдыха, а не только достижений 🛋️",
  "Не важно, как медленно ты идёшь — главное, не сдаёшься 🐢",
  "Я в тебя верю больше, чем ты в себя 💖"
];

const phraseEl = document.getElementById('phrase');
const btn = document.getElementById('supportBtn');
let lastIndex = -1;

function showRandomPhrase() {
  let idx;
  do {
    idx = Math.floor(Math.random() * phrases.length);
  } while (idx === lastIndex && phrases.length > 1);
  lastIndex = idx;

  phraseEl.classList.remove('show');
  setTimeout(() => {
    phraseEl.textContent = phrases[idx];
    phraseEl.classList.add('show');
  }, 150);
}

// ===== Конфетти =====
const colors = ['#ff6b9d', '#c44dff', '#4d9fff', '#4dffd2', '#ffe14d', '#ffffff', '#ff4d4d'];

function launchConfetti(count = 60) {
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (6 + Math.random() * 8) + 'px';
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.animationDuration = (2 + Math.random() * 2) + 's';
    piece.style.animationDelay = (Math.random() * 0.3) + 's';
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;

    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 4500);
  }
}

// ===== Обработчик кнопки =====
btn.addEventListener('click', () => {
  launchConfetti();
  showRandomPhrase();
});

// ===== Фоновые пузыри =====
function createBubbles(count = 18) {
  for (let i = 0; i < count; i++) {
    const b = document.createElement('div');
    b.className = 'bubble';
    const size = 20 + Math.random() * 80;
    b.style.width = size + 'px';
    b.style.height = size + 'px';
    b.style.left = Math.random() * 100 + 'vw';
    b.style.animationDuration = (8 + Math.random() * 12) + 's';
    b.style.animationDelay = (Math.random() * 10) + 's';
    document.body.appendChild(b);
  }
}
createBubbles();