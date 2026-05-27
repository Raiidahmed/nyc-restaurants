// ── App logic — no framework needed ───────────────────────────────────────

const grid        = document.getElementById('grid');
const emptyState  = document.getElementById('empty-state');
const countEl     = document.getElementById('restaurant-count');
const searchEl    = document.getElementById('search');
const neighborhoodEl = document.getElementById('filter-neighborhood');
const cuisineEl   = document.getElementById('filter-cuisine');

document.getElementById('last-updated').textContent = LAST_UPDATED;

// Build filter dropdowns from data
function populateFilters() {
  const neighborhoods = [...new Set(RESTAURANTS.map(r => r.neighborhood))].sort();
  const cuisines      = [...new Set(RESTAURANTS.map(r => r.cuisine))].sort();

  neighborhoods.forEach(n => {
    const opt = document.createElement('option');
    opt.value = n;
    opt.textContent = n;
    neighborhoodEl.appendChild(opt);
  });

  cuisines.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    cuisineEl.appendChild(opt);
  });
}

// Render stars
function stars(rating) {
  if (!rating) return '';
  return '★'.repeat(rating) + '☆'.repeat(5 - rating);
}

// Build a single card element
function buildCard(r) {
  const card = document.createElement('div');
  card.className = 'card';

  card.innerHTML = `
    <div class="card-header">
      <span class="card-name">${escHtml(r.name)}</span>
      ${r.rating ? `<span class="card-rating" title="${r.rating}/5">${stars(r.rating)}</span>` : ''}
    </div>
    <div class="card-cuisine">${escHtml(r.cuisine)}</div>
    <div class="card-neighborhood">📍 ${escHtml(r.neighborhood)}</div>
    ${r.note ? `<div class="card-note">${escHtml(r.note)}</div>` : ''}
    ${r.tags && r.tags.length ? `
      <div class="card-tags">
        ${r.tags.map(t => `<span class="tag">${escHtml(t)}</span>`).join('')}
      </div>` : ''}
  `;

  if (r.url) {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => window.open(r.url, '_blank', 'noopener'));
  }

  return card;
}

// Minimal HTML escape — prevents XSS from data
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Filter + render
function render() {
  const query     = searchEl.value.trim().toLowerCase();
  const hood      = neighborhoodEl.value;
  const cuisine   = cuisineEl.value;

  const filtered = RESTAURANTS.filter(r => {
    if (hood    && r.neighborhood !== hood)    return false;
    if (cuisine && r.cuisine      !== cuisine) return false;
    if (query) {
      const haystack = [r.name, r.cuisine, r.neighborhood, r.note, ...(r.tags || [])]
        .join(' ').toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  grid.innerHTML = '';
  filtered.forEach(r => grid.appendChild(buildCard(r)));

  const total = RESTAURANTS.length;
  const shown = filtered.length;
  countEl.textContent = shown === total
    ? `${total} restaurants`
    : `${shown} of ${total} restaurants`;

  emptyState.hidden = filtered.length > 0;
}

// Wire up events
searchEl.addEventListener('input', render);
neighborhoodEl.addEventListener('change', render);
cuisineEl.addEventListener('change', render);

// Init
populateFilters();
render();
