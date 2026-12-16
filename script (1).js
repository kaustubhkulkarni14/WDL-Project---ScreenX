/* ---------- DATA: title, year, minutes, language, rating, genres, director, cast, story, YouTube id ----------
   Posters: put images in a "posters" folder named like dune-part-two.jpg */
const movies = [
 ["Dune: Part Two",2024,166,"English",8.6,"Sci-Fi,Adventure","Denis Villeneuve","Timothée Chalamet, Zendaya, Rebecca Ferguson","Paul Atreides joins the Fremen and seeks revenge for his family.","Way9Dexny3w"],
 ["Interstellar",2014,169,"English",8.7,"Sci-Fi,Drama","Christopher Nolan","Matthew McConaughey, Anne Hathaway, Jessica Chastain","Explorers cross a wormhole to find humanity a new home.","zSWdZVtXT7E"],
 ["RRR",2022,187,"Telugu",8.0,"Action,Drama","S. S. Rajamouli","N. T. Rama Rao Jr., Ram Charan, Alia Bhatt","Two revolutionaries form a bond while fighting colonial rule.","NgBoMJy386M"],
 ["Oppenheimer",2023,180,"English",8.4,"Drama,Thriller","Christopher Nolan","Cillian Murphy, Emily Blunt, Robert Downey Jr.","The physicist behind the atomic bomb faces what he has built.","uYPbbksJxIg"],
 ["Inception",2010,148,"English",8.8,"Sci-Fi,Thriller","Christopher Nolan","Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page","A thief who enters dreams is asked to plant an idea.","YoHD9XEInc0"],
 ["The Dark Knight",2008,152,"English",9.0,"Action,Thriller","Christopher Nolan","Christian Bale, Heath Ledger, Aaron Eckhart","Batman faces a criminal who wants Gotham in chaos.","EXeTwQWrcwY"],
 ["Parasite",2019,132,"Korean",8.5,"Thriller,Drama,Comedy","Bong Joon Ho","Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong","A poor family works its way into a wealthy household.","5xH0HfJHsaY"],
 ["Spirited Away",2001,125,"Japanese",8.6,"Animation,Adventure","Hayao Miyazaki","Rumi Hiiragi, Miyu Irino, Mari Natsuki","A girl must save her parents in a world of spirits.","ByXuk9QqQkk"],
 ["3 Idiots",2009,170,"Hindi",8.4,"Comedy,Drama","Rajkumar Hirani","Aamir Khan, R. Madhavan, Sharman Joshi","Three engineering students question how success is measured.","K0eDlFX9GMc"],
 ["The Godfather",1972,175,"English",9.2,"Drama,Thriller","Francis Ford Coppola","Marlon Brando, Al Pacino, James Caan","A reluctant son is drawn into his family's crime empire.","sY1S34973zA"]
].map(([title,year,mins,lang,rating,genres,director,cast,story,yt]) =>
 ({title,year,mins,lang,rating,genres:genres.split(","),director,cast,story,yt,
   id:title.toLowerCase().replace(/[^a-z0-9]+/g,"-")}));

const series = [["Orbital Station Zero",2,"Sci-Fi","English",8.4],["Mumbai After Midnight",1,"Thriller","Hindi",7.9],["The Chola Chronicles",3,"Drama, Adventure","Tamil",8.6],["Laugh Track Hostel",2,"Comedy","Hindi",7.6],["Echoes of Kerala",1,"Drama","Malayalam",8.2],["Spirit Line",2,"Horror, Animation","Japanese",8.0]];
const upcoming = [["Neon Monsoon","Hindi","Sci-Fi, Romance"],["The Last Orbit","English","Sci-Fi, Thriller"],["Kaali Raat","Marathi","Horror"],["Velocity 9","Tamil","Action"],["Paper Lanterns","Japanese","Animation, Drama"],["Desert Signal","Malayalam","Adventure, Thriller"]];
const GENRES = ["Action","Sci-Fi","Thriller","Drama","Comedy","Romance","Horror","Adventure","Animation"];

/* ---------- STORAGE ---------- */
function load(key, fallback){ try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch(e){ return fallback; } }
function save(key, value){ try { localStorage.setItem(key, JSON.stringify(value)); } catch(e){} }
let watchlist = load("sx-watchlist", []);
let user = load("sx-user", "");
const filters = { q:"", genre:"All", lang:"", year:"", min:0, sort:"pop" };

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");

/* ---------- COMPONENTS ---------- */
function poster(m){
  const h = (movies.indexOf(m) * 47) % 360;
  return `<div class="poster" style="background:url('posters/${m.id}.jpg'),linear-gradient(160deg,hsl(${h},55%,38%),hsl(${h+60},55%,10%))">${m.title}</div>`;
}
function card(m){
  const on = watchlist.includes(m.id);
  return `<article class="card"><a href="#/movie/${m.id}">${poster(m)}<div class="meta">★ ${m.rating} · ${m.year} · ${m.genres.join(" / ")}</div></a>
    <button class="heart ${on?"on":""}" data-save="${m.id}" aria-label="Watchlist">${on?"♥":"♡"}</button></article>`;
}
const grid = list => list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<p class="muted">Nothing here yet.</p>`;
const options = (list, value) => list.map(([v,label]) => `<option value="${v}" ${String(v)===String(value)?"selected":""}>${label}</option>`).join("");

/* ---------- PAGES ---------- */
function home(){
  const m = movies.find(x => x.id === "inception");
  return `<div class="hero"><div>
      <p class="muted">ENTER THE CINEMATIC UNIVERSE</p>
      <h1>Beyond the<br><span class="grad">Screen.</span></h1>
      <p class="muted">Discover great stories and find your next watch.</p>
      <a class="btn main" href="#/movies">Explore Movies →</a><button class="btn" data-trailer="${m.id}">▶ Watch Trailer</button>
      <p class="meta">Now featuring: <b>${m.title}</b> <span class="star">★ ${m.rating}</span> ${m.year} · ${m.mins} min</p>
    </div><a href="#/movie/${m.id}">${poster(m)}</a></div>
    <section><h2>Trending Now</h2>${grid(movies.slice(0,5))}</section>
    <section><h2>Top Rated</h2>${grid([...movies].sort((a,b)=>b.rating-a.rating).slice(0,5))}</section>`;
}
function results(){
  const f = filters;
  const list = movies.filter(m => m.title.toLowerCase().includes(f.q.toLowerCase())
    && (f.genre==="All" || m.genres.includes(f.genre))
    && (!f.lang || m.lang===f.lang) && (!f.year || m.year==f.year) && m.rating>=f.min);
  if (f.sort==="rating") list.sort((a,b)=>b.rating-a.rating);
  if (f.sort==="year") list.sort((a,b)=>b.year-a.year);
  if (f.sort==="title") list.sort((a,b)=>a.title.localeCompare(b.title));
  return `<p class="muted">${list.length} films found</p><br>${grid(list)}`;
}
function moviesPage(){
  const langs = [...new Set(movies.map(m=>m.lang))].map(l=>[l,l]);
  const years = [...new Set(movies.map(m=>m.year))].sort((a,b)=>b-a).map(y=>[y,y]);
  return `<section><h2>Explore Movies</h2>
    <div class="chips">${["All",...GENRES].map(g=>`<button class="chip ${filters.genre===g?"on":""}" data-genre="${g}">${g}</button>`).join("")}</div>
    <div class="filters">
      <label>Language<select data-filter="lang">${options([["","All languages"],...langs],filters.lang)}</select></label>
      <label>Release year<select data-filter="year">${options([["","Any year"],...years],filters.year)}</select></label>
      <label>Minimum rating<select data-filter="min">${options([[0,"Any rating"],[8,"8+"],[8.5,"8.5+"],[9,"9+"]],filters.min)}</select></label>
      <label>Sort by<select data-filter="sort">${options([["pop","Popularity"],["rating","Rating"],["year","Newest"],["title","Title"]],filters.sort)}</select></label>
    </div><div id="results">${results()}</div></section>`;
}
function detail(id){
  const m = movies.find(x => x.id === id);
  if (!m) return `<section><h2>Movie not found</h2></section>`;
  const on = watchlist.includes(id);
  const similar = movies.filter(x => x!==m && x.genres.some(g=>m.genres.includes(g))).slice(0,5);
  return `<div class="detail">${poster(m)}<div>
      <a class="muted" href="#/movies">← All movies</a><h1>${m.title}</h1>
      <p><span class="star">★ ${m.rating}</span> ${m.year} · ${m.mins} min · ${m.lang}</p>
      <div class="chips">${m.genres.map(g=>`<span class="chip">${g}</span>`).join("")}</div>
      <p class="muted">${m.story}</p><br>
      <p><span class="muted">Director:</span> ${m.director}</p><p><span class="muted">Cast:</span> ${m.cast}</p>
      <button class="btn main" data-trailer="${id}">▶ Watch Trailer</button>
      <button class="btn" data-save="${id}">${on?"♥ Remove from Watchlist":"♡ Add to Watchlist"}</button>
    </div></div><section><h2>You may also like</h2>${grid(similar)}</section>`;
}
const seriesPage = () => `<section><h2>Series</h2><p class="muted">Sample listings.</p><br><div class="grid">${series.map(([t,s,g,l,r])=>`<div class="box"><p class="muted">${s} season${s>1?"s":""}</p><h3>${t}</h3><p class="muted">${g} · ${l}</p><p>★ ${r}</p></div>`).join("")}</div></section>`;
const genresPage = () => `<section><h2>Pick a Genre</h2><div class="grid">${GENRES.map(g=>`<a class="tile" href="#/movies" data-pick="${g}">${g}<p class="meta">${movies.filter(m=>m.genres.includes(g)).length} films</p></a>`).join("")}</div></section>`;
const upcomingPage = () => `<section><h2>Arriving Soon</h2><p class="muted">Fictional demo entries.</p><br><div class="grid">${upcoming.map(([t,l,g])=>`<div class="box"><p class="muted">${l}</p><h3>${t}</h3><p class="muted">${g}<br>Date TBA · Sample listing</p></div>`).join("")}</div></section>`;
const watchPage = () => `<section><h2>Your Watchlist</h2>${grid(movies.filter(m=>watchlist.includes(m.id)))}</section>`;
const loginPage = () => `<section style="max-width:420px;margin:auto"><h2>${user?"Hi, "+esc(user):"Demo Login"}</h2>${user
  ? `<button class="btn" data-logout>Log out</button>`
  : `<p class="muted">Demo only. Just a display name, no password.</p><br><form id="login"><input id="name" placeholder="Your name" required><button class="btn main">Continue</button></form>`}</section>`;

/* ---------- ROUTER ---------- */
function render(){
  const [, page="", id] = location.hash.split("/");
  const pages = { "":home, movies:moviesPage, movie:()=>detail(id), series:seriesPage, genres:genresPage, upcoming:upcomingPage, watchlist:watchPage, login:loginPage };
  $("app").innerHTML = (pages[page] || home)();
  document.querySelectorAll("nav a.link").forEach(a =>
    a.classList.toggle("on", a.getAttribute("href") === "#/" + (page==="movie"?"movies":page)));
  $("loginLink").textContent = user || "Login";
}
function openTrailer(id){
  const m = movies.find(x => x.id === id);
  $("mTitle").textContent = m.title + " · Trailer";
  $("frame").src = "https://www.youtube-nocookie.com/embed/" + m.yt + "?autoplay=1";
  $("ytLink").href = "https://www.youtube.com/watch?v=" + m.yt;
  $("modal").classList.add("open");
}
function closeTrailer(){ $("modal").classList.remove("open"); $("frame").src = "about:blank"; }

/* ---------- EVENTS ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("[data-save],[data-trailer],[data-genre],[data-pick],[data-close],[data-logout]");
  if (e.target.id === "modal") return closeTrailer();
  if (!t) return;
  const d = t.dataset;
  if (d.save){
    watchlist = watchlist.includes(d.save) ? watchlist.filter(x=>x!==d.save) : [...watchlist, d.save];
    save("sx-watchlist", watchlist); render();
  }
  if (d.trailer) openTrailer(d.trailer);
  if (d.genre){ filters.genre = d.genre; render(); }
  if (d.pick) filters.genre = d.pick;
  if ("close" in d) closeTrailer();
  if ("logout" in d){ user = ""; save("sx-user", user); render(); }
});
document.addEventListener("change", e => {
  const key = e.target.dataset.filter;
  if (key){ filters[key] = e.target.value; $("results").innerHTML = results(); }
});
document.addEventListener("submit", e => {
  e.preventDefault();
  user = $("name").value.trim(); save("sx-user", user); render();
});
$("navSearch").addEventListener("input", e => {
  filters.q = e.target.value;
  if (location.hash === "#/movies") $("results").innerHTML = results();
  else location.hash = "#/movies";
});
addEventListener("hashchange", () => { closeTrailer(); render(); scrollTo(0,0); });
render();
