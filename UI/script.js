const track = document.getElementById('watthai');
const items = Array.from(document.querySelectorAll('.wat-item'));
const colButtons = Array.from(document.querySelectorAll('[data-cols]'));
const autoplayToggle = document.getElementById('autoplayToggle');
const dotsContainer = document.getElementById('dots');

let cols = Number(track.dataset.cols || 3);
let currentPage = 0;
let autoplay = autoplayToggle.checked;
let intervalId = null;

const pageCount = () => Math.max(1, Math.ceil(items.length / cols));

function renderDots() {
  dotsContainer.innerHTML = '';
  const total = pageCount();
  for (let i = 0; i < total; i += 1) {
    const dot = document.createElement('div');
    dot.className = `dot${i === currentPage ? ' active' : ''}`;
    dot.dataset.index = String(i);
    dotsContainer.appendChild(dot);
  }
}

function updateVisibleItems() {
  const total = pageCount();
  if (currentPage >= total) currentPage = 0;
  const startIndex = currentPage * cols;
  const endIndex = startIndex + cols;

  items.forEach((item, index) => {
    if (index >= startIndex && index < endIndex) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }
  });

  renderDots();
}

function goToPage(index) {
  const total = pageCount();
  if (total === 0) return;
  const normalized = ((index % total) + total) % total;
  currentPage = normalized;
  updateVisibleItems();
}

function setColumns(nextCols) {
  cols = nextCols;
  track.dataset.cols = String(cols);
  colButtons.forEach((btn) => {
    if (btn.dataset.cols === String(cols)) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  currentPage = 0;
  updateVisibleItems();
}

function startAutoplay() {
  if (intervalId) clearInterval(intervalId);
  intervalId = setInterval(() => {
    goToPage(currentPage + 1);
  }, 3000);
}

function stopAutoplay() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

colButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const value = Number(btn.dataset.cols || '3');
    setColumns(value);
  });
});

autoplayToggle.addEventListener('change', (e) => {
  autoplay = e.target.checked;
  if (autoplay) {
    startAutoplay();
  } else {
    stopAutoplay();
  }
});

dotsContainer.addEventListener('click', (e) => {
  const target = e.target;
  if (target.classList.contains('dot') && target.dataset.index) {
    goToPage(Number(target.dataset.index));
  }
});

setColumns(cols);
if (autoplay) {
  startAutoplay();
}

