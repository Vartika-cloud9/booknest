// =============================================
//  BookNest — Pure Frontend JS (No Node/MongoDB)
//  All data is stored in localStorage
// =============================================

// ---- BOOK DATA (30 books) ----
const BOOKS_DATA = [
  { id:'b1', title:'To Kill a Mockingbird', author:'Harper Lee', genre:'Fiction', year:1960, pages:281, rating:4.8, cover:'https://covers.openlibrary.org/b/id/8810494-L.jpg', description:'A classic novel set in the American South during the 1930s, following young Scout Finch as her father, Atticus Finch, defends a Black man falsely accused of a crime. A timeless exploration of justice and moral courage.', tags:['classic','justice','coming-of-age'] },
  { id:'b2', title:'1984', author:'George Orwell', genre:'Fiction', year:1949, pages:328, rating:4.7, cover:'https://covers.openlibrary.org/b/id/8575708-L.jpg', description:'A chilling dystopian novel about totalitarianism, surveillance, and the destruction of truth. Winston Smith lives in a world where Big Brother watches everything and history is rewritten daily.', tags:['dystopia','classic','political'] },
  { id:'b3', title:'The Great Gatsby', author:'F. Scott Fitzgerald', genre:'Fiction', year:1925, pages:180, rating:4.2, cover:'https://covers.openlibrary.org/b/id/8432807-L.jpg', description:'A portrait of the Jazz Age in all of its decadence and excess, following the enigmatic Jay Gatsby and his obsession with the beautiful Daisy Buchanan.', tags:['classic','american-dream','romance'] },
  { id:'b4', title:'The Kite Runner', author:'Khaled Hosseini', genre:'Fiction', year:2003, pages:372, rating:4.7, cover:'https://covers.openlibrary.org/b/id/8370661-L.jpg', description:'A powerful story of friendship, betrayal, and redemption set against the backdrop of Afghanistan\'s tumultuous history from the peaceful days before the Soviet invasion.', tags:['friendship','redemption','afghanistan'] },
  { id:'b5', title:'Harry Potter and the Philosopher\'s Stone', author:'J.K. Rowling', genre:'Fantasy', year:1997, pages:309, rating:4.9, cover:'https://covers.openlibrary.org/b/id/10110415-L.jpg', description:'The magical story of a young orphan boy who discovers on his 11th birthday that he is a wizard and is accepted into Hogwarts School of Witchcraft and Wizardry. The beginning of an unforgettable journey.', tags:['magic','school','adventure'] },
  { id:'b6', title:'The Hobbit', author:'J.R.R. Tolkien', genre:'Fantasy', year:1937, pages:310, rating:4.7, cover:'https://covers.openlibrary.org/b/id/9255566-L.jpg', description:'The beloved prequel to The Lord of the Rings, following Bilbo Baggins on an unexpected adventure with a group of dwarves and the wizard Gandalf to reclaim treasure from the dragon Smaug.', tags:['adventure','dragons','classic'] },
  { id:'b7', title:'A Game of Thrones', author:'George R.R. Martin', genre:'Fantasy', year:1996, pages:694, rating:4.8, cover:'https://covers.openlibrary.org/b/id/8383328-L.jpg', description:'Noble families fight for control of the Iron Throne of the Seven Kingdoms, while an ancient evil awakens beyond the kingdom\'s northern borders and an exiled princess plots a return to power.', tags:['epic','politics','dragons'] },
  { id:'b8', title:'And Then There Were None', author:'Agatha Christie', genre:'Mystery', year:1939, pages:256, rating:4.7, cover:'https://covers.openlibrary.org/b/id/9256192-L.jpg', description:'Ten strangers are lured to an isolated island and begin to die one by one. The world\'s best-selling mystery novel and the best-selling crime novel of all time — a masterpiece of suspense.', tags:['suspense','island','classic'] },
  { id:'b9', title:'The Girl with the Dragon Tattoo', author:'Stieg Larsson', genre:'Mystery', year:2005, pages:644, rating:4.5, cover:'https://covers.openlibrary.org/b/id/7984916-L.jpg', description:'A journalist and a hacker investigate a decades-old disappearance in a wealthy Swedish family. A dark, gripping crime novel that became a worldwide sensation.', tags:['crime','sweden','hacking'] },
  { id:'b10', title:'Gone Girl', author:'Gillian Flynn', genre:'Thriller', year:2012, pages:422, rating:4.4, cover:'https://covers.openlibrary.org/b/id/7857731-L.jpg', description:'On the morning of their fifth wedding anniversary, Nick Dunne\'s wife Amy goes missing. The police immediately suspect Nick, but the truth is far more complicated and twisted than anyone imagined.', tags:['psychological','marriage','twists'] },
  { id:'b11', title:'Dune', author:'Frank Herbert', genre:'Science Fiction', year:1965, pages:688, rating:4.8, cover:'https://covers.openlibrary.org/b/id/10983096-L.jpg', description:'Set in the distant future, noble families fight for control of the desert planet Arrakis — the only source of the most valuable substance in the universe. A landmark of science fiction literature.', tags:['space','politics','ecology'] },
  { id:'b12', title:'The Hitchhiker\'s Guide to the Galaxy', author:'Douglas Adams', genre:'Science Fiction', year:1979, pages:224, rating:4.6, cover:'https://covers.openlibrary.org/b/id/8391762-L.jpg', description:'Seconds before Earth is demolished to make way for a hyperspace bypass, Arthur Dent is whisked into space, beginning an extraordinary and hilarious journey across the universe.', tags:['humor','space','classic'] },
  { id:'b13', title:'Ender\'s Game', author:'Orson Scott Card', genre:'Science Fiction', year:1985, pages:352, rating:4.6, cover:'https://covers.openlibrary.org/b/id/8228691-L.jpg', description:'A gifted child is sent to a school in space to train as a military commander in the war against an alien species called the Buggers. A brilliant exploration of strategy, leadership, and childhood.', tags:['war','strategy','children'] },
  { id:'b14', title:'Pride and Prejudice', author:'Jane Austen', genre:'Romance', year:1813, pages:432, rating:4.8, cover:'https://covers.openlibrary.org/b/id/8397929-L.jpg', description:'The witty and beloved story of Elizabeth Bennet and Mr. Darcy, whose first impressions of each other are wildly mistaken as they navigate love, class, and family in Regency England.', tags:['classic','regency','social-commentary'] },
  { id:'b15', title:'Me Before You', author:'Jojo Moyes', genre:'Romance', year:2012, pages:369, rating:4.5, cover:'https://covers.openlibrary.org/b/id/8575708-L.jpg', description:'Louisa Clark takes a job caring for Will Traynor, a young man left paralyzed after an accident. Their unlikely friendship turns into an unexpected, heartbreaking love story.', tags:['tearjerker','love','disability'] },
  { id:'b16', title:'The Fault in Our Stars', author:'John Green', genre:'Romance', year:2012, pages:313, rating:4.6, cover:'https://covers.openlibrary.org/b/id/8432807-L.jpg', description:'Hazel Grace Lancaster, a 16-year-old cancer patient, meets and falls in love with Gus Waters at a cancer support group. A heart-wrenching and beautiful love story about living life fully.', tags:['ya','cancer','love'] },
  { id:'b17', title:'The Diary of a Young Girl', author:'Anne Frank', genre:'Biography', year:1947, pages:283, rating:4.8, cover:'https://covers.openlibrary.org/b/id/9819461-L.jpg', description:'The remarkable diary kept by Anne Frank while she and her family hid from the Nazis for two years during WWII. One of the most moving and important books of the 20th century.', tags:['WWII','holocaust','history'] },
  { id:'b18', title:'Steve Jobs', author:'Walter Isaacson', genre:'Biography', year:2011, pages:656, rating:4.5, cover:'https://covers.openlibrary.org/b/id/7347906-L.jpg', description:'Based on more than forty interviews with Steve Jobs as well as interviews with family members, friends, colleagues, and competitors, this is the definitive portrait of the ultimate icon of inventiveness.', tags:['tech','apple','entrepreneurship'] },
  { id:'b19', title:'Educated', author:'Tara Westover', genre:'Biography', year:2018, pages:352, rating:4.7, cover:'https://covers.openlibrary.org/b/id/9255566-L.jpg', description:'A memoir about a young girl who grows up in a survivalist family in the mountains of Idaho and goes on to earn a PhD from Cambridge University — a testament to the power of education.', tags:['memoir','education','family'] },
  { id:'b20', title:'Sapiens: A Brief History of Humankind', author:'Yuval Noah Harari', genre:'History', year:2011, pages:443, rating:4.7, cover:'https://covers.openlibrary.org/b/id/8432751-L.jpg', description:'A bold and sweeping account of humankind from its humble beginnings in the Stone Age to the political and technological revolutions that have defined the modern world. Utterly fascinating.', tags:['evolution','civilization','anthropology'] },
  { id:'b21', title:'The Book Thief', author:'Markus Zusak', genre:'Historical Fiction', year:2005, pages:552, rating:4.8, cover:'https://covers.openlibrary.org/b/id/8375822-L.jpg', description:'Set in Nazi Germany, the story of Liesel Meminger, a foster girl who finds solace by stealing books and sharing them with others during the bombing of Munich — narrated by Death itself.', tags:['WWII','books','death'] },
  { id:'b22', title:'All the Light We Cannot See', author:'Anthony Doerr', genre:'Historical Fiction', year:2014, pages:544, rating:4.7, cover:'https://covers.openlibrary.org/b/id/9256192-L.jpg', description:'Winner of the Pulitzer Prize. A blind French girl and a German boy whose paths collide in occupied France during WWII — a beautifully written tale of war, survival, and human connection.', tags:['WWII','france','pulitzer'] },
  { id:'b23', title:'Memoirs of a Geisha', author:'Arthur Golden', genre:'Historical Fiction', year:1997, pages:434, rating:4.4, cover:'https://covers.openlibrary.org/b/id/8391762-L.jpg', description:'The story of a poor girl from a fishing village who becomes one of Japan\'s most celebrated geisha, set against the backdrop of 1930s and 1940s Japan before and after WWII.', tags:['japan','culture','women'] },
  { id:'b24', title:'Atomic Habits', author:'James Clear', genre:'Self Help', year:2018, pages:320, rating:4.8, cover:'https://covers.openlibrary.org/b/id/10756129-L.jpg', description:'A proven framework for improving every day by 1%. James Clear reveals practical strategies to help you form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.', tags:['habits','productivity','psychology'] },
  { id:'b25', title:'The Power of Now', author:'Eckhart Tolle', genre:'Self Help', year:1997, pages:229, rating:4.5, cover:'https://covers.openlibrary.org/b/id/8370661-L.jpg', description:'A guide to spiritual enlightenment, exploring the importance of living in the present moment and freeing yourself from the pain-body and the compulsive thinking of the mind.', tags:['mindfulness','spirituality','self-help'] },
  { id:'b26', title:'Thinking, Fast and Slow', author:'Daniel Kahneman', genre:'Non-Fiction', year:2011, pages:499, rating:4.6, cover:'https://covers.openlibrary.org/b/id/7347906-L.jpg', description:'Nobel Prize winner Daniel Kahneman takes us on a groundbreaking tour of the mind, explaining the two systems that drive the way we think — and how to make better decisions.', tags:['psychology','decision-making','neuroscience'] },
  { id:'b27', title:'The Psychology of Money', author:'Morgan Housel', genre:'Non-Fiction', year:2020, pages:256, rating:4.7, cover:'https://covers.openlibrary.org/b/id/10756129-L.jpg', description:'Timeless lessons on wealth, greed, and happiness through 19 short stories exploring the strange ways people think about money — and how to think about it better.', tags:['finance','psychology','investing'] },
  { id:'b28', title:'The Alchemist', author:'Paulo Coelho', genre:'Fiction', year:1988, pages:197, rating:4.6, cover:'https://covers.openlibrary.org/b/id/9255566-L.jpg', description:'A philosophical novel about a young Andalusian shepherd who dreams of finding worldly treasure. A timeless fable about following your dreams and listening to your heart.', tags:['philosophy','dreams','journey'] },
  { id:'b29', title:'The Da Vinci Code', author:'Dan Brown', genre:'Thriller', year:2003, pages:489, rating:4.3, cover:'https://covers.openlibrary.org/b/id/7857731-L.jpg', description:'When the curator of the Louvre is found murdered, Harvard professor Robert Langdon discovers a conspiracy involving the Holy Grail, secret societies, and the Catholic Church.', tags:['conspiracy','art','history'] },
  { id:'b30', title:'Brave New World', author:'Aldous Huxley', genre:'Science Fiction', year:1932, pages:311, rating:4.4, cover:'https://covers.openlibrary.org/b/id/8575708-L.jpg', description:'A dystopian novel set in a futuristic World State where citizens are conditioned to be happy consumers, and individuality is suppressed in favor of stability and pleasure.', tags:['dystopia','classic','society'] },
];

const GENRES = ['Fiction','Fantasy','Mystery','Thriller','Science Fiction','Romance','Biography','History','Historical Fiction','Non-Fiction','Self Help'];
const GENRE_ICONS = {'Fiction':'📖','Fantasy':'🧙','Mystery':'🔍','Thriller':'😱','Science Fiction':'🚀','Romance':'❤️','Biography':'👤','History':'🏛️','Historical Fiction':'🗺️','Non-Fiction':'📰','Self Help':'💪'};

// ---- STATE ----
let state = {
  currentPage: 'home',
  currentBookId: null,
  searchQuery: '',
  filterGenre: 'All',
  filterSort: 'rating',
  currentUser: null,
  users: [],
  reviews: {},        // bookId -> [{username, rating, comment, date}]
  readingList: [],    // book ids
  favorites: [],      // book ids
  starRating: 0,
  regError: '',
  loginError: '',
};

// ---- LOCALSTORAGE ----
function saveState() {
  localStorage.setItem('bn_users', JSON.stringify(state.users));
  localStorage.setItem('bn_reviews', JSON.stringify(state.reviews));
  if (state.currentUser) {
    localStorage.setItem('bn_user_' + state.currentUser.username + '_rl', JSON.stringify(state.readingList));
    localStorage.setItem('bn_user_' + state.currentUser.username + '_fav', JSON.stringify(state.favorites));
    localStorage.setItem('bn_session', JSON.stringify(state.currentUser));
  }
}
function loadState() {
  state.users = JSON.parse(localStorage.getItem('bn_users') || '[]');
  state.reviews = JSON.parse(localStorage.getItem('bn_reviews') || '{}');
  const sess = localStorage.getItem('bn_session');
  if (sess) {
    state.currentUser = JSON.parse(sess);
    state.readingList = JSON.parse(localStorage.getItem('bn_user_' + state.currentUser.username + '_rl') || '[]');
    state.favorites = JSON.parse(localStorage.getItem('bn_user_' + state.currentUser.username + '_fav') || '[]');
  }
}

// ---- TOAST ----
function showToast(msg, type='success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast ' + type + ' show';
  setTimeout(() => t.className = 'toast', 2800);
}

// ---- NAVIGATION ----
function goTo(page, bookId=null) {
  state.currentPage = page;
  state.currentBookId = bookId;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  window.scrollTo(0,0);
  render();
}

// ---- RENDER DISPATCHER ----
function render() {
  renderNav();
  switch(state.currentPage) {
    case 'home':     renderHome(); break;
    case 'browse':   renderBrowse(); break;
    case 'detail':   renderDetail(); break;
    case 'recommend':renderRecommend(); break;
    case 'profile':  renderProfile(); break;
    case 'login':    renderLogin(); break;
    case 'register': renderRegister(); break;
  }
}

// ---- NAV ----
function renderNav() {
  const u = state.currentUser;
  document.getElementById('nav-links').innerHTML = `
    <a onclick="goTo('home')" class="${state.currentPage==='home'?'active':''}">Home</a>
    <a onclick="goTo('browse')" class="${state.currentPage==='browse'?'active':''}">Browse</a>
    ${u ? `
      <a onclick="goTo('recommend')" class="${state.currentPage==='recommend'?'active':''}">For You</a>
      <a onclick="goTo('profile')" class="${state.currentPage==='profile'?'active':''}">My Library</a>
      <a onclick="logout()" class="nav-btn">Logout (${u.username})</a>
    ` : `
      <a onclick="goTo('login')">Login</a>
      <a onclick="goTo('register')" class="nav-btn">Sign Up</a>
    `}
  `;
}

// ---- HOME ----
function renderHome() {
  const featured = [...BOOKS_DATA].sort((a,b) => b.rating - a.rating).slice(0,8);
  document.getElementById('hero-search').value = '';
  document.getElementById('featured-grid').innerHTML = featured.map(bookCard).join('');
  document.getElementById('genre-grid').innerHTML = GENRES.map(g => `
    <div class="genre-card" onclick="browseByGenre('${g}')">
      <span class="gi">${GENRE_ICONS[g]||'📚'}</span>
      <span class="gn">${g}</span>
    </div>
  `).join('');
  document.getElementById('cta-section').style.display = state.currentUser ? 'none' : 'block';
}

// ---- BROWSE ----
function renderBrowse() {
  let books = [...BOOKS_DATA];
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    books = books.filter(b => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q));
  }
  if (state.filterGenre && state.filterGenre !== 'All') {
    books = books.filter(b => b.genre === state.filterGenre);
  }
  if (state.filterSort === 'rating') books.sort((a,b) => b.rating - a.rating);
  else if (state.filterSort === 'title') books.sort((a,b) => a.title.localeCompare(b.title));
  else if (state.filterSort === 'year') books.sort((a,b) => b.year - a.year);

  document.getElementById('browse-search').value = state.searchQuery;
  document.getElementById('browse-genre').value = state.filterGenre;
  document.getElementById('browse-sort').value = state.filterSort;
  document.getElementById('browse-count').textContent = `${books.length} book${books.length!==1?'s':''} found`;

  const grid = document.getElementById('browse-grid');
  if (books.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">🔍</div><h3>No books found</h3><p>Try a different search or filter</p><button class="btn btn-primary" onclick="clearFilters()">Clear Filters</button></div>`;
  } else {
    grid.innerHTML = books.map(bookCard).join('');
  }
}

function clearFilters() {
  state.searchQuery = ''; state.filterGenre = 'All';
  renderBrowse();
}
function browseByGenre(g) {
  state.filterGenre = g; state.searchQuery = '';
  goTo('browse');
}
function doSearch(q) { state.searchQuery = q; goTo('browse'); }

// ---- BOOK CARD HTML ----
function bookCard(b) {
  const revs = state.reviews[b.id] || [];
  const avg = revs.length ? (revs.reduce((s,r)=>s+r.rating,0)/revs.length).toFixed(1) : b.rating;
  return `
    <div class="book-card" onclick="goTo('detail','${b.id}')">
      <div class="book-cover">
        <img src="${b.cover}" alt="${b.title}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div class="cover-fallback" style="display:none">📚</div>
        <div class="book-overlay"><span>View Details</span></div>
      </div>
      <div class="book-info">
        <div class="book-title">${b.title}</div>
        <div class="book-author">by ${b.author}</div>
        <div class="book-meta">
          <span class="genre-badge">${b.genre}</span>
          <span class="rating-badge">⭐ ${avg}</span>
        </div>
      </div>
    </div>`;
}

// ---- DETAIL ----
function renderDetail() {
  const b = BOOKS_DATA.find(x => x.id === state.currentBookId);
  if (!b) { goTo('home'); return; }
  const revs = state.reviews[b.id] || [];
  const avg = revs.length ? (revs.reduce((s,r)=>s+r.rating,0)/revs.length).toFixed(1) : b.rating;
  const inRL = state.readingList.includes(b.id);
  const inFav = state.favorites.includes(b.id);
  const related = BOOKS_DATA.filter(x => x.genre === b.genre && x.id !== b.id).slice(0,4);

  document.getElementById('detail-content').innerHTML = `
    <div class="detail-back" onclick="goTo('browse')">← Back to Books</div>
    <div class="book-detail-grid">
      <div class="detail-cover">
        <img src="${b.cover}" alt="${b.title}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div class="cover-fallback-lg" style="display:none">📚</div>
        ${state.currentUser ? `
          <div class="detail-actions">
            <button class="btn btn-primary btn-full" onclick="toggleReadingList('${b.id}')">${inRL ? '✓ In Reading List' : '+ Add to Reading List'}</button>
            <button class="btn btn-outline btn-full" onclick="toggleFavorite('${b.id}')">${inFav ? '❤️ Favorited' : '♡ Add to Favorites'}</button>
          </div>
        ` : `<button class="btn btn-primary btn-full" onclick="goTo('login')">Login to Save</button>`}
      </div>
      <div class="detail-info">
        <span class="genre-badge">${b.genre}</span>
        <h1>${b.title}</h1>
        <p class="detail-author">by <strong>${b.author}</strong></p>
        <div class="book-stats-row">
          <div class="bstat"><span class="bstat-val">⭐ ${avg}</span><span class="bstat-lbl">Rating</span></div>
          <div class="bstat"><span class="bstat-val">${revs.length}</span><span class="bstat-lbl">Reviews</span></div>
          <div class="bstat"><span class="bstat-val">${b.year}</span><span class="bstat-lbl">Published</span></div>
          <div class="bstat"><span class="bstat-val">${b.pages}</span><span class="bstat-lbl">Pages</span></div>
        </div>
        <p class="desc-title">About this Book</p>
        <p class="desc-text">${b.description}</p>
        <div class="tags-row">${b.tags.map(t=>`<span class="tag">#${t}</span>`).join('')}</div>
      </div>
    </div>

    <div class="reviews-wrap">
      <h2>Reader Reviews (${revs.length})</h2>
      ${state.currentUser ? `
        <div class="review-form-box">
          <h3>Write a Review</h3>
          <div class="star-selector">
            Your Rating:
            <div class="stars-input" id="star-row">
              ${[1,2,3,4,5].map(i=>`<button class="star-btn" data-val="${i}" onclick="setStars(${i})">★</button>`).join('')}
            </div>
          </div>
          <textarea class="review-textarea" id="review-text" placeholder="Share your thoughts about this book..."></textarea>
          <button class="btn btn-primary" onclick="submitReview('${b.id}')">Post Review</button>
        </div>
      ` : `<p class="login-prompt"><a onclick="goTo('login')">Login</a> to write a review.</p>`}
      <div id="reviews-list">
        ${revs.length === 0
          ? '<p class="no-reviews">No reviews yet. Be the first!</p>'
          : [...revs].reverse().map(r => `
            <div class="review-card">
              <div class="review-head">
                <span class="reviewer">👤 ${r.username}</span>
                <span class="review-stars">${[1,2,3,4,5].map(i=>`<span class="${i<=r.rating?'lit':''}">${i<=r.rating?'★':'☆'}</span>`).join('')}</span>
                <span class="review-date">${r.date}</span>
              </div>
              <p class="review-text">${r.comment}</p>
            </div>`).join('')}
      </div>
    </div>

    ${related.length ? `
      <div style="border-top:2px solid var(--border);padding-top:40px">
        <h2 style="color:var(--primary);margin-bottom:24px">More ${b.genre} Books</h2>
        <div class="books-grid">${related.map(bookCard).join('')}</div>
      </div>` : ''}
  `;
  updateStarUI();
}

function setStars(n) { state.starRating = n; updateStarUI(); }
function updateStarUI() {
  document.querySelectorAll('.star-btn').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.val) <= state.starRating);
  });
}
function submitReview(bookId) {
  if (!state.starRating) { showToast('Please select a star rating!','error'); return; }
  const comment = document.getElementById('review-text').value.trim();
  if (!comment) { showToast('Please write a comment!','error'); return; }
  if (!state.reviews[bookId]) state.reviews[bookId] = [];
  state.reviews[bookId] = state.reviews[bookId].filter(r => r.username !== state.currentUser.username);
  state.reviews[bookId].push({ username: state.currentUser.username, rating: state.starRating, comment, date: new Date().toLocaleDateString('en-IN',{year:'numeric',month:'short',day:'numeric'}) });
  state.starRating = 0;
  saveState();
  showToast('Review posted! ✓');
  renderDetail();
}

function toggleReadingList(id) {
  if (!state.currentUser) { goTo('login'); return; }
  if (state.readingList.includes(id)) {
    state.readingList = state.readingList.filter(x => x !== id);
    showToast('Removed from Reading List');
  } else {
    state.readingList.push(id);
    showToast('Added to Reading List ✓');
  }
  saveState(); renderDetail();
}
function toggleFavorite(id) {
  if (!state.currentUser) { goTo('login'); return; }
  if (state.favorites.includes(id)) {
    state.favorites = state.favorites.filter(x => x !== id);
    showToast('Removed from Favorites');
  } else {
    state.favorites.push(id);
    showToast('Added to Favorites ❤️');
  }
  saveState(); renderDetail();
}
function removeFromRL(id) {
  state.readingList = state.readingList.filter(x => x !== id);
  saveState(); renderProfile();
}

// ---- RECOMMEND ----
function renderRecommend() {
  if (!state.currentUser) { goTo('login'); return; }
  const genres = state.currentUser.genres || [];
  let books = genres.length
    ? BOOKS_DATA.filter(b => genres.includes(b.genre)).sort((a,b)=>b.rating-a.rating).slice(0,12)
    : BOOKS_DATA.sort((a,b)=>b.rating-a.rating).slice(0,12);

  document.getElementById('recommend-genres').innerHTML = genres.length
    ? genres.map(g=>`<span class="genre-badge">${g}</span>`).join('')
    : '<span style="color:rgba(255,255,255,0.6)">No genres set — showing top rated</span>';
  document.getElementById('recommend-grid').innerHTML = books.map(bookCard).join('');
}

// ---- PROFILE ----
function renderProfile() {
  if (!state.currentUser) { goTo('login'); return; }
  const u = state.currentUser;
  const rl = BOOKS_DATA.filter(b => state.readingList.includes(b.id));
  const favs = BOOKS_DATA.filter(b => state.favorites.includes(b.id));

  document.getElementById('profile-content').innerHTML = `
    <div class="profile-hero">
      <div class="profile-avatar">👤</div>
      <div class="profile-info">
        <h2>${u.username}</h2>
        <p>${u.email}</p>
        <div class="profile-genre-row">
          ${(u.genres||[]).length ? (u.genres||[]).map(g=>`<span class="genre-badge">${g}</span>`).join('') : '<span style="opacity:0.6">No genres selected</span>'}
        </div>
      </div>
    </div>
    <div class="profile-stats">
      <div class="pstat"><span class="pstat-val">${rl.length}</span><span class="pstat-lbl">Reading List</span></div>
      <div class="pstat"><span class="pstat-val">${favs.length}</span><span class="pstat-lbl">Favorites</span></div>
      <div class="pstat"><span class="pstat-val">${Object.values(state.reviews).flat().filter(r=>r.username===u.username).length}</span><span class="pstat-lbl">Reviews</span></div>
    </div>

    <div class="profile-section">
      <div class="profile-section-head">
        <h3>📋 My Reading List</h3>
        <button class="btn btn-outline btn-sm" onclick="goTo('recommend')">Get Recommendations</button>
      </div>
      ${rl.length === 0
        ? `<div class="empty-state"><div class="empty-icon">📋</div><h3>Empty Reading List</h3><p>Browse books and add them to your list!</p><button class="btn btn-primary" onclick="goTo('browse')">Browse Books</button></div>`
        : `<div class="books-grid">${rl.map(b => `
            <div class="book-card">
              <div onclick="goTo('detail','${b.id}')">
                <div class="book-cover">
                  <img src="${b.cover}" alt="${b.title}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
                  <div class="cover-fallback" style="display:none">📚</div>
                </div>
                <div class="book-info">
                  <div class="book-title">${b.title}</div>
                  <div class="book-author">by ${b.author}</div>
                </div>
              </div>
              <button class="remove-btn" onclick="removeFromRL('${b.id}')">✕ Remove</button>
            </div>`).join('')}</div>`}
    </div>

    <div class="profile-section">
      <h3>❤️ My Favorites</h3>
      ${favs.length === 0
        ? `<div class="empty-state"><div class="empty-icon">❤️</div><h3>No Favorites Yet</h3><p>Heart a book on its detail page!</p></div>`
        : `<div class="books-grid" style="margin-top:20px">${favs.map(bookCard).join('')}</div>`}
    </div>
  `;
}

// ---- AUTH ----
function renderLogin() {
  document.getElementById('login-error').textContent = state.loginError;
  document.getElementById('login-error').style.display = state.loginError ? 'block' : 'none';
  state.loginError = '';
}
function renderRegister() {
  document.getElementById('reg-error').textContent = state.regError;
  document.getElementById('reg-error').style.display = state.regError ? 'block' : 'none';
  state.regError = '';
}

function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-pass').value;
  const user = state.users.find(u => u.email === email && u.password === btoa(pass));
  if (!user) { state.loginError = 'Invalid email or password.'; renderLogin(); return; }
  state.currentUser = user;
  state.readingList = JSON.parse(localStorage.getItem('bn_user_' + user.username + '_rl') || '[]');
  state.favorites   = JSON.parse(localStorage.getItem('bn_user_' + user.username + '_fav') || '[]');
  saveState();
  showToast('Welcome back, ' + user.username + '! 👋');
  goTo('home');
}

function doRegister() {
  const username = document.getElementById('reg-username').value.trim();
  const email    = document.getElementById('reg-email').value.trim();
  const pass     = document.getElementById('reg-pass').value;
  const pass2    = document.getElementById('reg-pass2').value;
  const genres   = [...document.querySelectorAll('#reg-genres input:checked')].map(i => i.value);

  if (!username || !email || !pass) { state.regError = 'All fields are required.'; renderRegister(); return; }
  if (pass !== pass2) { state.regError = 'Passwords do not match.'; renderRegister(); return; }
  if (pass.length < 6) { state.regError = 'Password must be at least 6 characters.'; renderRegister(); return; }
  if (state.users.find(u => u.email === email || u.username === username)) { state.regError = 'Username or email already exists.'; renderRegister(); return; }

  const newUser = { username, email, password: btoa(pass), genres };
  state.users.push(newUser);
  state.currentUser = newUser;
  state.readingList = []; state.favorites = [];
  saveState();
  showToast('Account created! Welcome, ' + username + ' 🎉');
  goTo('home');
}

function logout() {
  state.currentUser = null; state.readingList = []; state.favorites = [];
  localStorage.removeItem('bn_session');
  showToast('Logged out. See you soon!');
  goTo('home');
}

// ---- INIT ----
loadState();
render();
