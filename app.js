const STORAGE_KEY = 'nightshelf-state-v1';
const BASE_GENRES = ['Für dich','Weiterschauen','Thriller','Horror','Romantik','Sci-Fi','Non-Fiction','LitRPG','FSK18','2020-2026','Eigene Bücher'];

const profile = {
  favoriteAuthors: ['Sebastian Fitzek','Arno Strobel','Andreas Winkelmann','Freida McFadden','Cody McFadyen','Blake Crouch','Stephen King','Edward Lee','Andy Weir','Liu Cixin','Penelope Douglas','Matt Dinniman'],
  instantBooks: ['Der Insasse','The Martian','The Three-Body Problem','Astrophysics for People in a Hurry','Dungeon Crawler Carl'],
  preferences: {
    topGenres: ['Thriller','Horror','Sci-Fi','LitRPG','Dark Romance','Non-Fiction'],
    lowEnergy: ['fast pace','page turner','accessible'],
    avoid: ['too slow','too complicated'],
    darkLevel: 0.9,
    personalization: 0.95
  }
};

const seedBooks = [
  makeSeed('seed-1','Der Insasse','Sebastian Fitzek',2018,['Thriller'],'https://covers.openlibrary.org/b/isbn/9783426281346-M.jpg',5,'Schneller deutscher Psychothriller mit hohem Sog.'),
  makeSeed('seed-2','Das Kalendermädchen','Sebastian Fitzek',2024,['Thriller'],'',4,'Neuere Spannung mit typischer Fitzek-Dynamik.'),
  makeSeed('seed-3','Die Patientin','Arno Strobel',2021,['Thriller'],'',4,'Straight, direkt, gut für Low-Energy-Lesen.'),
  makeSeed('seed-4','Freunde. Für immer.','Andreas Winkelmann',2024,['Thriller'],'',4,'Mainstream-Spannung für schnelles Eintauchen.'),
  makeSeed('seed-5','The Housemaid','Freida McFadden',2022,['Thriller'],'',5,'Schnell, binge-bar, cliffhangerstark.'),
  makeSeed('seed-6','Shadow Man','Cody McFadyen',2006,['Thriller','FSK18'],'',4,'Härtere Thrillerkost mit dunkler Kante.'),
  makeSeed('seed-7','Dark Matter','Blake Crouch',2016,['Sci-Fi','Thriller'],'',5,'Tempo + Sci-Fi-Idee = sehr hoher Match.'),
  makeSeed('seed-8','Recursion','Blake Crouch',2019,['Sci-Fi','Thriller'],'',5,'High-concept, aber zugänglich.'),
  makeSeed('seed-9','Es','Stephen King',1986,['Horror'],'',4,'Klassischer, atmosphärischer Horror.'),
  makeSeed('seed-10','Shining','Stephen King',1977,['Horror'],'',4,'Vor 1980 erschienen, bleibt aber als Referenz im Seed verborgen.', true),
  makeSeed('seed-11','The Girl Next Door','Jack Ketchum',1989,['Horror','FSK18'],'',4,'Brutal und belastend.'),
  makeSeed('seed-12','The Bighead','Edward Lee',1997,['Horror','FSK18'],'',4,'Extreme-Horror-Anker für hohen Dark-Level.'),
  makeSeed('seed-13','The Martian','Andy Weir',2011,['Sci-Fi'],'',5,'Sehr zugänglich, motivierend, schnell.'),
  makeSeed('seed-14','Project Hail Mary','Andy Weir',2021,['Sci-Fi'],'',5,'Perfekt für deine Mischung aus Flow und Hirn.'),
  makeSeed('seed-15','The Three-Body Problem','Liu Cixin',2008,['Sci-Fi'],'',4,'Deep-Focus-Sci-Fi mit starkem Ideenraum.'),
  makeSeed('seed-16','Death\'s End','Liu Cixin',2010,['Sci-Fi'],'',4,'Komplexer, eher für bewusstes Lesen.'),
  makeSeed('seed-17','Birthday Girl','Penelope Douglas',2018,['Romantik','FSK18'],'',4,'Dark-Romance-Nähe ohne kompletten Extrembereich.'),
  makeSeed('seed-18','Punk 57','Penelope Douglas',2016,['Romantik','FSK18'],'',4,'Dunkler, emotionaler Lesesog.'),
  makeSeed('seed-19','Dungeon Crawler Carl','Matt Dinniman',2020,['LitRPG','Sci-Fi'],'',5,'Sehr hoher Escapism-Fit für dich.'),
  makeSeed('seed-20','Carl\'s Doomsday Scenario','Matt Dinniman',2021,['LitRPG','Sci-Fi'],'',5,'Guter Serien-Weiterleseanker.'),
  makeSeed('seed-21','Outlive','Peter Attia',2023,['Non-Fiction'],'',4,'Gesundheit, Prävention, längerfristige Perspektive.'),
  makeSeed('seed-22','Astrophysics for People in a Hurry','Neil deGrasse Tyson',2017,['Non-Fiction'],'',5,'Kosmos + zugängliche Wissenschaft.'),
  makeSeed('seed-23','Let Them','Mel Robbins',2024,['Non-Fiction'],'',4,'Bekannter Mainstream-Selbststeuerungs-Titel.'),
  makeSeed('seed-24','A Brief History of Time','Stephen Hawking',1988,['Non-Fiction'],'',4,'Kosmos-Klassiker ab 1980er Rahmen.'),
  makeSeed('seed-25','The Body Keeps the Score','Bessel van der Kolk',2014,['Non-Fiction'],'',4,'Etwas schwerer, aber substanziell.'),
  makeSeed('seed-26','Fourth Wing','Rebecca Yarros',2023,['Romantik'],'',4,'Massentauglicher Sog; eher Crossover.'),
  makeSeed('seed-27','Funny Story','Emily Henry',2024,['Romantik'],'',3,'Leichter Gegenpol für harte Phasen.'),
  makeSeed('seed-28','Tender Is the Flesh','Agustina Bazterrica',2017,['Horror','FSK18'],'',4,'Dunkel, verstörend, stark markiert.'),
  makeSeed('seed-29','The Troop','Nick Cutter',2014,['Horror','FSK18'],'',4,'Moderner Gore-nahe Horror.'),
  makeSeed('seed-30','Children of Time','Adrian Tchaikovsky',2015,['Sci-Fi'],'',4,'Deep-Focus, aber lohnend.')
].filter(b => (b.year || 0) >= 1980 || b.hiddenLegacy);

function makeSeed(id, title, author, year, genres, cover, baseRating, blurb, hiddenLegacy=false) {
  return {
    id, title, author, year, genres, cover, baseRating, blurb,
    description: blurb,
    pages: null,
    source: 'seed',
    owned: false,
    hiddenLegacy,
    status: 'ungelesen',
    progress: 0,
    notes: '',
    userRating: null,
    updatedAt: Date.now()
  };
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { books: seedBooks, activeTab: 'Für dich', search: '', syncCompleted: false, lastSpotlightId: null };
  }
  try {
    const state = JSON.parse(raw);
    state.books = mergeBooks(seedBooks, state.books || []);
    return state;
  } catch {
    return { books: seedBooks, activeTab: 'Für dich', search: '', syncCompleted: false, lastSpotlightId: null };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function mergeBooks(seed, existing) {
  const map = new Map();
  [...seed, ...existing].forEach(book => map.set(book.id, { ...map.get(book.id), ...book }));
  return Array.from(map.values());
}

let state = loadState();
const els = {
  tabs: document.getElementById('tabs'),
  grid: document.getElementById('bookGrid'),
  spotlight: document.getElementById('spotlight'),
  searchInput: document.getElementById('searchInput'),
  status: document.getElementById('statusLine'),
  statCatalog: document.getElementById('statCatalog'),
  statOwned: document.getElementById('statOwned'),
  statFinished: document.getElementById('statFinished'),
  dialog: document.getElementById('bookDialog'),
  dialogContent: document.getElementById('dialogContent'),
  manualDialog: document.getElementById('manualDialog'),
  manualForm: document.getElementById('manualForm')
};

function getCover(book) {
  if (book.cover) return book.cover;
  if (book.cover_i) return `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450"><rect width="100%" height="100%" fill="#13161d"/><text x="50%" y="45%" fill="#8892a0" font-family="Arial" font-size="22" text-anchor="middle">${escapeXml(book.title || 'Buch')}</text><text x="50%" y="55%" fill="#67707d" font-family="Arial" font-size="16" text-anchor="middle">${escapeXml(book.author || '')}</text></svg>`);
}
function escapeXml(s=''){ return s.replace(/[<>&"']/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c])); }

function computeFit(book) {
  let score = book.baseRating || 3;
  const text = `${book.title} ${book.author} ${(book.genres||[]).join(' ')}`.toLowerCase();
  profile.favoriteAuthors.forEach(a => { if ((book.author || '').toLowerCase().includes(a.toLowerCase())) score += 1.2; });
  profile.instantBooks.forEach(t => { if ((book.title || '').toLowerCase().includes(t.toLowerCase())) score += 1.4; });
  if ((book.genres||[]).includes('Thriller')) score += 0.8;
  if ((book.genres||[]).includes('Horror')) score += 0.75;
  if ((book.genres||[]).includes('Sci-Fi')) score += 0.7;
  if ((book.genres||[]).includes('LitRPG')) score += 0.8;
  if ((book.genres||[]).includes('FSK18')) score += 0.5 * profile.preferences.darkLevel;
  if ((book.genres||[]).includes('Non-Fiction')) score += 0.35;
  if (book.year >= 2020) score += 0.4;
  if (book.status === 'angefangen') score += 1.5;
  if (book.status === 'fertig') score -= 2;
  if (book.userRating) score += book.userRating - 3;
  return score;
}

function render() {
  renderStats();
  renderTabs();
  renderSpotlight();
  renderGrid();
  saveState();
}

function renderStats() {
  els.statCatalog.textContent = state.books.length;
  els.statOwned.textContent = state.books.filter(b => b.owned).length;
  els.statFinished.textContent = state.books.filter(b => b.status === 'fertig').length;
  els.searchInput.value = state.search || '';
}

function renderTabs() {
  els.tabs.innerHTML = '';
  BASE_GENRES.forEach(tab => {
    const btn = document.createElement('button');
    btn.className = 'chip-btn' + (state.activeTab === tab ? ' active' : '');
    btn.textContent = tab;
    btn.onclick = () => { state.activeTab = tab; render(); };
    els.tabs.appendChild(btn);
  });
}

function getFilteredBooks() {
  const q = (state.search || '').trim().toLowerCase();
  let books = [...state.books].filter(b => !b.hiddenLegacy);
  if (q) {
    books = books.filter(book => `${book.title} ${book.author} ${(book.genres||[]).join(' ')} ${book.description || ''}`.toLowerCase().includes(q));
  }
  switch (state.activeTab) {
    case 'Für dich':
      books = books.sort((a,b) => computeFit(b) - computeFit(a)).slice(0, 40);
      break;
    case 'Weiterschauen':
      books = books.filter(b => b.status === 'angefangen').sort((a,b) => (b.updatedAt||0) - (a.updatedAt||0));
      break;
    case '2020-2026':
      books = books.filter(b => (b.year || 0) >= 2020 && (b.year || 0) <= 2026);
      break;
    case 'FSK18':
      books = books.filter(b => (b.genres || []).includes('FSK18'));
      break;
    case 'Eigene Bücher':
      books = books.filter(b => b.owned || b.source === 'manual');
      break;
    default:
      books = books.filter(b => (b.genres || []).includes(state.activeTab));
  }
  return books;
}

function renderSpotlight() {
  const picks = [...state.books].filter(b => !b.hiddenLegacy).sort((a,b) => computeFit(b) - computeFit(a));
  const book = picks.find(b => b.status !== 'fertig') || picks[0];
  if (!book) {
    els.spotlight.classList.remove('visible');
    return;
  }
  els.spotlight.classList.add('visible');
  els.spotlight.innerHTML = `
    <div class="spotlight-grid">
      <img class="cover" src="${getCover(book)}" alt="${book.title}" />
      <div>
        <p class="eyebrow">Empfehlung</p>
        <h3>${book.title}</h3>
        <p class="muted">${book.author || 'Unbekannt'} · ${book.year || '—'}</p>
        <div class="chips">${(book.genres||[]).map(g => `<span>${g}</span>`).join('')}</div>
        <p class="muted" style="margin-top:10px;">${book.description || book.blurb || 'Keine Beschreibung vorhanden.'}</p>
        <p class="rating-line" style="margin-top:10px;">Interne Passung: ${Math.min(5, Math.max(3, Math.round(computeFit(book))))}★ ${book.userRating ? `· Dein Rating: ${book.userRating}★` : ''}</p>
      </div>
    </div>`;
}

function renderGrid() {
  const books = getFilteredBooks();
  els.grid.innerHTML = books.length ? '' : '<p class="muted">Keine Treffer. Nutze die Online-Suche oder füge ein eigenes Buch hinzu.</p>';
  books.forEach(book => {
    const article = document.createElement('article');
    article.className = 'book-card';
    article.innerHTML = `
      <img class="cover" src="${getCover(book)}" alt="${book.title}" />
      <div class="book-meta">
        <div class="book-title">${book.title}</div>
        <div class="book-author">${book.author || 'Unbekannt'}</div>
        <div class="chips">${(book.genres || []).slice(0,3).map(g => `<span>${g}</span>`).join('')}</div>
        <div class="rating-line">Intern ${book.baseRating || 3}★ ${book.userRating ? `· Du ${book.userRating}★` : ''}</div>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${book.progress || 0}%"></div></div>
      <div class="book-actions">
        <button class="ghost-btn">Details</button>
      </div>`;
    article.querySelector('button').onclick = () => openBookDialog(book.id);
    els.grid.appendChild(article);
  });
}

function openBookDialog(bookId) {
  const book = state.books.find(b => b.id === bookId);
  if (!book) return;
  els.dialogContent.innerHTML = `
    <div class="detail-grid">
      <img class="cover" src="${getCover(book)}" alt="${book.title}" />
      <div class="detail-copy">
        <div>
          <p class="eyebrow">${book.source === 'manual' ? 'Eigenes Buch' : 'Buchdetail'}</p>
          <h3>${book.title}</h3>
          <p class="muted">${book.author || 'Unbekannt'} · ${book.year || '—'}</p>
        </div>
        <div class="chips">${(book.genres || []).map(g => `<span>${g}</span>`).join('')}</div>
        <p>${book.description || book.blurb || 'Keine Beschreibung vorhanden.'}</p>
        <div class="detail-actions">
          <label>Status
            <select id="detailStatus">
              ${['ungelesen','angefangen','fertig'].map(s => `<option value="${s}" ${book.status===s?'selected':''}>${s}</option>`).join('')}
            </select>
          </label>
          <label>Fortschritt
            <input id="detailProgress" type="range" min="0" max="100" value="${book.progress || 0}" />
          </label>
        </div>
        <div class="detail-actions">
          <label>Dein Rating
            <select id="detailRating">
              <option value="">—</option>
              ${[1,2,3,4,5].map(n => `<option value="${n}" ${book.userRating===n?'selected':''}>${n}★</option>`).join('')}
            </select>
          </label>
          <label><input id="detailOwned" type="checkbox" ${book.owned ? 'checked' : ''}/> In meiner Sammlung</label>
        </div>
        <label>Notizen
          <textarea id="detailNotes" placeholder="kurze Gedanken, warum gut / warum Abbruch">${book.notes || ''}</textarea>
        </label>
        <div class="detail-actions">
          <button id="saveDetailBtn" class="primary-btn">Speichern</button>
          <button id="deleteDetailBtn" class="ghost-btn">Entfernen</button>
        </div>
      </div>
    </div>`;
  els.dialog.showModal();
  document.getElementById('saveDetailBtn').onclick = () => {
    Object.assign(book, {
      status: document.getElementById('detailStatus').value,
      progress: Number(document.getElementById('detailProgress').value),
      userRating: document.getElementById('detailRating').value ? Number(document.getElementById('detailRating').value) : null,
      owned: document.getElementById('detailOwned').checked,
      notes: document.getElementById('detailNotes').value,
      updatedAt: Date.now()
    });
    els.dialog.close();
    render();
  };
  document.getElementById('deleteDetailBtn').onclick = () => {
    state.books = state.books.filter(b => b.id !== book.id || b.source === 'seed');
    els.dialog.close();
    render();
  };
}

function addOrUpdateBook(book) {
  const idx = state.books.findIndex(b => b.id === book.id);
  if (idx >= 0) {
    state.books[idx] = { ...state.books[idx], ...book, updatedAt: Date.now() };
  } else {
    state.books.unshift({ ...book, updatedAt: Date.now(), status: book.status || 'ungelesen', progress: book.progress || 0, notes: book.notes || '', userRating: book.userRating || null, owned: book.owned || false });
  }
}

async function searchOnline(query = '') {
  const q = query || state.search || '';
  if (!q.trim()) {
    setStatus('Bitte erst einen Suchbegriff eingeben.');
    return;
  }
  setStatus(`Suche online nach „${q}“…`);
  try {
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=20&fields=key,title,author_name,first_publish_year,cover_i,subject,ratings_average`;
    const res = await fetch(url);
    const data = await res.json();
    const mapped = (data.docs || []).map(normalizeOpenLibraryBook).filter(Boolean);
    mapped.forEach(book => addOrUpdateBook({ ...book, owned: true }));
    state.activeTab = 'Eigene Bücher';
    setStatus(`${mapped.length} Treffer zur Sammlung hinzugefügt.`);
    render();
  } catch (err) {
    console.error(err);
    setStatus('Online-Suche fehlgeschlagen. Prüfe die Internetverbindung.');
  }
}

function normalizeOpenLibraryBook(doc) {
  const title = doc.title;
  if (!title) return null;
  const author = Array.isArray(doc.author_name) ? doc.author_name[0] : doc.author_name || '';
  const year = doc.first_publish_year || null;
  const subjectText = (doc.subject || []).join(' ').toLowerCase();
  const genres = inferGenres(`${title} ${author} ${subjectText}`);
  const baseRating = inferBaseRating({ title, author, genres, year });
  return {
    id: (doc.key || title + author).replace(/[^a-z0-9]/gi,'-').toLowerCase(),
    title,
    author,
    year,
    cover_i: doc.cover_i,
    genres,
    baseRating,
    description: buildDescription(title, author, genres, year),
    source: 'openlibrary'
  };
}

function buildDescription(title, author, genres, year) {
  const parts = [];
  if (genres.includes('FSK18')) parts.push('Hart markiert');
  if (genres.includes('LitRPG')) parts.push('Escapism');
  if (genres.includes('Non-Fiction')) parts.push('Wissensorientiert');
  if (year && year >= 2020) parts.push('aktuell');
  return `${parts.join(' · ') || 'Kuratiert aus Open Library'}${author ? ` · ${author}` : ''}`;
}

function inferGenres(text) {
  const t = text.toLowerCase();
  const genres = [];
  if (/thriller|crime|mystery|suspense|psychological/.test(t)) genres.push('Thriller');
  if (/horror|ghost|haunted|monster|gore|body horror|splatter/.test(t)) genres.push('Horror');
  if (/science fiction|sci-fi|space|cosmos|alien|time travel|dystopia/.test(t)) genres.push('Sci-Fi');
  if (/litrpg|game lit|dungeon|level|progression fantasy/.test(t)) genres.push('LitRPG');
  if (/romance|dark romance|erotic|new adult/.test(t)) genres.push('Romantik');
  if (/astrophysics|physics|health|cosmos|earth|education|science|psychology|habit/.test(t)) genres.push('Non-Fiction');
  if (/gore|splatter|extreme|dark romance|erotic|hardcore|taboo/.test(t)) genres.push('FSK18');
  if (!genres.length) genres.push('Thriller');
  return [...new Set(genres)];
}

function inferBaseRating(book) {
  let rating = 3;
  if (profile.favoriteAuthors.some(a => (book.author || '').toLowerCase().includes(a.toLowerCase()))) rating += 1;
  if ((book.genres || []).includes('Thriller')) rating += 0.6;
  if ((book.genres || []).includes('Sci-Fi')) rating += 0.5;
  if ((book.genres || []).includes('Horror')) rating += 0.5;
  if ((book.genres || []).includes('LitRPG')) rating += 0.7;
  if ((book.genres || []).includes('Non-Fiction')) rating += 0.2;
  if (book.year && book.year >= 2020) rating += 0.2;
  return Math.max(3, Math.min(5, Math.round(rating)));
}

async function syncCatalog() {
  setStatus('Große Kuratur wird geladen … das dauert einen Moment.');
  const plans = [
    {label:'Thriller', queries:['subject:thriller AND first_publish_year:[1980 TO 2026]','author:"Sebastian Fitzek"','author:"Arno Strobel"','author:"Freida McFadden"','author:"Blake Crouch"']},
    {label:'Horror', queries:['subject:horror AND first_publish_year:[1980 TO 2026]','author:"Stephen King"','author:"Edward Lee"']},
    {label:'Sci-Fi', queries:['subject:"science fiction" AND first_publish_year:[1980 TO 2026]','author:"Andy Weir"','author:"Liu Cixin"']},
    {label:'Romantik', queries:['subject:romance AND first_publish_year:[1980 TO 2026]','author:"Penelope Douglas"']},
    {label:'Non-Fiction', queries:['subject:astrophysics','subject:health','subject:earth','subject:education']},
    {label:'LitRPG', queries:['litrpg','"Dungeon Crawler Carl"','subject:"progression fantasy"']}
  ];
  let imported = 0;
  try {
    for (const plan of plans) {
      for (const q of plan.queries) {
        for (let page = 1; page <= 2; page++) {
          const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&page=${page}&limit=100&fields=key,title,author_name,first_publish_year,cover_i,subject,ratings_average`;
          const res = await fetch(url);
          const data = await res.json();
          const docs = (data.docs || []).map(normalizeOpenLibraryBook).filter(Boolean).filter(b => !b.year || b.year >= 1980);
          docs.forEach(book => {
            const before = state.books.length;
            addOrUpdateBook(book);
            if (state.books.length > before) imported += 1;
          });
          setStatus(`${plan.label}: ${imported} Titel lokal gespeichert …`);
        }
      }
    }
    state.syncCompleted = true;
    setStatus(`Synchronisation fertig. ${state.books.length} Titel lokal verfügbar.`);
    render();
  } catch (err) {
    console.error(err);
    setStatus(`Teilweise geladen. Aktuell ${state.books.length} Titel lokal. Bei Bedarf erneut synchronisieren.`);
    render();
  }
}

function setStatus(text) { els.status.textContent = text; }

// events
els.searchInput.addEventListener('input', e => { state.search = e.target.value; render(); });
document.getElementById('onlineSearchBtn').onclick = () => searchOnline();
document.getElementById('syncBtn').onclick = () => syncCatalog();
document.getElementById('lowEnergyBtn').onclick = () => {
  state.search = '';
  state.activeTab = 'Für dich';
  state.books.sort((a,b) => lowEnergyScore(b) - lowEnergyScore(a));
  setStatus('Low-Energy-Modus: schnelle, zugängliche Titel priorisiert.');
  render();
};
document.getElementById('continueBtn').onclick = () => { state.activeTab = 'Weiterschauen'; render(); };
document.getElementById('addManualBtn').onclick = () => els.manualDialog.showModal();
document.getElementById('refreshRecsBtn').onclick = () => { setStatus('Empfehlungen auf Basis deiner Ratings und deines Fortschritts neu gewichtet.'); render(); };
document.getElementById('manualCloseBtn').onclick = () => els.manualDialog.close();
els.manualForm.addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(els.manualForm);
  const book = {
    id: 'manual-' + Date.now(),
    title: fd.get('title'),
    author: fd.get('author'),
    year: Number(fd.get('year')) || null,
    genres: String(fd.get('genres') || '').split(',').map(s => s.trim()).filter(Boolean),
    cover: fd.get('cover'),
    baseRating: 3,
    description: 'Manuell hinzugefügt',
    source: 'manual',
    owned: true
  };
  if (!book.genres.length) book.genres = ['Thriller'];
  addOrUpdateBook(book);
  els.manualForm.reset();
  els.manualDialog.close();
  state.activeTab = 'Eigene Bücher';
  setStatus('Eigenes Buch gespeichert.');
  render();
});

function lowEnergyScore(book) {
  let score = computeFit(book);
  if ((book.genres || []).includes('Non-Fiction')) score -= 0.4;
  if ((book.genres || []).includes('Sci-Fi') && !(book.author || '').includes('Andy Weir')) score -= 0.2;
  if ((book.genres || []).includes('FSK18')) score -= 0.15;
  return score;
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js'));
}

render();
