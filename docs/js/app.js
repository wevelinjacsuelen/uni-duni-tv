/* Uni Duni TV: telas e interação */
(function () {
  const S = UD.S, store = UD.store, tmdb = UD.tmdb, engine = UD.engine;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const normTxt = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();

  /* ---------- ícones ---------- */
  const I = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
  const IC = {
    x: I('<path d="M18 6 6 18M6 6l12 12"/>'),
    heart: I('<path d="M12 20s-7-4.4-9.2-8.6C1.2 8.2 3 4.5 6.6 4.5c2 0 3.4 1.1 4.4 2.6 1-1.5 2.4-2.6 4.4-2.6 3.6 0 5.4 3.7 3.8 6.9C19 15.6 12 20 12 20z"/>'),
    up: I('<path d="M12 19V5M5 12l7-7 7 7"/>'),
    skip: I('<path d="M5 5l7 7-7 7zM13 5l7 7-7 7z" fill="currentColor"/>'),
    star: I('<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z" fill="currentColor" stroke="none"/>'),
    sliders: I('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),
    home: I('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
    search: I('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
    bookmark: I('<path d="M6 3h12v18l-6-4-6 4z"/>'),
    user: I('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>'),
    check: I('<path d="M5 12l5 5L20 7"/>'),
    history: I('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>'),
    pause: I('<path d="M9 5v14M15 5v14"/>'),
    sun: I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>'),
    thumbUp: I('<path d="M7 11v9H4v-9zM7 11l4-8c1.7 0 3 1.3 3 3v3h5.2a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 18 20H7"/>'),
    thumbDown: I('<path d="M7 13V4H4v9zM7 13l4 8c1.7 0 3-1.3 3-3v-3h5.2a2 2 0 0 0 2-2.3l-1.2-7A2 2 0 0 0 18 4H7"/>'),
    clap: I('<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 9l1.5-5 16 3.5L21 9M8 4.5l2 4.2M13 5.6l2 3.4"/><path d="M10 13l5 2.5-5 2.5z" fill="currentColor"/>'),
    flame: I('<path d="M12 3c1 3-2 4-2 7a3 3 0 0 0 6 0c0-1-.5-2-1-3 3 1 5 4 5 7a8 8 0 0 1-16 0c0-4 3-6 5-8 .5 1 1 1.5 1 2z"/>'),
    play: I('<path d="M7 4l13 8-13 8z"/>'),
    plus: I('<path d="M12 5v14M5 12h14"/>'),
    edit: I('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
    down: I('<path d="M12 4v12M6 10l6 6 6-6M4 20h16"/>'),
    upload: I('<path d="M12 16V4M6 10l6-6 6 6M4 20h16"/>'),
    chev: I('<path d="M9 6l6 6-6 6"/>'),
    gear: I('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
    sparkle: I('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'),
    refresh: I('<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>'),
    trash: I('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
    key: I('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>')
  };
  const WM = `<span class="wordmark">Uni Duni <span class="tv">TV</span></span>`;
  const TYPE_N = { movie: "Filme", tv: "Série" };

  /* ---------- estado da sessão ---------- */
  const U = {
    tab: "home",
    deck: [], deckLoading: false, deckError: null, mode: null,
    ob: { type: "movie", genre: null, page: 1, items: [], open: null, loading: false },
    search: { q: "", kw: null, seq: 0, similar: null },
    listTab: "want", listType: null, today: { busy: {}, err: {}, histItems: [] },
    undo: null, backupNagged: false
  };

  const screen = $("#screen");
  const nav = $("#nav");

  /* ---------- utilidades ---------- */
  function fmtRuntime(m) {
    if (!m) return "";
    const h = Math.floor(m / 60), r = m % 60;
    return h ? `${h}h${r ? ` ${String(r).padStart(2, "0")}min` : ""}` : `${r}min`;
  }
  function metaLine(it, withType) {
    const parts = [];
    if (withType) parts.push(TYPE_N[it.type]);
    if (it.year) parts.push(esc(it.year));
    if (it.type === "movie" && it.runtime) parts.push(fmtRuntime(it.runtime));
    if (it.type === "tv" && it.seasons) parts.push(`${it.seasons} temporada${it.seasons > 1 ? "s" : ""}`);
    return parts.map(p => `<span>${p}</span>`).join('<span class="dot"></span>');
  }
  const ratingPill = v => v ? `<span class="rating">${IC.star}${String(v.toFixed ? v.toFixed(1) : v).replace(".", ",")}</span>` : "";
  const STATUS_TXT = { want: "Quero ver", watching: "Assistindo", liked: "Assisti e gostei", disliked: "Assisti e não gostei", dropped: "Desisti no meio", dislike: "Não gosto" };
  const REASONS = [["repetitivo", "Ficou repetitivo"], ["enrolou", "Enrolou ou perdeu a graça"], ["parei", "Parei e nunca voltei"], ["cancelada", "Foi cancelada"]];
  const REASON_TXT = Object.fromEntries(REASONS);
  const epLabel = ne => `T${ne[0]}E${ne[1]}`;
  function statusText(r) {
    if (r.status === "watching" && r.type === "tv") {
      const { done, total } = store.progOf(r.k), ne = store.nextEp(r.k);
      if (!total) return "Assistindo";
      return `Assistindo: ${done} de ${total}` + (ne ? ` · próximo ${epLabel(ne)}` : " · em dia");
    }
    return statusText0(r);
  }
  const statusText0 = r => r.status === "dropped" && r.reason && REASON_TXT[r.reason] ? `Desisti: ${REASON_TXT[r.reason].toLowerCase()}` : STATUS_TXT[r.status];

  let toastTimer;
  function toast(msg, action, fn, ms = 4000) {
    const t = $("#toast");
    t.innerHTML = `<span>${esc(msg)}</span>${action ? `<button>${esc(action)}</button>` : ""}`;
    if (action) $("button", t).onclick = () => { t.classList.remove("show"); fn(); };
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), ms);
  }

  /* ---------- janelas por cima (o botão voltar do Android fecha) ---------- */
  const overlays = [];
  function openOverlay(html, { center = false, onClose } = {}) {
    hideToast();
    const ov = document.createElement("div");
    ov.className = "overlay" + (center ? " center" : "");
    ov.innerHTML = html;
    ov.addEventListener("click", e => { if (e.target === ov) closeOverlay(); });
    document.body.appendChild(ov);
    overlays.push({ ov, onClose });
    history.pushState({ ov: overlays.length }, "");
    return ov;
  }
  function closeOverlay() { if (overlays.length) history.back(); }
  window.addEventListener("popstate", () => {
    const o = overlays.pop();
    if (o) { o.ov.remove(); o.onClose && o.onClose(); }
  });

  function askLiked(title, isTv) {
    return new Promise(resolve => {
      let answered = false;
      const ov = openOverlay(`
        <div class="modal">
          <div class="ic">${IC.clap}</div>
          <h2>Você gostou?</h2>
          <p>${title ? esc(title) : "Conte como foi a sua experiência com este título."}</p>
          <div class="two">
            <button class="btn primary" data-a="liked">${IC.thumbUp} Gostei</button>
            <button class="btn" data-a="disliked">${IC.thumbDown} Não gostei</button>
            <button class="btn wide3" data-a="dropped">${IC.pause} Desisti no meio</button>
            ${isTv ? `<button class="btn wide3" data-a="partial">${IC.play} Vi só algumas temporadas</button>` : ""}
          </div>
          <button class="cancel" data-a="">Cancelar</button>
        </div>`, { center: true, onClose: () => { if (!answered) resolve(null); } });
      $$("[data-a]", ov).forEach(b => b.onclick = () => { answered = true; resolve(b.dataset.a || null); closeOverlay(); });
    });
  }

  function askNow(title) {
    return new Promise(resolve => {
      let answered = false;
      const ov = openOverlay(`
        <div class="modal">
          <div class="ic">${IC.history}</div>
          <h2>Foi agora?</h2>
          <p>${title ? esc(title) : ""}</p>
          <p class="muted small" style="margin-top:-4px">Sim registra hoje no Histórico e conta na sequência de dias. Não guarda sem data, e você ajusta depois.</p>
          <div class="two">
            <button class="btn primary" data-n="1">Sim, agora</button>
            <button class="btn" data-n="0">Foi antes</button>
          </div>
        </div>`, { center: true, onClose: () => { if (!answered) resolve(false); } });
      $$("[data-n]", ov).forEach(b => b.onclick = () => { answered = true; resolve(b.dataset.n === "1"); closeOverlay(); });
    });
  }
  // depois de setStatus: se foi "agora", registra no histórico e na sequência
  function logNow(it, r) {
    if (r && r.now) { store.logWatch(it, { kind: "title" }); store.markToday(); }
  }

  function askReason(title) {
    return new Promise(resolve => {
      let answered = false;
      const ov = openOverlay(`
        <div class="modal">
          <h2>Por que desistiu?</h2>
          <p>${title ? esc(title) : ""}</p>
          <div class="reasons">
            ${REASONS.map(([k, t]) => `<button class="btn" data-r="${k}">${t}</button>`).join("")}
          </div>
          <button class="cancel" data-r="">Pular, sem motivo</button>
        </div>`, { center: true, onClose: () => { if (!answered) resolve(""); } });
      $$("[data-r]", ov).forEach(b => b.onclick = () => { answered = true; resolve(b.dataset.r || ""); closeOverlay(); });
    });
  }

  /* pergunta tudo de uma vez: gostou / não gostou / desistiu (+ motivo). Devolve {status, reason} ou null */
  // título que ainda não estreou: não dá para "já assisti", só "quero ver"
  const isUnreleased = it => !!(it && it.date && it.date > dayKey());
  const fmtDate = d => d.split("-").reverse().join("/");
  async function askWatched(title, it, opts = {}) {
    if (isUnreleased(it)) { toast(`Ainda não estreou (${fmtDate(it.date)}). Marcado como Quero ver.`, null, null, 4500); return { status: "want", reason: "" }; }
    const status = await askLiked(title, !!(it && it.type === "tv"));
    if (!status) return null;
    if (status === "partial") return { status: "watching", reason: "", partial: true };
    if (status !== "dropped") {
      if (opts.noNow) return { status, reason: "" };
      await new Promise(r => setTimeout(r, 80));
      return { status, reason: "", now: await askNow(title) };
    }
    await new Promise(r => setTimeout(r, 80)); // deixa a janela anterior fechar
    return { status, reason: await askReason(title) };
  }

  // depois de "vi só algumas temporadas": abre a série para marcar até onde foi
  const openLater = (it, refresh) => setTimeout(() => openDetail(it, { refresh }), 250);

  function confirmBox(title, text, okLabel, danger) {
    return new Promise(resolve => {
      let answered = false;
      const ov = openOverlay(`
        <div class="modal">
          <h2>${esc(title)}</h2><p>${esc(text)}</p>
          <div class="two">
            <button class="btn" data-a="0">Cancelar</button>
            <button class="btn ${danger ? "danger" : "primary"}" data-a="1">${esc(okLabel)}</button>
          </div>
        </div>`, { center: true, onClose: () => { if (!answered) resolve(false); } });
      $$("[data-a]", ov).forEach(b => b.onclick = () => { answered = true; resolve(b.dataset.a === "1"); closeOverlay(); });
    });
  }

  /* ---------- navegação ---------- */
  function hideToast() { $("#toast").classList.remove("show"); }
  function go(tab) {
    hideToast();
    U.tab = tab;
    $$("button", nav).forEach(b => b.classList.toggle("on", b.dataset.tab === tab));
    nav.classList.remove("hidden");
    screen.className = "screen glow-bg";
    screen.scrollTop = 0;
    ({ home: renderHome, today: renderToday, launch: renderLaunch, search: renderSearch, lists: renderLists, profile: renderProfile })[tab]();
  }
  nav.addEventListener("click", e => {
    const b = e.target.closest("button[data-tab]");
    if (b) { if (b.dataset.tab === "lists") U.listOpen = false; go(b.dataset.tab); }
  });

  /* =========================================================
     BOAS-VINDAS (chave do TMDB)
     ========================================================= */
  function renderWelcome() {
    nav.classList.add("hidden");
    screen.className = "screen no-nav glow-bg";
    screen.innerHTML = `
      <div class="welcome">
        <div class="hero">
          <img src="icons/logo-tv.webp" alt="">
          ${WM}
          <p class="muted" style="margin:0">Para quem não sabe o que assistir.</p>
        </div>
        <h2>Antes de começar</h2>
        <p class="muted small" style="margin:0">O app usa o TMDB, um banco de filmes e séries gratuito. Você precisa de uma chave pessoal, que é de graça:</p>
        <ol class="steps">
          <li>Crie uma conta em <a href="https://www.themoviedb.org/signup" target="_blank" rel="noopener">themoviedb.org</a>.</li>
          <li>Entre em <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noopener">Configurações › API</a> e peça uma chave de uso pessoal.</li>
          <li>Copie a "Chave da API" (ou o "Token de leitura") e cole aqui.</li>
        </ol>
        <div class="field">${IC.key}<input id="key" placeholder="Cole sua chave aqui" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(S.apiKey)}"></div>
        <div class="err" id="err"></div>
        <button class="btn primary block" id="go">Entrar</button>
        <p class="note">A chave fica salva só neste celular. Ela não vai para o GitHub nem para o backup.</p>
      </div>`;
    const goBtn = $("#go");
    goBtn.onclick = async () => {
      const key = $("#key").value.trim();
      const err = $("#err");
      if (!key) { err.textContent = "Cole a chave primeiro."; return; }
      goBtn.disabled = true; err.textContent = "";
      try {
        await tmdb.get("/configuration", {}, { key, noCache: true });
        S.apiKey = key; store.save(true);
        S.onboarded ? go("today") : renderOnboarding();
      } catch (e) {
        err.textContent = e.status === 401 ? "Essa chave não funcionou. Confira se copiou inteira." : e.message;
      } finally { goBtn.disabled = false; }
    };
  }

  /* =========================================================
     PRIMEIRO USO
     ========================================================= */
  function renderOnboarding() {
    nav.classList.add("hidden");
    screen.className = "screen no-nav glow-bg";
    const ob = U.ob;
    const gs = UD.GENRES.filter(g => g[ob.type].length);
    screen.innerHTML = `
      <div class="topbar">${WM}</div>
      <div class="seg" id="obType">
        <button data-t="movie" class="${ob.type === "movie" ? "on" : ""}">Filmes</button>
        <button data-t="tv" class="${ob.type === "tv" ? "on" : ""}">Séries</button>
      </div>
      <div class="ob-head">
        <h1>Escolha títulos que combinam com você</h1>
        <p>Toque num pôster e diga se já assistiu, se tem interesse ou se não gosta. Quanto mais avaliar, melhor o app te conhece.</p>
      </div>
      <div class="chips" id="obG">
        <button class="chip ${!ob.genre ? "on" : ""}" data-g="">Todos</button>
        ${gs.map(g => `<button class="chip ${ob.genre === g.k ? "on" : ""}" data-g="${g.k}">${g.e} ${g.n}</button>`).join("")}
      </div>
      <div class="grid" id="obGrid"></div>
      <button class="btn load-more" id="obMore">Carregar mais</button>
      <div class="ob-footer">
        <div class="count" id="obCount"></div>
        <button class="btn primary block" id="obGo">Continuar</button>
      </div>`;

    $("#obType").onclick = e => {
      const b = e.target.closest("button"); if (!b || b.dataset.t === ob.type) return;
      ob.type = b.dataset.t; ob.genre = null; renderOnboarding(); loadOb(true);
    };
    $("#obG").onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      ob.genre = b.dataset.g || null;
      $$(".chip", $("#obG")).forEach(c => c.classList.toggle("on", c === b));
      loadOb(true);
    };
    $("#obMore").onclick = () => loadOb(false);
    $("#obGo").onclick = () => {
      S.onboarded = true; S.type = ob.type; store.save(true);
      U.deck = []; go("home");
    };
    $("#obGrid").onclick = onTile;
    if (!ob.items.length) loadOb(true); else drawOb();
  }

  async function loadOb(reset) {
    const ob = U.ob;
    if (ob.loading) return;
    ob.loading = true;
    if (reset) { ob.page = 1; ob.items = []; ob.open = null; $("#obGrid").innerHTML = `<div style="grid-column:1/-1;display:grid;place-items:center;padding:40px"><div class="spinner"></div></div>`; }
    else ob.page++;
    try {
      const r = await tmdb.discover(ob.type, { genres: ob.genre ? [ob.genre] : [], sort: "vote_count.desc", page: ob.page, minVotes: 300 });
      const have = new Set(ob.items.map(i => i.k));
      ob.items.push(...r.results.filter(i => i.poster && !have.has(i.k)));
      drawOb();
    } catch (e) {
      $("#obGrid").innerHTML = `<p class="err" style="grid-column:1/-1">${esc(e.message)}</p>`;
    } finally { ob.loading = false; }
  }

  function drawOb() {
    const ob = U.ob;
    $("#obGrid").innerHTML = ob.items.map(it => {
      const st = S.items[it.k] && S.items[it.k].status;
      const badge = st ? `<span class="badge">${{ want: IC.heart, liked: IC.thumbUp, disliked: IC.thumbDown, dropped: IC.pause, dislike: IC.x }[st]}</span>` : "";
      let menu = "";
      if (ob.open === it.k) {
        menu = ob.open2 === it.k
          ? `<div class="menu"><div class="muted small" style="text-align:center">Gostou?</div><div class="row"><button data-s="liked">${"👍"}</button><button data-s="disliked">${"👎"}</button></div><button data-s="dropped">⏸ Desisti</button><button data-s="back">Voltar</button></div>`
          : `<div class="menu">
               <button data-s="seen">✓ Assisti</button>
               <button data-s="want" class="want">♡ Tenho interesse</button>
               <button data-s="dislike">✕ Não gosto</button>
               ${st ? `<button data-s="clear">Limpar</button>` : ""}
             </div>`;
      }
      const sub = [it.year, it.vote ? "★ " + String(it.vote.toFixed(1)).replace(".", ",") : ""].filter(Boolean).join(" · ");
      return `<div class="cell" data-k="${it.k}">
        <div class="tile ${st ? "sel-" + st : ""}">
          <img src="${tmdb.img(it.poster, "w342")}" alt="" loading="lazy">
          ${badge}${menu}
        </div>
        <div class="cap"><b>${esc(it.title)}</b><span>${esc(sub)}</span></div>
      </div>`;
    }).join("");
    const n = store.counts().total;
    $("#obCount").textContent = n ? `${n} avaliado${n > 1 ? "s" : ""}${n < 10 ? ". Avalie pelo menos 10 para começar bem." : ". Ótimo, já dá para começar."}` : "Avalie pelo menos 10 para começar bem.";
  }

  function onTile(e) {
    const tile = e.target.closest(".cell"); if (!tile) return;
    const ob = U.ob, k = tile.dataset.k;
    const it = ob.items.find(i => i.k === k);
    const sb = e.target.closest("button[data-s]");
    if (sb) {
      const s = sb.dataset.s;
      if (s === "seen") { ob.open2 = k; drawOb(); return; }
      if (s === "back") { ob.open2 = null; drawOb(); return; }
      if (s === "dropped") {
        ob.open = null; ob.open2 = null; drawOb();
        askReason(it.title).then(r => { store.setStatus(it, "dropped", r); drawOb(); });
        return;
      }
      store.setStatus(it, s === "clear" ? null : s);
      ob.open = null; ob.open2 = null; drawOb(); return;
    }
    ob.open = ob.open === k ? null : k; ob.open2 = null; drawOb();
  }

  /* =========================================================
     INÍCIO (cartões)
     ========================================================= */
  function renderHome() {
    screen.className = "screen fixed glow-bg";
    const f = S.filters;
    const hasF = f.maxRuntime || f.minYear || f.minVote;
    screen.innerHTML = `
      <div class="topbar">
        ${WM}<div class="spacer"></div>
        <button class="icon-btn ${hasF ? "active" : ""}" id="fBtn" aria-label="Filtros">${IC.sliders}</button>
      </div>
      <div class="seg" id="hType" style="margin-bottom:10px">
        <button data-t="movie" class="${S.type === "movie" ? "on" : ""}">Filmes</button>
        <button data-t="tv" class="${S.type === "tv" ? "on" : ""}">Séries</button>
      </div>
      ${U.mode ? `<div class="mode-banner">${IC.sparkle.replace("<svg", '<svg width="18" height="18"')}<span>${esc(U.mode.label)}</span><button id="mOff" aria-label="Sair do atalho">${IC.x.replace("<svg", '<svg width="18" height="18"')}</button></div>` : ""}
      <div class="deck-wrap" id="deck"></div>
      <div class="actions">
        <div class="act-w"><button class="act nope" data-a="nope" aria-label="Não gosto">${IC.x}</button><span>Não gosto</span></div>
        <div class="act-w"><button class="act seen" data-a="seen" aria-label="Já assisti">${IC.up}</button><span>Já assisti</span></div>
        <div class="act-w"><button class="act skip" data-a="skip" aria-label="Pular">${IC.skip}</button><span>Pular</span></div>
        <div class="act-w want"><button class="act want" data-a="want" aria-label="Quero ver">${IC.heart}</button><span>Quero ver</span></div>
      </div>`;
    $("#hType").onclick = e => {
      const b = e.target.closest("button"); if (!b || b.dataset.t === S.type) return;
      S.type = b.dataset.t; store.save();
      if (U.mode) U.mode.page = 0;
      U.deck = []; U.deckError = null; renderHome();
    };
    $("#fBtn").onclick = openFilters;
    if ($("#mOff")) $("#mOff").onclick = () => { U.mode = null; U.deck = []; renderHome(); };
    $$(".act").forEach(b => b.onclick = () => act(b.dataset.a));
    drawDeck();
    fillDeck();
  }

  async function fillDeck() {
    if (U.deckLoading || U.deck.length >= 4) return;
    U.deckLoading = true; U.deckError = null;
    if (!U.deck.length) drawDeck();
    const type = S.type, modeAtStart = U.mode;
    try {
      let got = [];
      for (let tries = 0; tries < 3 && got.length < 2; tries++) {
        const more = await engine.batch(type, U.mode, new Set(U.deck.map(c => c.k).concat(got.map(c => c.k))));
        got = got.concat(more);
      }
      if (type !== S.type || modeAtStart !== U.mode) return; // mudou no meio
      const have = new Set(U.deck.map(c => c.k));
      U.deck.push(...got.filter(c => !have.has(c.k) && !engine.seen(c.k)));
      if (!got.length && !U.deck.length) U.deckError = "empty";
    } catch (e) {
      U.deckError = e.message || "Erro ao buscar sugestões.";
      if (e.status === 401) { S.apiKey = ""; store.save(true); renderWelcome(); return; }
    } finally {
      U.deckLoading = false;
      if (U.tab === "home" && $("#deck")) {
        const needDraw = !$("#deck .card") || $("#deck .card").length < 3;
        if (needDraw) drawDeck();
      }
    }
  }

  function cardHTML(c, i) {
    const gnames = (c.genres || []).map(k => UD.GENRE_BY_KEY[k] && UD.GENRE_BY_KEY[k].n).filter(Boolean);
    const tag = c.explore
      ? `<span class="type-tag explore">✦ Fora da bolha${gnames[0] ? " · " + esc(gnames[0]) : ""}</span>`
      : `<span class="type-tag">${TYPE_N[c.type]}</span>`;
    const why = c.explore ? `Fora da sua bolha${gnames.length ? ": " + gnames.slice(0, 2).join(" e ") : ""}` : c.why;
    return `<div class="card ${i ? "behind" : ""}" data-k="${c.k}" style="transform:translateY(${i * 14}px) scale(${1 - i * 0.05});z-index:${10 - i}">
      <img class="poster" src="${tmdb.img(c.poster, "w780")}" alt="" draggable="false">
      <div class="shade"></div>
      ${tag}
      <div class="stamp want">${IC.heart} Quero ver</div>
      <div class="stamp nope">${IC.x} Não gosto</div>
      <div class="stamp seen">${IC.check} Já assisti</div>
      <div class="info">
        <h2>${esc(c.title)}</h2>
        <div class="meta">${metaLine(c)}${c.vote ? `<span class="dot"></span>${ratingPill(c.vote)}` : ""}</div>
        ${c.overview ? `<p class="ov">${esc(c.overview)}</p>` : ""}
        ${why ? `<div class="why">${esc(why)}</div>` : ""}
      </div>
    </div>`;
  }

  function drawDeck() {
    const el = $("#deck"); if (!el) return;
    if (!U.deck.length) {
      if (U.deckLoading) el.innerHTML = `<div class="empty"><div class="spinner"></div><p class="muted">Escolhendo títulos para você…</p></div>`;
      else if (U.deckError) el.innerHTML = `<div class="empty">${IC.refresh}<p>${U.deckError === "empty" ? (U.mode ? "Esse atalho não achou mais títulos com os filtros atuais." : "Acabaram as sugestões com esses filtros.") : esc(U.deckError)}</p><button class="btn" id="retry">Tentar de novo</button></div>`;
      else el.innerHTML = `<div class="empty"><div class="spinner"></div></div>`;
      if ($("#retry")) $("#retry").onclick = () => { U.deckError = null; fillDeck(); };
      return;
    }
    const show = U.deck.slice(0, 3);
    el.innerHTML = show.map((c, i) => cardHTML(c, i)).reverse().join("");
    bindDrag($(".card:not(.behind)", el));
    // pré-carrega o próximo pôster
    if (U.deck[3]) { const im = new Image(); im.src = tmdb.img(U.deck[3].poster, "w780"); }
  }

  function bindDrag(card) {
    if (!card) return;
    let sx = 0, sy = 0, dx = 0, dy = 0, t0 = 0, dragging = false, id = null;
    const st = { want: $(".stamp.want", card), nope: $(".stamp.nope", card), seen: $(".stamp.seen", card) };
    const clamp = v => Math.max(0, Math.min(1, v));
    card.addEventListener("pointerdown", e => {
      dragging = true; id = e.pointerId; sx = e.clientX; sy = e.clientY; dx = dy = 0; t0 = Date.now();
      card.setPointerCapture(id); card.style.transition = "none";
    });
    card.addEventListener("pointermove", e => {
      if (!dragging || e.pointerId !== id) return;
      dx = e.clientX - sx; dy = e.clientY - sy;
      card.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx / 18}deg)`;
      const vertical = Math.abs(dy) > Math.abs(dx);
      st.want.style.opacity = vertical ? 0 : clamp(dx / 90);
      st.nope.style.opacity = vertical ? 0 : clamp(-dx / 90);
      st.seen.style.opacity = vertical ? clamp(-dy / 100) : 0;
    });
    const end = e => {
      if (!dragging || (e && e.pointerId !== id)) return;
      dragging = false;
      const quick = Date.now() - t0 < 300 && Math.abs(dx) < 8 && Math.abs(dy) < 8;
      if (quick) { resetCard(card); openDetail(U.deck[0], { deck: true }); return; }
      const vertical = Math.abs(dy) > Math.abs(dx);
      if (!vertical && dx > 110) return act("want");
      if (!vertical && dx < -110) return act("nope");
      if (vertical && dy < -120) return act("seen");
      resetCard(card);
    };
    card.addEventListener("pointerup", end);
    card.addEventListener("pointercancel", end);
  }

  function resetCard(card) {
    card.style.transition = "transform .3s cubic-bezier(.2,.8,.2,1)";
    card.style.transform = "";
    $$(".stamp", card).forEach(s => (s.style.opacity = 0));
  }

  function flyOut(card, dir) {
    return new Promise(r => {
      if (!card) return r();
      const w = window.innerWidth;
      const tf = { want: `translate(${w * 1.3}px, -40px) rotate(24deg)`, nope: `translate(${-w * 1.3}px, -40px) rotate(-24deg)`, seen: `translate(0, -120vh)`, skip: `translate(0, 40px) scale(.85)` }[dir];
      const sk = { want: ".stamp.want", nope: ".stamp.nope", seen: ".stamp.seen" }[dir];
      if (sk) $(sk, card).style.opacity = 1;
      card.style.transition = "transform .32s ease-in, opacity .32s";
      card.style.transform = tf;
      if (dir === "skip") card.style.opacity = 0;
      setTimeout(r, 300);
    });
  }

  let busy = false;
  async function act(kind) {
    if (busy || !U.deck.length) return;
    busy = true;
    const it = U.deck[0];
    const card = $("#deck .card:not(.behind)");
    try {
      if (kind === "seen") {
        await flyOut(card, "seen");
        const r = await askWatched(it.title, it);
        if (!r) { drawDeck(); return; }
        commit(it, r.status, r.reason);
        logNow(it, r);
        if (r.partial) openLater(it);
      } else {
        await flyOut(card, kind);
        commit(it, kind === "want" ? "want" : kind === "nope" ? "dislike" : "skip");
      }
    } finally { busy = false; }
  }

  function commit(it, status, reason) {
    let undo;
    if (status === "skip") {
      const prevSkip = S.skips[it.k];
      S.skips[it.k] = Date.now(); store.save();
      undo = () => { if (prevSkip) S.skips[it.k] = prevSkip; else delete S.skips[it.k]; store.save(); };
    } else {
      const prev = store.setStatus(it, status, reason);
      undo = () => store.restore(it.k, prev);
    }
    U.deck = U.deck.filter(c => c.k !== it.k);
    drawDeck();
    fillDeck();
    const msg = { want: "Adicionado a Quero ver", dislike: "Anotado: não gosto", liked: "Assistido e gostou", disliked: "Assistido e não gostou", dropped: "Anotado: desistiu", watching: "Anotado: assistindo", skip: "Pulado: não volta a aparecer" }[status];
    toast(msg, "Desfazer", () => {
      undo();
      U.deck = [it].concat(U.deck.filter(c => c.k !== it.k));
      if (U.tab === "home") drawDeck();
    }, 3500);
    if (!U.backupNagged && S.sinceBackup >= 40) {
      U.backupNagged = true;
      setTimeout(() => toast("Você já avaliou bastante. Faça um backup no Perfil.", "Ir", () => go("profile"), 6000), 3800);
    }
  }

  function openFilters() {
    const f = S.filters;
    const opt = (arr, v) => arr.map(([val, txt]) => `<option value="${val}" ${+v === val ? "selected" : ""}>${txt}</option>`).join("");
    const ov = openOverlay(`
      <div class="sheet"><div class="grab"></div>
        <h2>Filtros</h2>
        <p class="muted small" style="margin:0">Valem para os cartões do Início.</p>
        <label class="lbl">Duração máxima</label>
        <select class="sel" id="fR">${opt([[0, "Qualquer"], [90, "Até 1h30"], [120, "Até 2h"], [150, "Até 2h30"]], f.maxRuntime)}</select>
        <label class="lbl">Lançado a partir de</label>
        <select class="sel" id="fY">${opt([[0, "Qualquer ano"], [1990, "1990"], [2000, "2000"], [2010, "2010"], [2015, "2015"], [2020, "2020"], [2024, "2024"]], f.minYear)}</select>
        <label class="lbl">Nota mínima</label>
        <select class="sel" id="fV">${opt([[0, "Qualquer"], [6, "6 ou mais"], [7, "7 ou mais"], [8, "8 ou mais"]], f.minVote)}</select>
        <div class="detail-actions">
          <button class="btn" id="fClr">Limpar</button>
          <button class="btn primary" id="fOk">Aplicar</button>
        </div>
      </div>`);
    const apply = vals => {
      Object.assign(S.filters, vals); store.save();
      U.deck = []; U.deckError = null; if (U.mode) U.mode.page = 0;
      closeOverlay(); setTimeout(renderHome, 30);
    };
    $("#fOk", ov).onclick = () => apply({ maxRuntime: +$("#fR", ov).value, minYear: +$("#fY", ov).value, minVote: +$("#fV", ov).value });
    $("#fClr", ov).onclick = () => apply({ maxRuntime: 0, minYear: 0, minVote: 0 });
  }

  /* =========================================================
     DETALHES
     ========================================================= */
  async function openDetail(it, ctx = {}) {
    if (!it) return;
    const ov = openOverlay(`<div class="sheet" id="det"><div class="grab"></div><div style="display:grid;place-items:center;padding:60px"><div class="spinner"></div></div></div>`);
    let d = it;
    if ((it.runtime === undefined && it.seasons === undefined) || (it.type === "tv" && !S.tv[it.k])) {
      try { d = Object.assign({}, it, await tmdb.details(it.type, it.id)); store.save(); } catch (e) { /* mostra o que tem */ }
    }
    const sheet = $("#det", ov); if (!sheet) return;
    const rec = S.items[d.k];
    const gnames = d.genreNames && d.genreNames.length ? d.genreNames : (d.genres || []).map(k => UD.GENRE_BY_KEY[k] && UD.GENRE_BY_KEY[k].n).filter(Boolean);
    const buttons = ctx.deck
      ? `<button class="btn" data-d="nope">${IC.x} Não gosto</button>
         <button class="btn primary" data-d="want">${IC.heart} Quero ver</button>
         ${isUnreleased(d) ? "" : `<button class="btn wide" data-d="seen">${IC.check} Já assisti</button>`}`
      : `${rec && rec.status === "want" ? "" : `<button class="btn primary" data-s="want">${IC.heart} Quero ver</button>`}
         ${isUnreleased(d) ? "" : `<button class="btn" data-s="seen">${IC.check} Já assisti</button>`}
         ${rec && rec.status === "dislike" ? "" : `<button class="btn" data-s="dislike">${IC.x} Não gosto</button>`}
         ${d.type === "tv" && !isUnreleased(d) && !(rec && rec.status === "dropped") ? `<button class="btn" data-s="drop">${IC.pause} Desisti desta série</button>` : ""}
         ${rec ? `<button class="btn danger" data-s="clear">${IC.trash} Tirar das listas</button>` : ""}`;
    sheet.innerHTML = `<div class="grab"></div>
      <div class="detail-hero"><img src="${tmdb.img(d.backdrop || d.poster, "w780")}" alt=""></div>
      <h2>${esc(d.title)}</h2>
      ${d.original && d.original !== d.title ? `<div class="muted small">${esc(d.original)}</div>` : ""}
      <div class="meta" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px;color:var(--muted);font-size:14px">${metaLine(d, true)}${d.vote ? `<span class="dot" style="width:3px;height:3px;border-radius:50%;background:currentColor"></span>${ratingPill(d.vote)}` : ""}</div>
      ${isUnreleased(d) ? `<div class="soon-note">Estreia em ${fmtDate(d.date)}. Ainda não dá para marcar como assistido, só como Quero ver.</div>` : ""}
      <div class="status small" id="stLab" style="color:var(--amber-2);margin-top:6px">${rec ? `Na sua lista: ${statusText(rec)}` : ""}</div>
      <div class="detail-genres">${gnames.map(n => `<span>${esc(n)}</span>`).join("")}</div>
      <div class="detail-ov">${d.overview ? esc(d.overview) : "Sinopse não disponível."}${d.overviewEn ? ' <span class="muted small">(sinopse só em inglês)</span>' : ""}</div>
      ${d.cast && d.cast.length ? `<div class="cast">Com ${esc(d.cast.join(", "))}</div>` : ""}
      ${d.type === "tv" ? `<div id="eps"></div>` : ""}
      <div class="detail-actions">${buttons}${d.imdb ? `<a class="btn ghost wide" href="https://www.imdb.com/title/${esc(d.imdb)}/" target="_blank" rel="noopener" style="text-decoration:none;grid-column:span 2">Ver no IMDb ↗</a>` : ""}</div>`;

    if (d.type === "tv") initEps(sheet, d, ctx);
    $$("[data-d]", sheet).forEach(b => b.onclick = () => {
      const a = b.dataset.d; closeOverlay(); setTimeout(() => act(a), 60);
    });
    $$("[data-s]", sheet).forEach(b => b.onclick = async () => {
      const s = b.dataset.s;
      let status = s, reason = "", partial = false, nowR = null;
      if (s === "seen") {
        closeOverlay();
        await new Promise(r => setTimeout(r, 60));
        const r = await askWatched(d.title, d);
        if (!r) return;
        status = r.status; reason = r.reason; partial = !!r.partial; nowR = r;
      } else if (s === "drop") {
        closeOverlay();
        await new Promise(r => setTimeout(r, 60));
        status = "dropped"; reason = await askReason(d.title);
      } else closeOverlay();
      const prev = store.setStatus(d, s === "clear" ? null : status, reason);
      logNow(d, nowR);
      toast(s === "clear" ? "Removido das listas" : `Marcado: ${STATUS_TXT[status]}`, "Desfazer", () => { store.restore(d.k, prev); ctx.refresh && ctx.refresh(); });
      ctx.refresh && ctx.refresh();
      ctx.onRated && ctx.onRated(d, s === "clear" ? null : status);
      if (partial) openLater(d, ctx.refresh);
    });
  }

  /* ---------- episódios (série) ---------- */
  async function afterProgress(d, wasComplete) {
    const rec = S.items[d.k];
    const { done, total } = store.progOf(d.k);
    if (done > 0 && (!rec || rec.status === "want" || rec.status === "dislike")) store.setStatus(d, "watching");
    else if (done === 0 && rec && rec.status === "watching") store.setStatus(d, "want");
    const now = S.items[d.k];
    const complete = total > 0 && done >= total;
    if (!complete || wasComplete || !now || now.status !== "watching") return;
    const t = S.tv[d.k];
    if (t && /^(Ended|Canceled)$/.test(t.st)) {
      await new Promise(r => setTimeout(r, 80));
      const r = await askWatched(d.title, null, { noNow: true });
      if (r) { store.setStatus(d, r.status, r.reason); toast(`Marcado: ${STATUS_TXT[r.status]}`); }
    } else toast(`Você está em dia com ${d.title}`);
  }
  const isComplete = k => { const p = store.progOf(k); return p.total > 0 && p.done >= p.total; };

  async function markNext(k, refresh) {
    const rec = S.items[k], ne = store.nextEp(k); if (!rec || !ne) return;
    const wasC = isComplete(k);
    store.setEps(k, ne[0], [ne[1]], true);
    const entry = store.logWatch(rec, { kind: "ep", s: ne[0], e: ne[1] });
    store.markToday();
    await afterProgress(rec, wasC);
    if (S.items[k] && S.items[k].status === "watching" && !isComplete(k)) {
      toast(`Marcado: ${epLabel(ne)}`, "Desfazer", () => { store.setEps(k, ne[0], [ne[1]], false); store.unlog(x => x.id === entry.id); afterProgress(rec, false); refresh && refresh(); });
    }
    refresh && refresh();
  }

  function initEps(sheet, d, ctx) {
    const box = $("#eps", sheet); if (!box) return;
    const open = new Set(), sd = {}, loading = new Set();
    const lab = () => { const r = S.items[d.k], el = $("#stLab", sheet); if (el) el.textContent = r ? `Na sua lista: ${statusText(r)}` : ""; };
    const draw = () => {
      const t = S.tv[d.k];
      if (!t || !t.sn.length) { box.innerHTML = ""; return; }
      const p = S.prog[d.k] || {}, { done, total } = store.progOf(d.k), today = dayKey();
      box.innerHTML = `<div class="eps-h"><h3>Episódios</h3><span>${done} de ${total} vistos</span></div>
        <div class="eps-when"><span>Ao marcar, registrar no Histórico:</span><button data-w="1" class="${U.epNow ? "on" : ""}">Agora</button><button data-w="0" class="${U.epNow ? "" : "on"}">Sem data</button></div>` + t.sn.map(([n, c]) => {
        const a = store.airedOf(d.k, n, c), w = Math.min(a, (p[n] || []).length), full = a > 0 && w >= a;
        let eps = "";
        if (open.has(n)) {
          eps = loading.has(n) ? `<div class="ss-eps"><div style="display:grid;place-items:center;padding:14px"><div class="spinner"></div></div></div>`
            : `<div class="ss-eps">${(sd[n] || []).map(e => {
              const aired = e.date && e.date <= today, on = (p[n] || []).includes(e.n);
              return `<button class="ep ${on ? "on" : ""}" data-ep="${n}:${e.n}" ${aired ? "" : "disabled"}><span class="bx">${on ? IC.check : ""}</span><span class="en">${e.n}. ${esc(e.name)}</span><span class="ed">${aired ? e.date.split("-").reverse().join("/") : "em breve"}</span></button>`;
            }).join("") || `<p class="muted small" style="margin:8px 0">Não consegui carregar os episódios.</p>`}</div>`;
        }
        return `<div class="ss ${open.has(n) ? "open" : ""}"><div class="ss-row">
          <button class="ss-h" data-exp="${n}"><span class="ss-t">Temporada ${n}</span><span class="ss-c">${a ? `${w} de ${a}` : "em breve"}</span><span class="chev">${IC.chev}</span></button>
          <button class="ss-all ${full ? "on" : ""}" data-all="${n}" ${a ? "" : "disabled"} aria-label="Marcar temporada inteira">${IC.check}</button></div>
          <div class="ss-bar"><i style="width:${a ? Math.round(100 * w / a) : 0}%"></i></div>${eps}</div>`;
      }).join("");
    };
    const change = async (n, eps, on) => {
      const wasC = isComplete(d.k);
      const had = new Set((S.prog[d.k] || {})[n] || []);
      store.setEps(d.k, n, eps, on);
      if (on && U.epNow) {
        const fresh = eps.filter(e => !had.has(e));
        if (fresh.length === 1) store.logWatch(d, { kind: "ep", s: n, e: fresh[0] });
        else if (fresh.length > 1) store.logWatch(d, { kind: "season", s: n, n: fresh.length });
        if (fresh.length) store.markToday();
      }
      if (!on) {
        const left = (S.prog[d.k] || {})[n] || [];
        store.unlog(x => x.k === d.k && x.s === n && ((x.kind === "ep" && eps.includes(x.e)) || (x.kind === "season" && !left.length)));
      }
      draw();
      await afterProgress(d, wasC);
      lab(); draw(); ctx.refresh && ctx.refresh();
    };
    box.onclick = async ev => {
      const wb = ev.target.closest("[data-w]");
      if (wb) { U.epNow = wb.dataset.w === "1"; return draw(); }
      const x = ev.target.closest("[data-exp],[data-all],[data-ep]"); if (!x) return;
      const t = S.tv[d.k]; if (!t) return;
      if (x.dataset.exp) {
        const n = +x.dataset.exp;
        if (open.has(n)) { open.delete(n); return draw(); }
        open.add(n);
        if (!sd[n]) {
          loading.add(n); draw();
          try {
            const r = await tmdb.get(`/tv/${d.id}/season/${n}`);
            sd[n] = (r.episodes || []).map(e => ({ n: e.episode_number, name: e.name || `Episódio ${e.episode_number}`, date: e.air_date || "" }));
          } catch (e) { sd[n] = []; }
          loading.delete(n);
        }
        return draw();
      }
      if (x.dataset.all) {
        const n = +x.dataset.all, c = t.sn.find(s => s[0] === n)[1], a = store.airedOf(d.k, n, c);
        const have = (S.prog[d.k] || {})[n] || [];
        return change(n, Array.from({ length: a }, (_, i) => i + 1), have.length < a);
      }
      const [n, e] = x.dataset.ep.split(":").map(Number);
      change(n, [e], !((S.prog[d.k] || {})[n] || []).includes(e));
    };
    draw();
  }

  /* =========================================================
     BUSCA
     ========================================================= */
  /* =========================================================
     HOJE (sugestão do dia: um filme e uma série por dia)
     ========================================================= */
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  const pad2 = n => String(n).padStart(2, "0");
  const dayKey = () => { const x = new Date(); return `${x.getFullYear()}-${pad2(x.getMonth() + 1)}-${pad2(x.getDate())}`; };
  function dayRule() {
    if (!S.dailyVary) return "plain";
    const wd = new Date().getDay(); // 0 = domingo
    return wd === 0 || wd === 5 || wd === 6 ? "bold" : "calm";
  }
  function dayNote(rule, type, explore) {
    if (rule === "calm") return type === "movie" ? "Dia de semana: filme curto, no seu estilo" : "Dia de semana: no seu estilo";
    if (rule === "bold") return explore ? "Fim de semana: algo fora do seu padrão" : "Fim de semana: sem pressa, no seu estilo";
    return "";
  }
  const slim = c => ({ k: c.k, id: c.id, type: c.type, title: c.title, poster: c.poster, backdrop: c.backdrop, year: c.year, vote: c.vote,
    runtime: c.runtime || 0, seasons: c.seasons || 0, overview: c.overview || "", genres: c.genres || [], why: c.why || "", note: c.note || "", explore: !!c.explore });
  const dailyKeysUsed = () => { const set = new Set(); Object.values(S.daily).forEach(d => ["movie", "tv"].forEach(t => d[t] && set.add(d[t].k))); return set; };

  async function ensureToday(type, force) {
    const key = dayKey();
    S.daily[key] = S.daily[key] || {};
    if (S.daily[key][type] && !force) return;
    if (U.today.busy[type]) return;
    U.today.busy[type] = true; U.today.err[type] = null;
    if (U.tab === "today") drawToday();
    try {
      const rule = dayRule();
      const it = await engine.pickDaily(type, rule, dailyKeysUsed());
      if (!it) throw new Error("Não achei uma sugestão agora. Tente de novo.");
      it.note = dayNote(rule, type, !!it.explore);
      S.daily[key][type] = slim(it);
      Object.keys(S.daily).sort().reverse().slice(8).forEach(k => delete S.daily[k]);
      store.save();
    } catch (e) {
      U.today.err[type] = e.message || "Erro ao buscar a sugestão.";
      if (e.status === 401) { S.apiKey = ""; store.save(true); renderWelcome(); return; }
    } finally {
      U.today.busy[type] = false;
      if (U.tab === "today") drawToday();
    }
  }

  function renderToday() {
    U.mf = U.mf || "all";
    screen.innerHTML = `
      <div class="topbar">${WM}</div>
      <h1>Início</h1>
      <div class="muted" style="margin:2px 0 10px">${cap(new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }))}</div>
      <div class="chips" id="mf">${[["all", "Tudo"], ["tv", "Séries"], ["movie", "Filmes"]].map(([k, n]) => `<button class="chip ${U.mf === k ? "on" : ""}" data-mf="${k}">${n}</button>`).join("")}</div>
      ${retroHighlight()}
      <div id="streak"></div>
      <div id="tdBody"></div>`;
    const rh = $(".retro-hi"); if (rh) rh.onclick = () => openRetro(+rh.dataset.y);
    $("#mf").onclick = e => { const b = e.target.closest("[data-mf]"); if (!b) return; U.mf = b.dataset.mf; $$("#mf .chip").forEach(c => c.classList.toggle("on", c.dataset.mf === U.mf)); drawToday(); };
    const body = $("#tdBody");
    body.onclick = e => {
      const b = e.target.closest("[data-td]");
      if (b) { const [a, t] = b.dataset.td.split(":"); return tdAct(a, t); }
      const nx = e.target.closest("[data-nx]");
      if (nx) return markNext(nx.dataset.nx, drawToday);
      const cf = e.target.closest("[data-cf]");
      if (cf) { U.calF = cf.dataset.cf; return drawToday(); }
      const mo = e.target.closest("[data-more]");
      if (mo) { U.listTab = mo.dataset.more === "hWant" ? "want" : mo.dataset.more === "hCont" ? "watching" : "hist"; U.listType = U.mf !== "all" ? U.mf : (U.listTab === "watching" ? "tv" : U.listType); U.listOpen = true; return go("lists"); }
      const hc = e.target.closest(".hcard");
      if (hc) { const it = S.items[hc.dataset.k]; if (it) openDetail(it, { refresh: drawToday }); return; }
      const r = e.target.closest(".row-item");
      if (r) { const it = U.today.histItems.find(i => i.k === r.dataset.k) || S.items[r.dataset.k]; if (it) openDetail(it, { refresh: drawToday }); }
    };
    drawToday();
    ensureToday("movie"); ensureToday("tv");
    if (!U.cal.at || Date.now() - U.cal.at > 10 * 60e3 || U.cal.sig !== calSig()) loadCal();
  }

  /* ---------- sequência de dias ---------- */
  function streakHTML() {
    const { cur, today } = store.streakInfo();
    const txt = cur ? `${cur} dia${cur > 1 ? "s" : ""} seguido${cur > 1 ? "s" : ""}${today ? "" : ". Marque um episódio ou filme hoje para manter"}` : "Sem sequência. Use o botão &quot;Vi&quot; ou &quot;Assisti&quot; quando terminar algo.";
    return `<div class="streak ${cur ? "on" : ""}">${IC.flame}<span>${txt}</span></div>`;
  }

  /* ---------- calendário: próximos episódios e estreias ---------- */
  U.cal = { at: 0, ev: [], loading: false };
  const calSig = () => Object.values(S.items).filter(i => (i.type === "tv" && ["watching", "want", "liked"].includes(i.status)) || (i.type === "movie" && i.status === "want")).map(i => i.k + i.status).sort().join(",");
  async function loadCal() {
    if (U.cal.loading) return; U.cal.loading = true; U.cal.sig = calSig();
    if (U.tab === "today") drawToday();
    const today = dayKey();
    try {
      const mine = Object.values(S.items);
      const tvs = mine.filter(i => i.type === "tv" && ["watching", "want", "liked"].includes(i.status))
        .filter(i => { const t = S.tv[i.k]; return !t || !/^(Ended|Canceled)$/.test(t.st); })
        .sort((a, b) => (b.last || b.at) - (a.last || a.at)).slice(0, 30);
      const stale = tvs.filter(i => { const t = S.tv[i.k]; return !t || !t.at || Date.now() - t.at > 20 * 36e5; });
      const yr = String(new Date().getFullYear());
      const mv = mine.filter(i => i.type === "movie" && i.status === "want" && (i.date ? i.date >= today : i.year >= yr) && !(S.cal[i.k] && S.cal[i.k] < today));
      const need = stale.concat(mv.filter(i => !(i.date || S.cal[i.k])).slice(0, 20));
      for (let n = 0; n < need.length; n += 6) {
        await Promise.all(need.slice(n, n + 6).map(async i => {
          try { const d = await tmdb.details(i.type, i.id); if (i.type === "movie") S.cal[i.k] = d.date || "0000"; } catch (e) { /* segue */ }
        }));
      }
      store.save();
      const ev = [];
      tvs.forEach(i => {
        const t = S.tv[i.k];
        if (t && t.nx && t.nx.d && t.nx.d >= today) {
          const cnt = ((t.sn || []).find(x => x[0] === t.nx.s) || [])[1];
          ev.push({ it: i, date: t.nx.d, label: `T${t.nx.s}E${t.nx.e}`, kind: t.nx.e === 1 ? "Estreia" : (cnt && t.nx.e === cnt ? "Final" : "Episódio") });
        }
      });
      mv.forEach(i => { const d = i.date || S.cal[i.k]; if (d && d >= today) ev.push({ it: i, date: d, label: "Filme", kind: "Estreia" }); });
      ev.sort((a, b) => a.date.localeCompare(b.date));
      U.cal.ev = ev.slice(0, 24); U.cal.at = Date.now();
    } catch (e) { /* sem internet: mantém o que tinha */ }
    U.cal.loading = false;
    if (U.tab === "today") drawToday();
  }
  function calHTML() {
    const f = U.calF || "all";
    const chips = `<div class="chips" style="margin-bottom:10px">${[["all", "Todos"], ["Estreia", "Estreia"], ["Final", "Final"]].map(([k, n]) => `<button class="chip ${f === k ? "on" : ""}" data-cf="${k}">${n}</button>`).join("")}</div>`;
    const head = `<div class="hhead"><h2>Calendário</h2></div>`;
    if (U.cal.loading && !U.cal.ev.length) return `<section class="hsec">${head}<div style="display:grid;place-items:center;padding:16px"><div class="spinner"></div></div></section>`;
    if (!U.cal.ev.length) return `<section class="hsec">${head}<p class="muted small" style="margin:0">Nada previsto para o que você acompanha. Aparecem aqui os próximos episódios das séries que você segue e as estreias dos filmes em Quero ver.</p></section>`;
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    const evs = U.cal.ev.filter(e => (U.mf === "all" || e.it.type === U.mf) && (f === "all" || e.kind === f));
    const cards = evs.map(e => {
      const [y, m, d] = e.date.split("-").map(Number), diff = Math.round((new Date(y, m - 1, d) - t0) / 864e5);
      const when = diff === 0 ? "Hoje" : diff === 1 ? "Amanhã" : `Em ${diff} dias`;
      return hCard(e.it, { tag: `<i class="kd ${e.kind === "Final" ? "fin" : e.kind === "Estreia" ? "est" : "ep"}"></i>${e.kind}`, meta: `${esc(e.label)} · ${when}` });
    });
    return `<section class="hsec">${head}${chips}${cards.length ? `<div class="hscroll">${cards.join("")}</div>` : `<p class="muted small" style="margin:0">Nada neste filtro.</p>`}</section>`;
  }

  function todayCard(type, it) {
    const label = type === "movie" ? "Filme do dia" : "Série do dia";
    if (U.today.busy[type]) return `<div class="td-card"><div class="td-label">${label}</div><div class="empty small"><div class="spinner"></div><p class="muted">Escolhendo para você…</p></div></div>`;
    if (!it) return `<div class="td-card"><div class="td-label">${label}</div><div class="empty small">${IC.refresh}<p>${esc(U.today.err[type] || "Sem sugestão ainda.")}</p><button class="btn" data-td="swap:${type}">Tentar de novo</button></div></div>`;
    const rec = S.items[it.k];
    const done = rec && ["liked", "disliked", "dropped"].includes(rec.status);
    const btns = [];
    if (!done) {
      if (!rec || rec.status !== "want") btns.push(`<button class="btn primary" data-td="want:${type}">${IC.heart} Quero ver</button>`);
      if (!isUnreleased(it)) btns.push(`<button class="btn" data-td="seen:${type}">${IC.check} Já assisti</button>`);
      if (!rec || rec.status !== "dislike") btns.push(`<button class="btn" data-td="nope:${type}">${IC.x} Não gosto</button>`);
    }
    return `<div class="td-card">
      <div class="td-label">${label}</div>
      <button class="td-img" data-td="open:${type}"><img src="${tmdb.img(it.backdrop || it.poster, "w780")}" alt=""><span class="td-title">${esc(it.title)}</span></button>
      <div class="meta">${metaLine(it)}${it.vote ? `<span class="dot"></span>${ratingPill(it.vote)}` : ""}</div>
      ${it.overview ? `<p class="td-ov">${esc(it.overview)}</p>` : ""}
      ${it.note ? `<div class="td-note">${esc(it.note)}</div>` : ""}
      ${it.why ? `<div class="td-why">${esc(it.why)}</div>` : ""}
      ${rec ? `<div class="td-status">Na sua lista: ${esc(statusText(rec))}</div>` : ""}
      ${U.today.err[type] ? `<div class="err">${esc(U.today.err[type])}</div>` : ""}
      ${btns.length ? `<div class="td-actions ${btns.length === 2 ? "two" : ""}">${btns.join("")}</div>` : ""}
      <button class="td-swap" data-td="swap:${type}">${IC.refresh} Outra sugestão</button>
    </div>`;
  }

  function nextRow(it) {
    const ne = store.nextEp(it.k);
    return `<div class="row-wrap">${rowHTML(it)}${ne ? `<button class="quick" data-nx="${it.k}" aria-label="Vi ${epLabel(ne)}">${IC.check}<span>Vi ${epLabel(ne)}</span></button>` : ""}</div>`;
  }
  function continueHTML() {
    if (U.mf === "movie") return "";
    const w = Object.values(S.items).filter(i => i.status === "watching" && i.type === "tv" && store.nextEp(i.k))
      .sort((a, b) => (b.last || b.at) - (a.last || a.at)).slice(0, 14);
    return hSection("hCont", "Continuar assistindo", w.map(i => {
      const ne = store.nextEp(i.k), pr = store.progOf(i.k), left = Math.max(0, pr.total - pr.done);
      return hCard(i, { tag: epLabel(ne), meta: `${left} restante${left === 1 ? "" : "s"}`, nx: true });
    }), true);
  }
  function startHTML() {
    const w = Object.values(S.items).filter(i => i.status === "want" && !isUnreleased(i) && (U.mf === "all" || i.type === U.mf))
      .sort((a, b) => b.at - a.at).slice(0, 20);
    return hSection("hWant", "Começar a assistir", w.map(i => hCard(i)), true);
  }
  function homeHistHTML() {
    const seen = new Set(), cards = [];
    S.log.filter(e => S.items[e.k] && (U.mf === "all" || S.items[e.k].type === U.mf)).sort((a, b) => b.d.localeCompare(a.d) || b.ts - a.ts).forEach(e => {
      if (seen.has(e.k) || cards.length >= 20) return; seen.add(e.k);
      const it = S.items[e.k];
      cards.push(hCard(it, { tag: dayLabel(e.d), meta: e.kind === "ep" ? `T${e.s} · E${e.e}` : e.kind === "season" ? `Temporada ${e.s}` : it.type === "tv" ? "Série completa" : "Filme" }));
    });
    return hSection("hHist", "Histórico", cards, true);
  }

  function historyHTML() {
    const today = dayKey();
    const now = new Date(); const t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const all = [];
    const blocks = Object.keys(S.daily).filter(k => k !== today).sort().reverse().slice(0, 7).map(k => {
      const [y, m, d] = k.split("-").map(Number);
      const dt = new Date(y, m - 1, d);
      const diff = Math.round((t0 - dt) / 864e5);
      const lab = (diff === 1 ? "Ontem" : cap(dt.toLocaleDateString("pt-BR", { weekday: "long" }))) + ` · ${pad2(d)}/${pad2(m)}`;
      const its = ["movie", "tv"].map(t => S.daily[k][t]).filter(Boolean);
      its.forEach(i => all.push(i));
      return its.length ? `<div class="section-h" style="margin:16px 0 0"><h3>${lab}</h3></div><div class="list">${its.map(rowHTML).join("")}</div>` : "";
    }).join("");
    U.today.histItems = all;
    return blocks ? `<div class="section-h"><h2>Dias anteriores</h2></div><p class="muted small" style="margin:0">Sugestões que você pode ter perdido.</p>${blocks}` : "";
  }

  function drawToday() {
    const body = $("#tdBody"); if (!body) return;
    const day = S.daily[dayKey()] || {};
    const sk = $("#streak"); if (sk) sk.innerHTML = streakHTML();
    body.innerHTML = continueHTML() + calHTML() +
      `<div class="section-h"><h2>Sugestão de hoje</h2></div>` +
      (U.mf !== "tv" ? todayCard("movie", day.movie) : "") + (U.mf !== "movie" ? todayCard("tv", day.tv) : "") +
      startHTML() + homeHistHTML() + historyHTML() +
      `<p class="note" style="margin-top:20px">A sugestão muda todo dia. A que você não viu fica em "Dias anteriores", sem contar como "não gosto".</p>`;
  }

  async function tdAct(a, type) {
    const it = (S.daily[dayKey()] || {})[type];
    if (a === "swap") {
      const old = (S.daily[dayKey()] || {})[type];
      if (old && !S.items[old.k]) { S.skips[old.k] = Date.now(); store.save(); } // trocou porque não quis esse
      return ensureToday(type, true);
    }
    if (!it) return;
    if (a === "open") return openDetail(it, { refresh: drawToday });
    let status, reason = "", partial = false, nowR = null;
    if (a === "seen") {
      const r = await askWatched(it.title, it);
      if (!r) return;
      status = r.status; reason = r.reason; partial = !!r.partial; nowR = r;
    } else status = a === "want" ? "want" : "dislike";
    const prev = store.setStatus(it, status, reason);
    logNow(it, nowR);
    toast(`Marcado: ${STATUS_TXT[status]}`, "Desfazer", () => { store.restore(it.k, prev); drawToday(); });
    drawToday();
    if (partial) openLater(it, drawToday);
  }

  function dictMatches(q) {
    const n = normTxt(q); if (!n) return [];
    const keys = Object.keys(UD.DICT).concat(Object.keys(UD.GENRE_THEMES).filter(k => !UD.DICT[k]), Object.keys(S.learned).filter(k => !UD.DICT[k] && !UD.GENRE_THEMES[k]));
    const starts = [], has = [];
    keys.forEach(k => { const nk = normTxt(k); if (nk.startsWith(n)) starts.push(k); else if (nk.includes(n)) has.push(k); });
    return starts.sort((a, b) => a.length - b.length).concat(has).slice(0, 6);
  }

  async function resolveTheme(pt) {
    if (S.learned[pt]) return S.learned[pt];
    const en = UD.DICT[pt]; if (!en) return null;
    const d = await tmdb.get("/search/keyword", { query: en, language: "en-US" });
    const res = d.results || [];
    const hit = res.find(r => r.name.toLowerCase() === en.toLowerCase()) || res[0];
    if (!hit) return null;
    S.learned[pt] = { id: hit.id, name: hit.name }; store.save();
    return S.learned[pt];
  }

  function renderSearch() {
    screen.innerHTML = `
      <div class="topbar">${WM}</div>
      <div class="field" style="margin-bottom:12px">${IC.search}
        <input id="q" placeholder="Tema, título ou palavra (ex.: natal)" autocomplete="off" value="${esc(U.search.q)}">
        <button class="clear ${U.search.q || U.search.kw ? "" : "hidden"}" id="qx" aria-label="Limpar">${IC.x}</button>
      </div>
      <div id="simBox"></div>
      <div id="sr"></div>`;
    const q = $("#q");
    let t;
    q.oninput = () => {
      U.search.q = q.value; U.search.kw = null; U.search.similar = null; drawSimilar();
      $("#qx").classList.toggle("hidden", !q.value);
      clearTimeout(t); t = setTimeout(drawSearch, 300);
      drawSearch(true);
    };
    $("#qx").onclick = () => { U.search.q = ""; U.search.kw = null; U.search.similar = null; drawSimilar(); q.value = ""; $("#qx").classList.add("hidden"); drawSearch(); };
    drawSimilar();
    drawSearch();
  }

  /* ---------- parecidos (só na Busca) ---------- */
  function rateSimilar(d, status) {
    if (!["want", "liked", "dropped"].includes(status)) { drawSimilar(); return; }
    const sim = U.search.similar = { k: d.k, title: d.title, type: d.type, items: null, loading: true, err: "" };
    drawSimilar();
    (async () => {
      try {
        let res = tmdb.list(await tmdb.get(`/${d.type}/${d.id}/recommendations`), d.type);
        if (res.length < 8) {
          const more = tmdb.list(await tmdb.get(`/${d.type}/${d.id}/similar`), d.type);
          const have = new Set(res.map(r => r.k));
          res = res.concat(more.filter(m => !have.has(m.k)));
        }
        sim.items = res.filter(r => r.poster && r.k !== d.k).slice(0, 14);
      } catch (e) { sim.err = e.message || "Erro ao buscar parecidos."; }
      sim.loading = false;
      if (U.search.similar === sim) drawSimilar();
    })();
  }

  function drawSimilar() {
    const box = $("#simBox"); if (!box) return;
    const sim = U.search.similar;
    if (!sim) { box.innerHTML = ""; return; }
    const items = (sim.items || []).filter(i => !S.items[i.k] && !engine.seen(i.k));
    let inner;
    if (sim.loading) inner = `<div style="display:grid;place-items:center;padding:22px"><div class="spinner"></div></div>`;
    else if (sim.err) inner = `<p class="err">${esc(sim.err)}</p>`;
    else if (!items.length) inner = `<p class="muted small" style="margin:0 0 8px">Não achei parecidos novos.</p>`;
    else inner = `<div class="sim-row">${items.map(it => {
      const sub = [it.year, it.vote ? "★ " + String(it.vote.toFixed(1)).replace(".", ",") : ""].filter(Boolean).join(" · ");
      return `<button class="sim-card" data-k="${it.k}"><img src="${tmdb.img(it.poster, "w342")}" alt="" loading="lazy"><div class="cap"><b>${esc(it.title)}</b><span>${esc(sub)}</span></div></button>`;
    }).join("")}</div>`;
    box.innerHTML = `<div class="sim-box"><div class="sim-h"><h3>Parecidos com ${esc(sim.title)}</h3><button class="link" id="simX">Fechar</button></div>${inner}</div>`;
    $("#simX", box).onclick = () => { U.search.similar = null; drawSimilar(); };
    box.onclick = e => {
      const c = e.target.closest(".sim-card"); if (!c) return;
      const it = items.find(i => i.k === c.dataset.k);
      if (it) openDetail(it, { refresh: drawSimilar, onRated: rateSimilar });
    };
  }

  function shortcutsHTML() {
    return `<div class="section-h"><h2>Meus atalhos</h2></div>
      <div class="shortcuts">
        ${S.shortcuts.map(s => `<button class="sc" data-sc="${s.id}">
            <span class="edit" data-edit="${s.id}">${IC.edit}</span>
            <span class="emoji">${esc(s.emoji || "🎬")}</span>
            <span><b>${esc(s.name)}</b><small>${esc(scSummary(s))}</small></span>
          </button>`).join("")}
        <button class="sc add" data-new="1">${IC.plus}<b>Novo atalho</b></button>
      </div>`;
  }
  function scSummary(s) {
    const p = [];
    p.push(s.type === "both" ? "Filmes e séries" : s.type === "tv" ? "Séries" : "Filmes");
    if (s.genres && s.genres.length) p.push(s.genres.map(k => UD.GENRE_BY_KEY[k] && UD.GENRE_BY_KEY[k].n).filter(Boolean).slice(0, 3).join(", "));
    if (s.kw) p.push(`tema ${s.kw.label || s.kw.name}`);
    if (s.maxRuntime) p.push(`até ${fmtRuntime(s.maxRuntime)}`);
    return p.join(" · ");
  }
  function bindShortcuts(root) {
    root.onclick = e => {
      const ed = e.target.closest("[data-edit]");
      if (ed) { e.stopPropagation(); return openShortcut(S.shortcuts.find(s => s.id === ed.dataset.edit)); }
      if (e.target.closest("[data-new]")) return openShortcut(null);
      const sc = e.target.closest("[data-sc]");
      if (sc) useShortcut(S.shortcuts.find(s => s.id === sc.dataset.sc));
    };
  }
  function useShortcut(s) {
    if (s.type !== "both") S.type = s.type;
    U.mode = { label: s.name, genres: s.genres || [], kw: s.kw, maxRuntime: s.maxRuntime || 0, page: 0 };
    U.deck = []; U.deckError = null;
    go("home");
  }

  async function drawSearch(quick) {
    const box = $("#sr"); if (!box) return;
    const { q, kw } = U.search;
    const seq = ++U.search.seq;

    if (kw) return drawKwResults(kw, seq);

    if (!q.trim()) {
      box.innerHTML = `${shortcutsHTML()}
        <div class="section-h"><h2>Temas populares</h2></div>
        <div class="chips wrap" id="pop">${UD.POPULAR_THEMES.map(t => `<button class="chip" data-pt="${esc(t)}">${esc(t)}</button>`).join("")}</div>`;
      bindShortcuts($(".shortcuts", box));
      $("#pop").onclick = onThemeChip;
      return;
    }

    const local = dictMatches(q);
    const head = `<div class="section-h" style="margin-top:4px"><h3 class="muted">Sugestões de tema</h3></div>
      <div class="chips wrap" id="sug">${local.map(t => `<button class="chip" data-pt="${esc(t)}">${IC.search.replace("<svg", '<svg width="14" height="14"')} ${esc(t)}</button>`).join("")}<span id="sugRemote"></span></div>`;
    if (quick) {
      if (!$("#sug")) box.innerHTML = head + `<div id="titles"></div>`;
      else $("#sug").innerHTML = local.map(t => `<button class="chip" data-pt="${esc(t)}">${IC.search.replace("<svg", '<svg width="14" height="14"')} ${esc(t)}</button>`).join("") + `<span id="sugRemote"></span>`;
      $("#sug").onclick = onThemeChip;
      return;
    }
    box.innerHTML = head + `<div id="titles"><div style="display:grid;place-items:center;padding:30px"><div class="spinner"></div></div></div>`;
    $("#sug").onclick = onThemeChip;

    try {
      const exact = UD.DICT[normTxt(q)] || UD.DICT[q.toLowerCase().trim()];
      const [kwRes, multi, ppl] = await Promise.all([
        tmdb.get("/search/keyword", { query: exact || q, language: "en-US" }).catch(() => ({ results: [] })),
        tmdb.get("/search/multi", { query: q, include_adult: "false" }),
        tmdb.get("/search/person", { query: q, include_adult: "false" }).catch(() => ({ results: [] }))
      ]);
      if (seq !== U.search.seq) return;
      const localIds = new Set(local.map(t => S.learned[t] && S.learned[t].id).filter(Boolean));
      const remote = (kwRes.results || []).filter(k => !localIds.has(k.id)).slice(0, 5);
      const people = (ppl.results || []).filter(x => ["Acting", "Directing", "Writing"].includes(x.known_for_department)).sort((a, b) => b.popularity - a.popularity).slice(0, 2);
      const pchips = people.map(x => `<button class="chip" data-pid="${x.id}" data-pname="${esc(x.name)}" data-pdept="${x.known_for_department}">${IC.user.replace("<svg", '<svg width="14" height="14"')} ${esc(x.name)} <small>pessoa</small></button>`).join("");
      $("#sugRemote").outerHTML = pchips + remote.map(k => `<button class="chip" data-kwid="${k.id}" data-kwname="${esc(k.name)}">${esc(k.name)} <small>tema</small></button>`).join("");
      if (!local.length && !remote.length && !people.length) $("#sug").innerHTML = `<span class="muted small">Nenhum tema com esse nome. Veja os títulos abaixo.</span>`;
      const items = tmdb.list(multi).filter(i => i.poster).slice(0, 20);
      $("#titles").innerHTML = items.length
        ? `<div class="section-h"><h2>Títulos</h2></div><div class="list">${items.map(rowHTML).join("")}</div>`
        : `<p class="muted" style="margin-top:20px">Nenhum título com esse nome.</p>`;
      bindRows($("#titles"), items, () => drawSearch(), rateSimilar);
    } catch (e) {
      if (seq === U.search.seq) $("#titles").innerHTML = `<p class="err">${esc(e.message)}</p>`;
    }
  }

  async function onThemeChip(e) {
    const b = e.target.closest("button.chip"); if (!b) return;
    if (b.dataset.pid) {
      const role = { Acting: "act", Directing: "dir", Writing: "wri" }[b.dataset.pdept] || "act";
      U.search.kw = { label: b.dataset.pname, person: { id: +b.dataset.pid, name: b.dataset.pname }, role, ptype: null, credits: null };
      U.search.q = b.dataset.pname; const qi = $("#q"); if (qi) { qi.value = b.dataset.pname; $("#qx").classList.remove("hidden"); }
      return drawSearch();
    }
    if (b.dataset.kwid) {
      const kw = { id: +b.dataset.kwid, name: b.dataset.kwname };
      const q = U.search.q.trim().toLowerCase();
      if (q && !UD.DICT[q] && !S.learned[q]) { S.learned[q] = kw; store.save(); } // palavra nova entra no dicionário
      U.search.kw = Object.assign({ label: q || kw.name }, kw);
      return drawSearch();
    }
    const pt = b.dataset.pt;
    b.disabled = true;
    try {
      let kw = null;
      try { kw = await resolveTheme(pt); } catch (err) { if (!UD.GENRE_THEMES[pt]) throw err; }
      if (!kw && !UD.GENRE_THEMES[pt]) { toast("Não achei esse tema no TMDB."); return; }
      U.search.kw = Object.assign({ label: pt }, kw || {}, UD.GENRE_THEMES[pt] ? { genres: UD.GENRE_THEMES[pt] } : {});
      U.search.q = pt; const qi = $("#q"); if (qi) { qi.value = pt; $("#qx").classList.remove("hidden"); }
      drawSearch();
    } catch (err) { toast(err.message); } finally { b.disabled = false; }
  }

  /* ---------- pessoa: filmografia ---------- */
  const ROLES = [["act", "Atuou"], ["dir", "Dirigiu"], ["wri", "Escreveu"]];
  const WRITE_JOBS = ["Writer", "Screenplay", "Novel", "Author", "Story", "Creator", "Characters", "Book", "Teleplay", "Original Story"];
  function splitCredits(d) {
    const out = { act: new Map(), dir: new Map(), wri: new Map() };
    const put = (m, r) => { const it = tmdb.norm(r, r.media_type); if (it && it.poster && !m.has(it.k)) m.set(it.k, it); };
    (d.cast || []).forEach(r => { if (!(r.genre_ids || []).some(g => g === 10767 || g === 10763)) put(out.act, r); });
    (d.crew || []).forEach(r => {
      if (r.job === "Director") put(out.dir, r);
      if (r.department === "Writing" || WRITE_JOBS.includes(r.job)) put(out.wri, r);
    });
    const res = {};
    Object.keys(out).forEach(k => (res[k] = [...out[k].values()].sort((a, b) => b.pop - a.pop)));
    return res;
  }
  function drawPerson(kw, seq) {
    const box = $("#sr"); if (!box || !kw.credits) return;
    const c = kw.credits;
    const list = (role, type) => c[role].filter(i => i.type === type);
    if (!kw.ptype) { kw.ptype = list(kw.role, "movie").length || !list(kw.role, "tv").length ? "movie" : "tv"; }
    // se o papel escolhido está vazio nesse tipo, escolhe o primeiro que tiver algo
    if (!list(kw.role, kw.ptype).length) { const r = ROLES.find(([k]) => list(k, kw.ptype).length); if (r) kw.role = r[0]; }
    const items = list(kw.role, kw.ptype);
    box.innerHTML = `
      <div class="chips wrap" style="margin-bottom:6px"><button class="chip solid" id="kwOff">${esc(kw.person.name)} ${IC.x.replace("<svg", '<svg width="14" height="14"')}</button></div>
      <div class="seg" id="pT" style="margin:10px 0 4px">${[["movie", "Filmes"], ["tv", "Séries"]].map(([k, n]) => `<button data-t="${k}" class="${k === kw.ptype ? "on" : ""}">${n} (${new Set(ROLES.flatMap(([r]) => list(r, k).map(i => i.k))).size})</button>`).join("")}</div>
      <div class="tabs" id="pR" style="margin-top:12px">${ROLES.filter(([r]) => list(r, kw.ptype).length).map(([r, n]) => `<button class="chip ${r === kw.role ? "solid" : ""}" data-r="${r}">${n} (${list(r, kw.ptype).length})</button>`).join("")}</div>
      <div class="list" id="kwList">${items.length ? items.map(it => { const rec = S.items[it.k]; return `<div class="row-wrap">${rowHTML(it)}${rec ? `<span class="quick-ph"></span>` : isUnreleased(it) ? `<button class="quick" data-want="${it.k}" aria-label="Quero ver">${IC.heart}<span>Quero ver</span></button>` : `<button class="quick" data-seen="${it.k}" aria-label="Já assisti">${IC.check}<span>Assisti</span></button>`}</div>`; }).join("") : `<p class="muted" style="margin-top:20px">Nada encontrado para ${esc(kw.person.name)} aqui.</p>`}</div>`;
    $("#kwOff").onclick = () => { U.search.kw = null; drawSearch(); };
    $("#pT").onclick = e => { const b = e.target.closest("[data-t]"); if (b) { kw.ptype = b.dataset.t; drawPerson(kw); } };
    $("#pR").onclick = e => { const b = e.target.closest("[data-r]"); if (b) { kw.role = b.dataset.r; drawPerson(kw); } };
    bindRows($("#kwList"), items, () => drawPerson(kw), rateSimilar);
    $("#kwList").addEventListener("click", async e => {
      const w = e.target.closest("[data-want]");
      if (w) {
        const it = items.find(i => i.k === w.dataset.want); if (!it) return;
        const prev = store.setStatus(it, "want");
        toast("Adicionado a Quero ver", "Desfazer", () => { store.restore(it.k, prev); drawPerson(kw); });
        return drawPerson(kw);
      }
      const q = e.target.closest("[data-seen]"); if (!q) return;
      const it = items.find(i => i.k === q.dataset.seen); if (!it) return;
      const r = await askWatched(it.title, it); if (!r) return;
      const prev = store.setStatus(it, r.status, r.reason);
      logNow(it, r);
      toast(`Marcado: ${STATUS_TXT[r.status]}`, "Desfazer", () => { store.restore(it.k, prev); drawPerson(kw); });
      drawPerson(kw);
      if (r.partial) openLater(it, () => drawPerson(kw));
    });
  }
  async function loadPerson(kw, seq) {
    const box = $("#sr");
    box.innerHTML = `<div class="chips wrap" style="margin-bottom:6px"><button class="chip solid" id="kwOff">${esc(kw.person.name)} ${IC.x.replace("<svg", '<svg width="14" height="14"')}</button></div><div style="display:grid;place-items:center;padding:30px"><div class="spinner"></div></div>`;
    $("#kwOff").onclick = () => { U.search.kw = null; drawSearch(); };
    try {
      if (!kw.credits) kw.credits = splitCredits(await tmdb.get(`/person/${kw.person.id}/combined_credits`));
      if (seq !== U.search.seq) return;
      drawPerson(kw, seq);
    } catch (e) {
      if (seq === U.search.seq) box.innerHTML += `<p class="err">${esc(e.message)}</p>`;
    }
  }

  /* ---------- resultados de tema/gênero: só os que você ainda não avaliou ---------- */
  const kwQuery = (kw, type) => kw.genres
    ? (type === "movie" ? { genres: kw.genres, allGenres: true, minVotes: 100 } : { genres: kw.genres, allGenres: true, keywords: kw.id ? [kw.id] : [], minVotes: 20 })
    : (type === "movie" ? { keywords: [kw.id], minVotes: 5 } : { keywords: [kw.id], minVotes: 0 });
  const kwVisible = kw => [...kw.res.items.values()].filter(i => kw.res.showRated || (!S.items[i.k] && !engine.seen(i.k)));

  async function kwMore(kw, target) {
    const r = kw.res; r.busy = true; r.err = "";
    try {
      for (let guard = 0; guard < 6 && kwVisible(kw).length < target && (r.m < r.mPages || r.t < r.tPages); guard++) {
        const jobs = [];
        if (r.m < r.mPages) jobs.push(tmdb.discover("movie", Object.assign({ page: ++r.m }, kwQuery(kw, "movie"))).then(d => { r.mTotal = d.total; r.mPages = Math.min(d.pages, 500); return d.results; }));
        if (r.t < r.tPages) jobs.push(tmdb.discover("tv", Object.assign({ page: ++r.t }, kwQuery(kw, "tv"))).then(d => { r.tTotal = d.total; r.tPages = Math.min(d.pages, 500); return d.results; }));
        const got = [].concat(...await Promise.all(jobs)).filter(i => i.poster).sort((x, y) => y.pop - x.pop);
        got.forEach(i => { if (!r.items.has(i.k)) r.items.set(i.k, i); });
      }
    } catch (e) { r.err = e.message || "Erro ao buscar."; }
    r.busy = false;
  }

  function kwRender(kw) {
    const list = $("#kwList"); if (!list || U.search.kw !== kw) return;
    const r = kw.res, vis = kwVisible(kw), hidden = r.items.size - vis.length;
    const total = r.mTotal + r.tTotal;
    $("#kwN").textContent = `${total} título${total === 1 ? "" : "s"} encontrado${total === 1 ? "" : "s"} (${r.mTotal} filme${r.mTotal === 1 ? "" : "s"}, ${r.tTotal} série${r.tTotal === 1 ? "" : "s"})`;
    list.innerHTML = vis.length ? vis.map(rowHTML).join("") : (r.err ? `<p class="err">${esc(r.err)}</p>` : `<p class="muted">${r.busy ? "" : "Nada novo por aqui."}</p>`);
    const more = r.m < r.mPages || r.t < r.tPages;
    $("#kwMore").innerHTML = `${hidden > 0 || r.showRated ? `<p class="muted small" style="margin:14px 0 0">${r.showRated ? "Mostrando também os que você já avaliou." : `Ocultei ${hidden} que você já avaliou ou pulou.`} <button class="link" id="kwShow">${r.showRated ? "Ocultar" : "Mostrar"}</button></p>` : ""}
      ${more ? `<button class="btn block" id="kwMoreBtn" style="margin-top:14px" ${r.busy ? "disabled" : ""}>${r.busy ? "Carregando…" : "Ver mais"}</button>` : ""}`;
    bindRows(list, vis, () => kwRender(kw), rateSimilar);
    const sh = $("#kwShow"); if (sh) sh.onclick = () => { r.showRated = !r.showRated; kwRender(kw); };
    const mb = $("#kwMoreBtn"); if (mb) mb.onclick = async () => { mb.disabled = true; mb.textContent = "Carregando…"; await kwMore(kw, vis.length + 15); kwRender(kw); };
  }

  async function drawKwResults(kw, seq) {
    if (kw.person) return kw.credits ? drawPerson(kw, seq) : loadPerson(kw, seq);
    const box = $("#sr");
    box.innerHTML = `
      <div class="chips wrap" style="margin-bottom:6px"><button class="chip solid" id="kwOff">${esc(kw.label)} ${IC.x.replace("<svg", '<svg width="14" height="14"')}</button></div>
      <div class="section-h"><div><h2>Resultados para "${esc(kw.label)}"</h2><div class="muted small" id="kwN"></div></div></div>
      <button class="btn primary block" id="kwDeck">${IC.sparkle} Ver em cartões</button>
      <div class="list" id="kwList"><div style="display:grid;place-items:center;padding:30px"><div class="spinner"></div></div></div>
      <div id="kwMore"></div>`;
    $("#kwOff").onclick = () => { U.search.kw = null; drawSearch(); };
    $("#kwDeck").onclick = () => {
      U.mode = kw.genres
        ? { label: `Tema: ${kw.label}`, genres: kw.genres, all: true, kw: kw.id ? { id: kw.id, name: kw.name } : null, maxRuntime: 0, page: 0 }
        : { label: `Tema: ${kw.label}`, genres: [], kw, maxRuntime: 0, page: 0 };
      U.deck = []; U.deckError = null; go("home");
    };
    if (!kw.res) kw.res = { items: new Map(), m: 0, t: 0, mPages: 1, tPages: 1, mTotal: 0, tTotal: 0, showRated: false, busy: false, err: "" };
    if (!kw.res.items.size) {
      await kwMore(kw, 15);
      if (seq !== U.search.seq) return;
    }
    kwRender(kw);
  }

  function rowHTML(it) {
    const rec = S.items[it.k];
    return `<button class="row-item" data-k="${it.k}">
      <img src="${tmdb.img(it.poster, "w185")}" alt="" loading="lazy">
      <div class="body">
        <h3>${esc(it.title)}</h3>
        <div class="meta"><span>${TYPE_N[it.type]}</span>${it.year ? `<span>· ${esc(it.year)}</span>` : ""}${isUnreleased(it) ? `<span class="soon">Em breve</span>` : it.vote ? ratingPill(it.vote) : ""}</div>
        ${rec ? `<div class="status">${statusText(rec)}</div>` : it.overview ? `<p>${esc(it.overview)}</p>` : ""}
      </div>
      <span class="chev">${IC.chev}</span>
    </button>`;
  }
  function bindRows(root, items, refresh, onRated) {
    root.onclick = e => {
      const r = e.target.closest(".row-item"); if (!r) return;
      const it = items.find(i => i.k === r.dataset.k);
      openDetail(it, { refresh, onRated });
    };
  }

  /* ---------- importar lista de títulos ---------- */
  function openImport(onDone) {
    const ov = openOverlay(`<div class="sheet" id="impS"></div>`);
    const sheet = $("#impS", ov);
    const drawInput = (text = "") => {
      sheet.innerHTML = `<div class="grab"></div>
        <h2>Importar lista</h2>
        <p class="muted" style="margin-bottom:10px">Um título por linha. Filmes e séries podem vir misturados. Se souber o ano, ponha entre parênteses: Klaus (2019). Tudo entra em Quero ver.</p>
        <textarea id="impT" class="imp-t" rows="9" placeholder="Um Natal Quase Perfeito&#10;Klaus (2019)&#10;...">${esc(text)}</textarea>
        <button class="btn primary" id="impGo" style="width:100%;margin-top:12px">Procurar títulos</button>`;
      $("#impGo").onclick = () => run($("#impT").value);
    };
    async function run(text) {
      const lines = text.split("\n").map(s => s.trim()).filter(Boolean);
      if (!lines.length) return;
      sheet.innerHTML = `<div class="grab"></div><h2>Procurando...</h2><div style="display:grid;place-items:center;padding:30px"><div class="spinner"></div></div>`;
      const rows = await Promise.all(lines.map(async line => {
        const ym = line.match(/\((\d{4})\)\s*$/), year = ym ? ym[1] : "";
        const q = line.replace(/\(\d{4}\)\s*$/, "").trim();
        let alts = [];
        try {
          const r = await tmdb.get("/search/multi", { query: q, include_adult: "false" });
          alts = (r.results || []).filter(x => x.media_type === "movie" || x.media_type === "tv").map(x => tmdb.norm(x, x.media_type)).filter(Boolean);
          if (year) alts.sort((a, b) => (b.year === year) - (a.year === year));
        } catch (e) { alts = []; }
        alts = alts.slice(0, 4);
        return { line, alts, i: 0, on: !!alts.length && !S.items[alts[0].k] };
      }));
      drawRows(rows);
    }
    function drawRows(rows) {
      const cur = r => r.alts[r.i];
      const n = rows.filter(r => r.on).length;
      sheet.innerHTML = `<div class="grab"></div>
        <h2>Confira</h2>
        <p class="muted" style="margin-bottom:8px">Veja se o título achado é o certo. Toque em "Trocar" para ver outra opção.</p>
        <div class="imp-list">${rows.map((r, x) => {
          const it = cur(r);
          if (!it) return `<div class="imp-row off"><div class="imp-b"><b>${esc(r.line)}</b><div class="muted">Não encontrei</div></div></div>`;
          const has = S.items[it.k];
          return `<div class="imp-row ${r.on ? "" : "off"}">
            <img src="${tmdb.img(it.poster, "w185")}" alt="">
            <div class="imp-b"><b>${esc(it.title)}</b><div class="muted">${TYPE_N[it.type]}${it.year ? " · " + esc(it.year) : ""}${has ? " · já está na sua lista" : ""}</div>
              ${r.alts.length > 1 ? `<button class="imp-sw" data-sw="${x}">Trocar</button>` : ""}</div>
            <button class="imp-ck ${r.on ? "on" : ""}" data-ck="${x}" aria-label="Incluir">${r.on ? IC.check : ""}</button>
          </div>`;
        }).join("")}</div>
        <button class="btn primary" id="impAdd" style="width:100%;margin-top:12px" ${n ? "" : "disabled"}>Adicionar ${n} em Quero ver</button>
        <button class="btn ghost" id="impBack" style="width:100%;margin-top:8px">Voltar</button>`;
      $(".imp-list", sheet).onclick = e => {
        const sw = e.target.closest("[data-sw]"), ck = e.target.closest("[data-ck]");
        if (sw) { const r = rows[+sw.dataset.sw]; r.i = (r.i + 1) % r.alts.length; r.on = !S.items[cur(r).k]; drawRows(rows); }
        else if (ck) { const r = rows[+ck.dataset.ck]; if (cur(r)) { r.on = !r.on; drawRows(rows); } }
      };
      $("#impBack").onclick = () => drawInput(rows.map(r => r.line).join("\n"));
      $("#impAdd").onclick = () => {
        const sel = rows.filter(r => r.on).map(cur);
        sel.forEach(it => { if (!S.items[it.k]) store.setStatus(it, "want"); });
        closeOverlay();
        toast(`${sel.length} título${sel.length > 1 ? "s" : ""} em Quero ver`, null, null, 3500);
        if (onDone) onDone();
      };
    }
    drawInput();
  }

  /* ---------- lançamentos ---------- */
  const addDays = n => { const x = new Date(); x.setDate(x.getDate() + n); return `${x.getFullYear()}-${pad2(x.getMonth() + 1)}-${pad2(x.getDate())}`; };
  U.prov = U.prov || {};
  async function lnLoad(type, when) {
    const L = U.ln, key = type + when;
    const d = L.data[key] || (L.data[key] = { items: [], page: 0, pages: 1, loading: false, err: "" });
    if (d.loading || d.page >= d.pages) return d;
    d.loading = true; d.err = "";
    const f = type === "movie" ? "primary_release_date" : "first_air_date";
    const p = { region: "BR", sort_by: "popularity.desc", page: d.page + 1 };
    if (when === "out") { p[f + ".gte"] = addDays(-45); p[f + ".lte"] = dayKey(); }
    else { p[f + ".gte"] = addDays(1); p[f + ".lte"] = addDays(120); }
    try {
      const r = await tmdb.get(`/discover/${type}`, p);
      const seen = new Set(d.items.map(i => i.k));
      tmdb.list(r, type).forEach(i => { if (i.date && !seen.has(i.k)) d.items.push(i); });
      d.page += 1; d.pages = Math.min(r.total_pages || 1, 5);
    } catch (e) { d.err = e.message || "erro"; }
    d.loading = false;
    return d;
  }
  async function lnSeasons(when) {
    const L = U.ln;
    if (L.seasons[when]) return L.seasons[when];
    const lo = when === "out" ? addDays(-45) : addDays(1), hi = when === "out" ? dayKey() : addDays(120);
    const cand = new Map();
    try {
      const r = await tmdb.get("/discover/tv", { sort_by: "popularity.desc", "air_date.gte": lo, "air_date.lte": hi, page: 1 });
      tmdb.list(r, "tv").forEach(i => cand.set(i.k, i));
    } catch (e) { /* segue com as séries do usuário */ }
    Object.values(S.items).filter(i => i.type === "tv" && ["want", "watching", "liked"].includes(i.status)).slice(0, 40)
      .forEach(i => { if (!cand.has(i.k)) cand.set(i.k, i); });
    const out = [];
    await Promise.all([...cand.values()].map(async it => {
      try {
        const d = await tmdb.get(`/tv/${it.id}`, {});
        (d.seasons || []).forEach(se => {
          if (se.season_number > 1 && se.air_date && se.air_date >= lo && se.air_date <= hi)
            out.push(Object.assign({}, it, { season: se.season_number, sdate: se.air_date, date: it.date || d.first_air_date || "" }));
        });
      } catch (e) { /* ignora esta série */ }
    }));
    L.seasons[when] = out;
    return out;
  }
  async function lnProviders(it) {
    if (U.prov[it.k] !== undefined) return U.prov[it.k];
    let out = null;
    try {
      const r = await tmdb.get(`/${it.type}/${it.id}/watch/providers`, {});
      const br = (r.results || {}).BR;
      out = br ? (br.flatrate || []).map(p => ({ n: p.provider_name, l: p.logo_path })) : [];
    } catch (e) { out = null; }
    U.prov[it.k] = out;
    return out;
  }
  function lnItems() {
    const L = U.ln, d = L.data[L.type + L.when];
    const extra = L.type === "tv" ? (L.seasons[L.when] || []) : [];
    let items = (d ? d.items.concat(extra) : []).filter(it => {
      const rec = S.items[it.k];
      return !(rec && (rec.status === "disliked" || rec.status === "dislike")) && !S.skips[it.k];
    });
    const dt = i => i.sdate || i.date;
    items.sort((a, b) => L.when === "out" ? (dt(a) < dt(b) ? 1 : -1) : (dt(a) > dt(b) ? 1 : -1));
    return items;
  }
  function lnProvLine(it) {
    const L = U.ln, fd = fmtDate(it.sdate || it.date).replace(new RegExp("/" + new Date().getFullYear() + "$"), ""), dt = it.season ? (L.when === "out" ? `T${it.season} saiu ${fd}` : `T${it.season} estreia ${fd}`) : (L.when === "out" ? `Saiu ${fd}` : `Estreia ${fd}`);
    let right = "";
    if (L.when === "out") {
      const p = U.prov[it.k];
      if (p === undefined) right = `<span class="muted">Buscando onde assistir...</span>`;
      else if (p === null) right = `<span class="muted">Streaming: não consegui ver</span>`;
      else if (!p.length) right = `<span class="muted">Sem streaming no Brasil ainda</span>`;
      else right = p.map(x => `<span class="pv">${x.l ? `<img src="${tmdb.img(x.l, "w92")}" alt="">` : ""}${esc(x.n)}</span>`).join("");
    }
    return `<div class="lnline">${it.season ? `<span class="soon">Nova temporada</span>` : ""}<span class="lndate">${dt}</span>${right}</div>`;
  }
  function lnDraw() {
    const L = U.ln, d = L.data[L.type + L.when], box = $("#lnL");
    if (!box) return;
    if (!d || (d.loading && !d.items.length)) { box.innerHTML = `<div style="display:grid;place-items:center;padding:40px"><div class="spinner"></div></div>`; $("#lnP").innerHTML = ""; return; }
    let items = lnItems();
    const names = {};
    if (L.when === "out") items.forEach(it => (U.prov[it.k] || []).forEach(p => names[p.n] = (names[p.n] || 0) + 1));
    const pn = Object.keys(names).sort((a, b) => names[b] - names[a]);
    if (L.prov && !names[L.prov]) L.prov = "";
    $("#lnP").innerHTML = pn.length ? [`<button class="chip ${L.prov ? "" : "on"}" data-p="">Todos</button>`].concat(pn.map(n => `<button class="chip ${L.prov === n ? "on" : ""}" data-p="${esc(n)}">${esc(n)} <small>${names[n]}</small></button>`)).join("") : "";
    if (L.prov) items = items.filter(it => (U.prov[it.k] || []).some(p => p.n === L.prov));
    if (!items.length) box.innerHTML = `<p class="muted" style="padding:24px 4px">${d.err ? "Não consegui carregar. Confira a internet e a chave." : "Nada por aqui ainda."}</p>`;
    else box.innerHTML = items.map(it => `<div class="lnrow">${rowHTML(it)}${lnProvLine(it)}</div>`).join("") +
      (d.page < d.pages ? `<button class="btn ghost" id="lnMore" style="width:100%;margin:10px 0">${d.loading ? "Carregando..." : "Ver mais"}</button>` : "");
    bindRows(box, items, lnDraw, lnDraw);
    const more = $("#lnMore");
    if (more) more.onclick = ev => { ev.stopPropagation(); lnFetch(true); };
  }
  async function lnFetch() {
    const L = U.ln, type = L.type, when = L.when, key = type + when;
    const same = () => U.tab === "launch" && L.type === type && L.when === when;
    const p = lnLoad(type, when);
    if (same()) lnDraw();
    const d = await p;
    if (!same()) return;
    lnDraw();
    if (type === "tv") { await lnSeasons(when); if (!same()) return; lnDraw(); }
    if (when === "out") {
      const todo = lnItems().filter(it => U.prov[it.k] === undefined);
      await Promise.all(todo.map(it => lnProviders(it)));
      if (same()) lnDraw();
    }
  }
  /* ---------- em alta (linhas horizontais) ---------- */
  U.hot = U.hot || { at: 0, trend: [], pop: [] };
  const hotOk = it => { const r = S.items[it.k]; return !(r && ["disliked", "dislike"].includes(r.status)) && !S.skips[it.k]; };
  function hotTag(it, when) {
    if (it.season) return `T${it.season}`;
    if (!when) return "";
    const d = it.sdate || it.date; if (!d) return "";
    const diff = Math.round((new Date(d + "T12:00:00") - new Date(dayKey() + "T12:00:00")) / 864e5);
    if (when === "out") return diff >= -14 ? "Novo" : "";
    return diff <= 0 ? "Hoje" : diff === 1 ? "Amanhã" : diff <= 30 ? `Em ${diff} dias` : "";
  }
  function hotList(when) {
    const L = U.ln, f = U.hf, types = f === "all" ? ["movie", "tv"] : [f];
    let out = [];
    types.forEach(t => { const d = L.data[t + when]; if (d) out = out.concat(d.items); });
    out = out.filter(hotOk);
    if (when === "out") out.sort((a, b) => (a.date < b.date ? 1 : -1)); else out.sort((a, b) => (b.pop || 0) - (a.pop || 0));
    return out.slice(0, 20);
  }
  function hotDraw() {
    const box = $("#hotBody"); if (!box) return;
    const L = U.ln, H = U.hot, f = U.hf, shown = [];
    const sec = (id, title, items, when, more) => {
      items = items.filter(hotOk); items.forEach(i => shown.push(i));
      return hSection(id, title, items.map(i => hCard(i, { tag: hotTag(i, when), meta: i.season ? `Temporada ${i.season}` : [i.year, i.type === "tv" ? "Série" : "Filme"].filter(Boolean).join(" · ") })), more);
    };
    const mix = type => ["movie", "tv"].filter(t => f === "all" || f === t).map(t => H[type].filter(i => i.type === t));
    const inter = lists => { const o = [], n = Math.max(...lists.map(l => l.length), 0); for (let i = 0; i < n; i++) lists.forEach(l => { if (l[i]) o.push(l[i]); }); return o; };
    const seasons = f === "movie" ? [] : ["out", "soon"].flatMap(w => L.seasons[w] || []).filter(hotOk).sort((a, b) => (a.sdate < b.sdate ? -1 : 1)).slice(0, 20);
    const html = sec("hTrend", "Em alta esta semana", inter(mix("trend")).slice(0, 20), "") +
      sec("hOut", "Já saiu", hotList("out"), "out", true) +
      sec("hSoon", "Mais aguardados", hotList("soon"), "soon", true) +
      sec("hSeas", "Novas temporadas", seasons, "soon", f !== "movie") +
      sec("hPop", "Populares", inter(mix("pop")).slice(0, 20), "");
    box.innerHTML = html || `<div style="display:grid;place-items:center;padding:40px"><div class="spinner"></div></div>`;
    bindH(box, shown, hotDraw);
    box.onclick = e => {
      const mo = e.target.closest("[data-more]"); if (!mo) return;
      const id = mo.dataset.more;
      if (id === "hSeas") return renderLaunchAll("tv", "soon");
      renderLaunchAll(f === "all" ? "movie" : f, id === "hOut" ? "out" : "soon");
    };
  }
  async function hotFetch() {
    const L = U.ln = U.ln || { type: "movie", when: "out", prov: "", data: {}, seasons: {} }, H = U.hot;
    const same = () => U.tab === "launch" && $("#hotBody");
    const jobs = [];
    if (!H.at || Date.now() - H.at > 20 * 60e3) {
      H.at = Date.now();
      jobs.push(Promise.all(["movie", "tv"].map(async t => {
        const ok = i => i.poster && !S.items[i.k] && !engine.seen(i.k);
        const [tr, po] = await Promise.all([tmdb.get(`/trending/${t}/week`).catch(() => null), tmdb.get(`/${t}/popular`, { region: "BR" }).catch(() => null)]);
        if (!tr && !po) H.at = 0;
        if (tr) H.trend = H.trend.filter(i => i.type !== t).concat(tmdb.list(tr, t).filter(ok));
        if (po) H.pop = H.pop.filter(i => i.type !== t).concat(tmdb.list(po, t).filter(ok));
      })).then(() => same() && hotDraw()));
    }
    ["movie", "tv"].forEach(t => ["out", "soon"].forEach(w => jobs.push(lnLoad(t, w).then(() => same() && hotDraw()))));
    ["out", "soon"].forEach(w => jobs.push(lnSeasons(w).then(() => same() && hotDraw())));
    await Promise.all(jobs);
  }
  function renderLaunch() {
    U.hf = U.hf || "all";
    U.ln = U.ln || { type: "movie", when: "out", prov: "", data: {}, seasons: {} };
    screen.innerHTML = `
      <div class="topbar">${WM}</div>
      <h1>Em alta</h1>
      <div class="chips" id="hf" style="margin-top:8px">${[["all", "Tudo"], ["tv", "Séries"], ["movie", "Filmes"]].map(([k, n]) => `<button class="chip ${U.hf === k ? "on" : ""}" data-hf="${k}">${n}</button>`).join("")}</div>
      <div id="hotBody"></div>
      <p class="muted" style="font-size:12px;margin:14px 0 4px">Onde assistir (ao tocar em Já saiu): dados do JustWatch, via TMDB. Pode faltar título ou estar desatualizado.</p>`;
    $("#hf").onclick = e => { const b = e.target.closest("[data-hf]"); if (!b) return; U.hf = b.dataset.hf; $$("#hf .chip").forEach(c => c.classList.toggle("on", c.dataset.hf === U.hf)); hotDraw(); };
    hotDraw(); hotFetch();
  }

  function renderLaunchAll(type, when) {
    const L = U.ln = U.ln || { type: "movie", when: "out", prov: "", data: {}, seasons: {} };
    if (type) { L.type = type; L.when = when; L.prov = ""; }
    screen.innerHTML = `
      <div class="topbar">${WM}</div>
      <button class="btn ghost" id="lnBack" style="margin:0 0 6px;padding:6px 12px">${IC.chev.replace("<svg", '<svg style="transform:rotate(180deg)"')} Em alta</button>
      <h1>Lançamentos</h1>
      <div class="seg" id="lnT" style="margin:8px 0">${[["movie", "Filmes"], ["tv", "Séries"]].map(([k, n]) => `<button data-t="${k}" class="${k === L.type ? "on" : ""}">${n}</button>`).join("")}</div>
      <div class="seg" id="lnW" style="margin:0 0 8px">${[["out", "Já saiu"], ["soon", "Em breve"]].map(([k, n]) => `<button data-w="${k}" class="${k === L.when ? "on" : ""}">${n}</button>`).join("")}</div>
      <div class="chips" id="lnP"></div>
      <div id="lnL"></div>
      <p class="muted" style="font-size:12px;margin:14px 0 4px">Onde assistir: dados do JustWatch, via TMDB. Pode faltar título ou estar desatualizado.</p>`;
    $("#lnBack").onclick = () => renderLaunch();
    $("#lnT").onclick = e => { const b = e.target.closest("[data-t]"); if (!b) return; L.type = b.dataset.t; L.prov = ""; renderLaunchAll(); };
    $("#lnW").onclick = e => { const b = e.target.closest("[data-w]"); if (!b) return; L.when = b.dataset.w; L.prov = ""; renderLaunchAll(); };
    $("#lnP").onclick = e => { const b = e.target.closest("[data-p]"); if (!b) return; L.prov = b.dataset.p; lnDraw(); };
    lnFetch();
  }

  /* ---------- atalho: criar/editar ---------- */
  function openShortcut(sc) {
    const editing = !!sc;
    const d = sc ? JSON.parse(JSON.stringify(sc)) : { id: "s" + Date.now(), name: "", emoji: "🍿", type: "movie", genres: [], kw: null, maxRuntime: 0 };
    const EMO = ["🍿", "🌧️", "🍃", "🔥", "😂", "💘", "👻", "🚀", "🎄", "🧠", "😭", "🛋️"];
    const ov = openOverlay(`<div class="sheet" id="scS"></div>`);
    const sheet = $("#scS", ov);
    const draw = () => {
      sheet.innerHTML = `<div class="grab"></div>
        <h2>${editing ? "Editar atalho" : "Novo atalho"}</h2>
        <label class="lbl">Nome</label>
        <div class="field"><input id="scN" maxlength="28" placeholder="Ex.: Sexta à noite" value="${esc(d.name)}"></div>
        <label class="lbl">Ícone</label>
        <div class="chips wrap" id="scE">${EMO.map(e => `<button class="chip ${d.emoji === e ? "on" : ""}" data-e="${e}" style="font-size:18px">${e}</button>`).join("")}</div>
        <label class="lbl">Tipo</label>
        <div class="seg" id="scT">
          <button data-t="movie" class="${d.type === "movie" ? "on" : ""}">Filmes</button>
          <button data-t="tv" class="${d.type === "tv" ? "on" : ""}">Séries</button>
          <button data-t="both" class="${d.type === "both" ? "on" : ""}">Ambos</button>
        </div>
        <label class="lbl">Gêneros (qualquer um deles)</label>
        <div class="chips wrap" id="scG">${UD.GENRES.map(g => `<button class="chip ${d.genres.includes(g.k) ? "on" : ""}" data-g="${g.k}">${g.e} ${g.n}</button>`).join("")}</div>
        <label class="lbl">Tema (opcional)</label>
        ${d.kw ? `<div class="chips wrap"><button class="chip solid" id="scKx">${esc(d.kw.label || d.kw.name)} ${IC.x.replace("<svg", '<svg width="14" height="14"')}</button></div>`
               : `<div class="field"><input id="scK" placeholder="Ex.: natal, viagem no tempo" autocomplete="off"></div><div class="chips wrap" id="scKs" style="margin-top:8px"></div>`}
        <label class="lbl">Duração máxima</label>
        <select class="sel" id="scR">${[[0, "Qualquer"], [90, "Até 1h30"], [110, "Até 1h50"], [120, "Até 2h"], [150, "Até 2h30"]].map(([v, t]) => `<option value="${v}" ${d.maxRuntime === v ? "selected" : ""}>${t}</option>`).join("")}</select>
        <div class="err" id="scErr"></div>
        <div class="detail-actions">
          ${editing ? `<button class="btn danger" id="scDel">${IC.trash} Excluir</button>` : `<button class="btn" id="scCancel">Cancelar</button>`}
          <button class="btn primary" id="scOk">Salvar</button>
        </div>`;
      $("#scN", sheet).oninput = e => (d.name = e.target.value);
      $("#scE", sheet).onclick = e => { const b = e.target.closest("[data-e]"); if (b) { d.emoji = b.dataset.e; $$("#scE .chip", sheet).forEach(c => c.classList.toggle("on", c === b)); } };
      $("#scT", sheet).onclick = e => { const b = e.target.closest("[data-t]"); if (b) { d.type = b.dataset.t; $$("#scT button", sheet).forEach(c => c.classList.toggle("on", c === b)); } };
      $("#scG", sheet).onclick = e => {
        const b = e.target.closest("[data-g]"); if (!b) return;
        const k = b.dataset.g;
        d.genres = d.genres.includes(k) ? d.genres.filter(x => x !== k) : d.genres.concat(k);
        b.classList.toggle("on");
      };
      $("#scR", sheet).onchange = e => (d.maxRuntime = +e.target.value);
      if ($("#scKx", sheet)) $("#scKx", sheet).onclick = () => { d.kw = null; draw(); };
      if ($("#scK", sheet)) {
        let t;
        $("#scK", sheet).oninput = e => {
          const q = e.target.value;
          const box = $("#scKs", sheet);
          box.innerHTML = dictMatches(q).map(x => `<button class="chip" data-pt="${esc(x)}">${esc(x)}</button>`).join("");
          clearTimeout(t);
          if (q.trim().length >= 3) t = setTimeout(async () => {
            try {
              const r = await tmdb.get("/search/keyword", { query: UD.DICT[q.toLowerCase().trim()] || q, language: "en-US" });
              if ($("#scK", sheet) && $("#scK", sheet).value === q)
                box.insertAdjacentHTML("beforeend", (r.results || []).slice(0, 4).map(k => `<button class="chip" data-kwid="${k.id}" data-kwname="${esc(k.name)}">${esc(k.name)} <small>tema</small></button>`).join(""));
            } catch (e2) { /* sem internet */ }
          }, 350);
        };
        $("#scKs", sheet).onclick = async e => {
          const b = e.target.closest(".chip"); if (!b) return;
          if (b.dataset.kwid) {
            const q = $("#scK", sheet).value.trim().toLowerCase();
            d.kw = { id: +b.dataset.kwid, name: b.dataset.kwname, label: q || b.dataset.kwname };
            if (q && !UD.DICT[q] && !S.learned[q]) { S.learned[q] = { id: d.kw.id, name: d.kw.name }; store.save(); }
          } else {
            try { const kw = await resolveTheme(b.dataset.pt); if (kw) d.kw = Object.assign({ label: b.dataset.pt }, kw); }
            catch (err) { $("#scErr", sheet).textContent = err.message; return; }
          }
          d.name = $("#scN", sheet).value;
          draw();
        };
      }
      $("#scOk", sheet).onclick = () => {
        d.name = $("#scN", sheet).value.trim();
        if (!d.name) { $("#scErr", sheet).textContent = "Dê um nome ao atalho."; return; }
        if (!d.genres.length && !d.kw) { $("#scErr", sheet).textContent = "Escolha pelo menos um gênero ou um tema."; return; }
        const i = S.shortcuts.findIndex(s => s.id === d.id);
        if (i >= 0) S.shortcuts[i] = d; else S.shortcuts.push(d);
        store.save(); closeOverlay(); if (U.tab === "search") drawSearch();
      };
      if ($("#scCancel", sheet)) $("#scCancel", sheet).onclick = closeOverlay;
      if ($("#scDel", sheet)) $("#scDel", sheet).onclick = () => {
        S.shortcuts = S.shortcuts.filter(s => s.id !== d.id); store.save(); closeOverlay(); if (U.tab === "search") drawSearch();
      };
    };
    draw();
  }

  /* =========================================================
     LISTAS
     ========================================================= */
  /* ---------- histórico ---------- */
  U.histN = 40;
  function logEntries(type) {
    const rows = S.log.filter(e => S.items[e.k] && S.items[e.k].type === type)
      .sort((a, b) => b.d.localeCompare(a.d) || b.ts - a.ts);
    const logged = new Set(S.log.map(e => e.k));
    const nodate = Object.values(S.items).filter(i => i.type === type && (i.status === "liked" || i.status === "disliked") && !logged.has(i.k))
      .sort((a, b) => b.at - a.at);
    return { rows, nodate };
  }
  function dayLabel(d) {
    const t = dayKey(), y = new Date(); y.setDate(y.getDate() - 1);
    if (d === t) return "Hoje";
    if (d === `${y.getFullYear()}-${pad2(y.getMonth() + 1)}-${pad2(y.getDate())}`) return "Ontem";
    const [yy, m, dd] = d.split("-").map(Number);
    return new Date(yy, m - 1, dd).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  }
  function histRow(it, sub, id) {
    return `<button class="hrow" data-h="${id}"><img src="${tmdb.img(it.poster, "w185")}" alt="" loading="lazy"><div class="body"><h3>${esc(it.title)}</h3><div class="meta">${sub}</div></div><span class="chev">${IC.chev}</span></button>`;
  }
  function histHTML(h) {
    if (!h.rows.length && !h.nodate.length) return `<p class="muted" style="margin-top:24px">O Histórico começa a ser preenchido quando você marca algo como assistido e responde "Foi agora?", ou usa o botão "Vi T1E2".</p>`;
    let out = "", last = "";
    h.rows.slice(0, U.histN).forEach(e => {
      const it = S.items[e.k];
      if (e.d !== last) { out += `<div class="hday">${dayLabel(e.d)}</div>`; last = e.d; }
      const st = it.status === "liked" ? " · Gostei" : it.status === "disliked" ? " · Não gostei" : "";
      const sub = e.kind === "ep" ? `T${e.s} · E${e.e}<span class="nm" data-nm="${it.id}:${e.s}:${e.e}"></span>`
        : e.kind === "season" ? `Temporada ${e.s} · ${e.n} episódio${e.n > 1 ? "s" : ""}`
        : (it.type === "tv" ? "Série completa" : "Filme" + (it.year ? ` · ${esc(it.year)}` : "")) + st;
      out += histRow(it, sub, e.id);
    });
    if (h.rows.length > U.histN) out += `<button class="btn block" id="hMore" style="margin:14px 0">Ver mais</button>`;
    if (h.nodate.length) {
      out += `<div class="hday">Sem data <small>(toque para colocar a data)</small></div>`;
      h.nodate.forEach(it => { out += histRow(it, (it.type === "tv" ? "Série" : "Filme") + (it.year ? ` · ${esc(it.year)}` : "") + (it.status === "liked" ? " · Gostei" : " · Não gostei"), "k:" + it.k); });
    }
    return out;
  }
  function histBind(h) {
    const root = $("#ll");
    root.onclick = e => {
      if (e.target.closest("#hMore")) { U.histN += 40; return renderLists(); }
      const b = e.target.closest("[data-h]"); if (!b) return;
      const id = b.dataset.h;
      histEdit(id.startsWith("k:") ? { item: S.items[id.slice(2)] } : { entry: S.log.find(x => x.id === id) });
    };
    // nomes dos episódios (busca por temporada, uma vez só)
    const need = new Map();
    $$("[data-nm]", root).forEach(el => { const [id, sn] = el.dataset.nm.split(":"); need.set(id + ":" + sn, [id, sn]); });
    need.forEach(async ([id, sn]) => {
      try {
        const r = await tmdb.get(`/tv/${id}/season/${sn}`);
        $$(`[data-nm^="${id}:${sn}:"]`, root).forEach(el => {
          const ep = (r.episodes || []).find(x => x.episode_number === +el.dataset.nm.split(":")[2]);
          if (ep && ep.name) el.textContent = " - " + ep.name;
        });
      } catch (err) { /* sem nome */ }
    });
  }
  function histEdit(ref) {
    const e = ref.entry, it = ref.item || (e && S.items[e.k]); if (!it) return;
    const what = !e ? "Sem data" : e.kind === "ep" ? `T${e.s} · E${e.e}` : e.kind === "season" ? `Temporada ${e.s} completa` : (it.type === "tv" ? "Série completa" : "Filme");
    const ov = openOverlay(`
      <div class="modal">
        <h2>${esc(it.title)}</h2>
        <p>${esc(what)}</p>
        <label class="muted small" for="hd" style="display:block;text-align:left;margin:4px 0 6px">Data em que assistiu</label>
        <input type="date" id="hd" class="dateinp" value="${e ? e.d : dayKey()}" max="${dayKey()}">
        <div class="two" style="margin-top:14px">
          <button class="btn primary" id="hSave">Salvar data</button>
          <button class="btn" id="hNow">Foi hoje</button>
        </div>
        ${e ? `<button class="btn wide3" id="hDel" style="margin-top:10px">${IC.trash} Tirar do histórico</button>` : ""}
        <button class="cancel" id="hX">Fechar</button>
      </div>`, { center: true });
    const save = date => {
      if (!date) return toast("Escolha uma data.");
      if (e) { e.d = date; e.ts = new Date(date + "T12:00:00").getTime(); store.save(); }
      else store.logWatch(it, { kind: "title" }, date);
      if (date === dayKey()) store.markToday();
      closeOverlay(); renderLists();
    };
    $("#hSave", ov).onclick = () => save($("#hd", ov).value);
    $("#hNow", ov).onclick = () => save(dayKey());
    const del = $("#hDel", ov); if (del) del.onclick = () => { store.unlog(x => x.id === e.id); closeOverlay(); renderLists(); };
    $("#hX", ov).onclick = () => closeOverlay();
  }

  function listsOverview() {
    U.lf = U.lf || "all";
    const f = U.lf, ok = i => f === "all" || i.type === f;
    const all = Object.values(S.items).filter(ok).sort((a, b) => (b.last || b.at) - (a.last || a.at));
    const defs = [
      ["lWant", "Quero ver", "want", i => i.status === "want", i => isUnreleased(i) ? "Em breve" : ""],
      ["lWatch", "Assistindo", "watching", i => i.status === "watching" && i.type === "tv", i => { const ne = store.nextEp(i.k); return ne ? epLabel(ne) : ""; }],
      ["lSeen", "Assistidos", "watched", i => ["liked", "disliked", "dropped"].includes(i.status), i => i.status === "liked" ? "Gostei" : i.status === "dropped" ? "Desisti" : "Não gostei"],
      ["lDrop", "Desisti", "dropped", i => i.status === "dropped", () => ""],
      ["lNope", "Não gostei", "nope", i => i.status === "dislike" || i.status === "disliked", () => ""]
    ];
    const shown = [];
    let html = defs.map(([id, n, , fn, tg]) => {
      const list = all.filter(fn); list.forEach(i => shown.push(i));
      return hSection(id, `${n} <small class="cnt">${list.length}</small>`, list.slice(0, 20).map(i => hCard(i, { tag: tg(i) })), true);
    }).join("");
    const seen = new Set(), hc = [];
    S.log.filter(e => S.items[e.k] && ok(S.items[e.k])).sort((a, b) => b.d.localeCompare(a.d) || b.ts - a.ts).forEach(e => {
      if (seen.has(e.k) || hc.length >= 20) return; seen.add(e.k);
      const it = S.items[e.k]; shown.push(it);
      hc.push(hCard(it, { tag: dayLabel(e.d), meta: e.kind === "ep" ? `T${e.s} · E${e.e}` : e.kind === "season" ? `Temporada ${e.s}` : it.type === "tv" ? "Série completa" : "Filme" }));
    });
    html += hSection("lHist", "Histórico", hc, true);
    screen.innerHTML = `
      <div class="topbar">${WM}</div>
      <h1>Minhas listas</h1>
      <div class="chips" id="lf" style="margin-top:8px">${[["all", "Tudo"], ["tv", "Séries"], ["movie", "Filmes"]].map(([k, n]) => `<button class="chip ${f === k ? "on" : ""}" data-lf="${k}">${n}</button>`).join("")}</div>
      <div id="lsAll">${html || `<p class="muted" style="margin-top:24px">Nada aqui ainda. Arraste cartões para a direita em Descobrir ou marque o que já assistiu.</p>`}</div>
      <button class="btn ghost" id="impList" style="width:100%;margin:14px 0 4px">Importar lista de títulos</button>`;
    $("#lf").onclick = e => { const b = e.target.closest("[data-lf]"); if (b) { U.lf = b.dataset.lf; listsOverview(); } };
    $("#impList").onclick = () => openImport(renderLists);
    const box = $("#lsAll");
    bindH(box, shown, renderLists);
    box.addEventListener("click", e => {
      const mo = e.target.closest("[data-more]"); if (!mo) return;
      const m = { lWant: "want", lWatch: "watching", lSeen: "watched", lDrop: "dropped", lNope: "nope", lHist: "hist" }[mo.dataset.more];
      U.listTab = m; U.listType = f !== "all" ? f : (m === "watching" ? "tv" : (U.listType || "movie")); U.listOpen = true; renderLists();
    });
  }

  function renderLists() {
    if (!U.listOpen) return listsOverview();
    U.listType = U.listType || S.type || "movie";
    if (U.listType === "movie" && U.listTab === "watching") U.listTab = "want";
    const base = Object.values(S.items).filter(i => i.type === U.listType);
    const groups = {
      want: { n: "Quero ver", f: i => i.status === "want", ic: IC.heart },
      watching: { n: "Assistindo", f: i => i.status === "watching", ic: IC.play },
      hist: { n: "Histórico", f: () => false, ic: IC.history },
      watched: { n: "Assistidos", f: i => i.status === "liked" || i.status === "disliked" || i.status === "dropped", ic: IC.check },
      dropped: { n: "Desisti", f: i => i.status === "dropped", ic: IC.pause },
      nope: { n: "Não gostei", f: i => i.status === "dislike" || i.status === "disliked", ic: IC.thumbDown }
    };
    Object.values(groups).forEach(v => (v.c = base.filter(v.f).length));
    const hist = logEntries(U.listType);
    groups.hist.c = hist.rows.length + hist.nodate.length;
    const g = groups[U.listTab];
    const items = base.filter(g.f).sort((a, b) => (b.last || b.at) - (a.last || a.at));
    screen.innerHTML = `
      <div class="topbar">${WM}</div>
      <button class="btn ghost" id="lsBack" style="margin:0 0 6px;padding:6px 12px">${IC.chev.replace("<svg", '<svg style="transform:rotate(180deg)"')} Listas</button>
      <h1>${groups[U.listTab].n}</h1>
      <div class="seg" id="ltype" style="margin:10px 0 4px">${[["movie", "Filmes"], ["tv", "Séries"]].map(([k, n]) => `<button data-t="${k}" class="${k === U.listType ? "on" : ""}">${n}</button>`).join("")}</div>
      <div class="tabs" id="lt" style="margin-top:12px">${Object.entries(groups).filter(([k]) => k !== "watching" || U.listType === "tv").map(([k, v]) => `<button class="chip ${k === U.listTab ? "solid" : ""}" data-l="${k}">${v.ic.replace("<svg", '<svg width="16" height="16"')} ${v.n} (${v.c})</button>`).join("")}</div>
      <div class="list" id="ll">${U.listTab === "hist" ? histHTML(hist) : items.length ? items.map(it => U.listTab === "watching" ? nextRow(it) : U.listTab === "want" ? `<div class="row-wrap">${rowHTML(it)}${isUnreleased(it) ? `<span class="quick-ph"></span>` : `<button class="quick" data-seen="${it.k}" aria-label="Já assisti">${IC.check}<span>Assisti</span></button>`}</div>` : rowHTML(it)).join("") : `<p class="muted" style="margin-top:24px">Nada aqui ainda. ${U.listTab === "want" ? "Arraste cartões para a direita no Início." : U.listTab === "watching" ? "Abra uma série e marque os episódios que já viu." : "Marque o que já assistiu no Início ou na Busca."}</p>`}</div>${U.listTab === "want" ? `<button class="btn ghost" id="impList" style="width:100%;margin:14px 0 4px">Importar lista de títulos</button>` : ""}`;
    $("#lsBack").onclick = () => { U.listOpen = false; renderLists(); };
    $("#ltype").onclick = e => { const b = e.target.closest("[data-t]"); if (b) { U.listType = b.dataset.t; renderLists(); } };
    $("#lt").onclick = e => { const b = e.target.closest("[data-l]"); if (b) { U.listTab = b.dataset.l; renderLists(); } };
    const il = $("#impList"); if (il) il.onclick = () => openImport(renderLists);
    bindRows($("#ll"), items, renderLists);
    if (U.listTab === "hist") histBind(hist);
    $("#ll").addEventListener("click", async e => {
      const nx = e.target.closest("[data-nx]"); if (nx) return markNext(nx.dataset.nx, renderLists);
      const q = e.target.closest("[data-seen]"); if (!q) return;
      const it = items.find(i => i.k === q.dataset.seen); if (!it) return;
      const r = await askWatched(it.title, it); if (!r) return;
      const prev = store.setStatus(it, r.status, r.reason);
      logNow(it, r);
      toast(`Marcado: ${STATUS_TXT[r.status]}`, "Desfazer", () => { store.restore(it.k, prev); renderLists(); });
      renderLists();
      if (r.partial) openLater(it, renderLists);
    });
  }

  /* =========================================================
     PERFIL
     ========================================================= */
  /* ---------- componentes: linha horizontal (estilo Trakt) ---------- */
  function hCard(it, o = {}) {
    const rec = S.items[it.k] || it;
    const meta = o.meta !== undefined ? o.meta : [it.year, it.type === "movie" && rec.rt ? fmtHM(rec.rt) : ""].filter(Boolean).join(" · ");
    return `<button class="hcard" data-k="${it.k}"><span class="hc-img"><img src="${tmdb.img(it.poster, "w342")}" alt="" loading="lazy">${o.tag ? `<span class="hc-tag">${o.tag}</span>` : ""}${o.nx ? `<span class="hc-check" data-nx="${it.k}" role="button" aria-label="Marcar como visto">${IC.check}</span>` : ""}</span><span class="hc-t">${esc(it.title)}</span><span class="hc-m">${meta}</span></button>`;
  }
  function hSection(id, title, cards, more) {
    if (!cards.length) return "";
    return `<section class="hsec" id="${id}"><div class="hhead">${more ? `<button class="hh-more" data-more="${id}">${title}${IC.chev}</button>` : `<h2>${title}</h2>`}</div><div class="hscroll">${cards.join("")}</div></section>`;
  }
  function bindH(root, items, refresh) {
    $$(".hscroll", root).forEach(sc => { sc.onclick = e => { const b = e.target.closest(".hcard"); if (!b) return; const it = items.find(i => i.k === b.dataset.k); if (it) openDetail(it, { refresh }); }; });
  }
  const WD_ABR = ["dom.", "seg.", "ter.", "qua.", "qui.", "sex.", "sáb."];

  function profileStatsHTML() {
    const now = new Date(), y = now.getFullYear();
    const per = U.pstat || "month";
    const from = per === "month" ? `${y}-${pad2(now.getMonth() + 1)}-01` : per === "year" ? `${y}-01-01` : "0000-00-00";
    const st = UD.retro.stats(from, "9999-12-31");
    const lab = per === "month" ? cap(now.toLocaleDateString("pt-BR", { month: "long" })) : per === "year" ? String(y) : "Desde o começo";
    return `<div class="pstat"><div class="pst-h"><b>${lab}</b><span>${[["month", "Mês"], ["year", "Ano"], ["all", "Total"]].map(([k, n]) => `<button data-per="${k}" class="${k === per ? "on" : ""}">${n}</button>`).join("")}</span></div>
      <div class="pst-g"><div><b>${st.eps}</b><span>Episódios</span></div><div><b>${st.shows}</b><span>Séries</span></div><div><b>${st.movies}</b><span>Filmes</span></div><div><b>${st.minutes ? (st.est ? "≈" : "") + fmtHM(st.minutes) : "0min"}</b><span>Tempo</span></div></div></div>`;
  }
  function screenTimeHTML() {
    const T = UD.retro.screenTime(), mx = Math.max(...T.days.map(d => d.min), 1);
    const hs = [["manha", "Manhã"], ["tarde", "Tarde"], ["noite", "Noite"], ["madrugada", "Madrugada"]], hm = Math.max(...hs.map(([k]) => T.hours[k]), 1);
    return `<section class="hsec"><div class="hhead"><h2>Tempo de tela</h2></div><div class="hscroll tt">
      <div class="ttc"><div class="ttc-h">Últimos 7 dias</div><div class="ttbars">${T.days.map(d => `<div class="ttb ${d.today ? "today" : ""}" title="${fmtHM(d.min)}"><i style="height:${d.min ? Math.max(8, Math.round(d.min / mx * 100)) : 4}%"></i><span>${d.today ? "Hoje" : WD_ABR[d.wd]}</span></div>`).join("")}</div></div>
      <div class="ttc"><div class="ttc-h">Horários de pico</div>${hs.map(([k, n]) => `<div class="tth"><span>${n}</span><div class="track"><div class="fill" style="width:${Math.round(T.hours[k] / hm * 100)}%"></div></div></div>`).join("")}</div></div></section>`;
  }

  function renderProfile() {
    const gb = engine.genreBars();
    const liked = Object.values(S.items).filter(i => i.status === "liked").sort((a, b) => b.at - a.at).slice(0, 20);
    const hist = S.log.filter(e => S.items[e.k]).sort((a, b) => b.d.localeCompare(a.d) || b.ts - a.ts);
    const seenK = new Set(), histItems = [];
    for (const e of hist) { if (seenK.has(e.k)) continue; seenK.add(e.k); histItems.push(Object.assign({}, S.items[e.k], { _e: e })); if (histItems.length >= 20) break; }
    const hcards = histItems.map(it => { const e = it._e; return hCard(it, { tag: dayLabel(e.d), meta: e.kind === "ep" ? `T${e.s} · E${e.e}` : e.kind === "season" ? `Temporada ${e.s}` : it.type === "tv" ? "Série completa" : "Filme" }); });
    screen.innerHTML = `
      <div class="topbar">${WM}<span class="spacer"></span><button class="gear" id="gear" aria-label="Configurações">${IC.gear}</button></div>
      <h1 style="margin-bottom:14px">Meu perfil</h1>
      ${profileStatsHTML()}
      ${hSection("pFav", "Favoritos", liked.map(it => hCard(it)), true)}
      ${screenTimeHTML()}
      ${hSection("pHist", "Histórico", hcards, true)}
      <div class="list" style="margin-top:6px">${retroCardHTML()}</div>
      <div class="section-h"><h2>Seus gêneros favoritos</h2></div>
      ${gb.pos.length ? `<div class="bars">${gb.pos.map(b => `<div class="bar"><span>${UD.GENRE_BY_KEY[b.k].e} ${UD.GENRE_BY_KEY[b.k].n}</span><div class="track"><div class="fill" style="width:${b.pct}%"></div></div><span class="pct">${b.pct}%</span></div>`).join("")}</div>
        <p class="note" style="text-align:left">100% é o gênero que você mais curte. Os outros são comparados a ele.</p>` : `<p class="muted">Avalie alguns títulos para ver seu gosto aqui.</p>`}
      ${gb.neg.length ? `<div class="section-h"><h3>Você costuma evitar</h3></div><div class="chips wrap">${gb.neg.map(k => `<span class="chip">${UD.GENRE_BY_KEY[k].e} ${UD.GENRE_BY_KEY[k].n}</span>`).join("")}</div>` : ""}
      ${droppedHTML()}`;
    $("#gear").onclick = openSettings;
    $("#rtCard").onclick = () => openRetro();
    $$(".pstat [data-per]").forEach(b => b.onclick = () => { U.pstat = b.dataset.per; renderProfile(); });
    bindH(screen, liked.concat(histItems), renderProfile);
    $$(".hh-more", screen).forEach(b => b.onclick = () => { U.listTab = b.dataset.more === "pFav" ? "watched" : "hist"; U.listOpen = true; go("lists"); });
  }

  function openSettings() {
    const ov = openOverlay(`<div class="sheet tall" id="setS"></div>`);
    const sh = $("#setS", ov);
    const draw = () => {
      const last = S.lastBackup ? new Date(S.lastBackup).toLocaleDateString("pt-BR") : "nunca";
      sh.innerHTML = `<div class="grab"></div>
        <h2>Configurações</h2>
        <div class="section-h"><h3>Backup</h3></div>
        <p class="muted small" style="margin:0">Seu perfil fica só neste celular. Se limpar os dados do navegador, ele some. Guarde um backup de vez em quando.</p>
        <div class="backup-row">
          <button class="btn" id="exp">${IC.down} Exportar</button>
          <button class="btn" id="imp">${IC.upload} Importar</button>
        </div>
        <p class="note" id="lastBk">Último backup: ${last}</p>
        <input type="file" id="impF" accept="application/json,.json" class="hidden">
        <div class="section-h"><h3>Ajustes</h3></div>
        <div class="list">
          <button class="row-item" id="cVar" style="padding:14px 0"><span style="color:var(--amber)">${IC.sun}</span><div class="body"><h3>Variar a sugestão do dia</h3><div class="meta">${S.dailyVary ? "Ligado: seg a qui curto e no seu estilo, sex a dom mais ousado" : "Desligado: sempre a melhor para o seu gosto"}</div></div><span class="chev">${IC.chev}</span></button>
          <button class="row-item" id="cKey" style="padding:14px 0"><span style="color:var(--amber)">${IC.key}</span><div class="body"><h3>Trocar chave do TMDB</h3></div><span class="chev">${IC.chev}</span></button>
          <button class="row-item" id="cOb" style="padding:14px 0"><span style="color:var(--amber)">${IC.refresh}</span><div class="body"><h3>Avaliar mais títulos populares</h3><div class="meta">Volta para a tela da primeira vez</div></div><span class="chev">${IC.chev}</span></button>
          <button class="row-item" id="cDel" style="padding:14px 0"><span style="color:var(--red)">${IC.trash}</span><div class="body"><h3 style="color:var(--red)">Apagar todas as avaliações</h3></div><span class="chev">${IC.chev}</span></button>
        </div>
        <div class="tmdb-credit"><span>Dados e imagens do TMDB. Este app usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.</span></div>
        <p class="note">Uni Duni TV · versão ${UD.VERSION}</p>`;
      $("#exp").onclick = exportBackup;
      $("#imp").onclick = () => $("#impF").click();
      $("#impF").onchange = e => { importBackup(e); };
      $("#cVar").onclick = () => { S.dailyVary = !S.dailyVary; store.save(true); toast(S.dailyVary ? "Sugestão varia por dia da semana" : "Sugestão sem variação por dia"); draw(); };
      $("#cKey").onclick = () => { closeOverlay(); setTimeout(renderWelcome, 80); };
      $("#cOb").onclick = () => { closeOverlay(); setTimeout(() => { U.ob.items = []; renderOnboarding(); }, 80); };
      $("#cDel").onclick = async () => {
        if (await confirmBox("Apagar tudo?", "Todas as avaliações, listas e atalhos serão apagados deste celular. Faça um backup antes, se quiser guardar.", "Apagar", true)) {
          closeOverlay(); store.reset(); U.deck = []; U.mode = null; U.ob.items = []; setTimeout(renderOnboarding, 80);
        }
      };
    };
    draw();
  }

  function droppedHTML() {
    const d = Object.values(S.items).filter(i => i.status === "dropped");
    if (!d.length) return "";
    const by = {};
    d.forEach(i => { const k = REASON_TXT[i.reason] ? i.reason : "_"; by[k] = (by[k] || 0) + 1; });
    const rows = Object.entries(by).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<span class="chip">${k === "_" ? "Sem motivo" : REASON_TXT[k]} <small>${n}</small></span>`).join("");
    return `<div class="section-h"><h2>Por que você desiste</h2></div>
      <p class="muted small" style="margin:0 0 10px">${d.length} título${d.length > 1 ? "s" : ""} que você começou e largou.</p>
      <div class="chips wrap">${rows}</div>`;
  }

  function exportBackup() {
    const data = store.exportData();
    const blob = new Blob([JSON.stringify(data, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `uni-duni-tv-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    S.lastBackup = Date.now(); S.sinceBackup = 0; store.save(true);
    toast("Backup salvo na pasta Downloads.");
    const lb = $("#lastBk"); if (lb) lb.textContent = "Último backup: " + new Date(S.lastBackup).toLocaleDateString("pt-BR");
  }

  function importBackup(e) {
    const file = e.target.files && e.target.files[0]; e.target.value = "";
    if (!file) return;
    const r = new FileReader();
    r.onload = async () => {
      try {
        const obj = JSON.parse(r.result);
        const n = Object.keys(obj.items || {}).length;
        if (!(await confirmBox("Importar backup?", `O arquivo tem ${n} avaliações. Ele vai substituir tudo o que está no app agora.`, "Importar"))) return;
        store.importData(obj); U.deck = []; U.mode = null;
        toast(`Backup importado: ${n} avaliações.`);
        renderProfile();
      } catch (err) { toast(err.message.includes("JSON") ? "Arquivo inválido." : err.message); }
    };
    r.readAsText(file);
  }

  /* ---------- retrospectiva ---------- */
  const fmtHM = m => { m = Math.round(m); const h = Math.floor(m / 60), r = m % 60; return h ? `${h}h${r ? ` ${String(r).padStart(2, "0")}min` : ""}` : `${r}min`; };
  const pl = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  const R_PER = { madrugada: ["Coruja da madrugada", "🦉", "de madrugada"], manha: ["Time da manhã", "🌅", "de manhã"], tarde: ["Time da tarde", "☀️", "à tarde"], noite: ["Noturna", "🌙", "à noite"] };

  function retroCardHTML() {
    const ys = UD.retro.years(), y = ys[ys.length - 1], now = new Date();
    let title = "Retrospectiva", sub;
    if (!y) {
      const from = new Date(UD.RETRO_FROM + "T12:00:00").toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
      sub = dayKey() < UD.RETRO_FROM ? `Começa a contar em ${from}. Tudo o que você assistir a partir daí entra.` : "Ainda sem nada neste ano. Marque o que assistir e ele aparece aqui.";
    } else {
      title = `Retrospectiva ${y}`;
      sub = (y === now.getFullYear() && now.getMonth() < 11) ? "Parcial até hoje. A versão final fica pronta em dezembro." : "Pronta! Toque para ver o seu ano.";
    }
    return `<button class="row-item" id="rtCard" style="padding:14px 0"><span style="color:var(--amber)">${IC.clap || IC.flame}</span><div class="body"><h3>${title}</h3><div class="meta">${sub}</div></div><span class="chev">${IC.chev}</span></button>`;
  }
  function retroHighlight() {
    const now = new Date(), m = now.getMonth();
    if (!((m === 11 && now.getDate() >= 15) || m === 0)) return "";
    const y = m === 0 ? now.getFullYear() - 1 : now.getFullYear();
    if (!UD.retro.years().includes(y)) return "";
    return `<button class="retro-hi" data-y="${y}"><b>Sua retrospectiva ${y} está pronta</b><span>Toque para ver o seu ano em filmes e séries</span></button>`;
  }

  async function openRetro(year) {
    const ys = UD.retro.years();
    year = year || ys[ys.length - 1];
    if (!year) { toast(dayKey() < UD.RETRO_FROM ? "Ela começa a contar em 1º de janeiro de 2027." : "Ainda sem nada neste ano."); return; }
    const ov = openOverlay(`<div class="rt" data-bg="0"><div class="rt-load"><div class="spinner"></div><p>Preparando sua retrospectiva...</p></div></div>`);
    ov.classList.add("retro");
    // completa a duração dos títulos que ainda não a têm
    const miss = UD.retro.missingRuntime(year);
    for (let i = 0; i < miss.length; i += 8) {
      await Promise.all(miss.slice(i, i + 8).map(async it => {
        try {
          const d = await tmdb.details(it.type, it.id);
          if (d && d.runtime) { S.items[it.k].rt = d.runtime; S.log.forEach(e => { if (e.k === it.k && !e.rt) e.rt = d.runtime; }); }
        } catch (e) { /* usa o tempo médio */ }
      }));
    }
    if (miss.length) store.save(true);
    if (!document.body.contains(ov)) return;
    const R = UD.retro.compute(year);
    if (!R) { closeOverlay(); return; }
    const slides = retroSlides(R);
    let i = 0;
    const root = $(".rt", ov);
    const draw = () => {
      const s = slides[i];
      root.dataset.bg = s.bg;
      root.innerHTML = `<div class="rt-bars">${slides.map((_, x) => `<i class="${x < i ? "done" : x === i ? "now" : ""}"></i>`).join("")}</div>
        <button class="rt-x" aria-label="Fechar">${IC.x}</button>
        <div class="rt-slide">${s.html}</div>
        <div class="rt-tap l"></div><div class="rt-tap r"></div>
        <button class="rt-share">${IC.upload}<span>Compartilhar</span></button>`;
      $(".rt-share", root).onclick = e => { e.stopPropagation(); shareStory(R, s.id, s.bg); };
      $(".rt-x", root).onclick = e => { e.stopPropagation(); closeOverlay(); };
      $(".rt-tap.l", root).onclick = () => { if (i > 0) { i--; draw(); } };
      $(".rt-tap.r", root).onclick = () => { if (i < slides.length - 1) { i++; draw(); } };
      const again = $("#rtAgain", root); if (again) again.onclick = e => { e.stopPropagation(); i = 0; draw(); };
      const done = $("#rtDone", root); if (done) done.onclick = e => { e.stopPropagation(); closeOverlay(); };
      requestAnimationFrame(() => requestAnimationFrame(() => {
        $$(".rt .fill, .rt .mcol i", root).forEach(el => el.classList.add("go"));
        $$(".cnt", root).forEach(el => {
          const to = +el.dataset.to, t0 = performance.now();
          const step = t => { const p = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
          requestAnimationFrame(step);
        });
      }));
    };
    draw();
  }

  function retroSlides(R) {
    const out = [];
    const mes = R.bestMonth, hrs = R.minutes / 60, dias = R.minutes / 1440;
    out.push({ id: "cover", bg: 0, html: `<div class="rt-k">Uni Duni TV apresenta</div><h1 class="rt-big">Sua<br>retrospectiva</h1><div class="rt-year">${R.year}</div><p class="rt-s">Um ano de filmes e séries. Toque para avançar.</p>` });
    out.push({ id: "time", bg: 1, html: `<div class="rt-k">Você passou</div><div class="rt-num"><span class="cnt" data-to="${Math.round(hrs)}">0</span><small>horas</small></div><p class="rt-s">${dias >= 1 ? `Isso dá ${dias.toFixed(1).replace(".", ",")} dias inteiros, sem dormir.` : "assistindo filmes e séries."} Você teve algo na tela em ${pl(R.daysActive, "dia", "dias")} do ano.</p>` });
    const moviesMore = R.movieMin >= R.tvMin;
    out.push({ id: "split", bg: 2, html: `<div class="rt-k">No total</div>
      <div class="rt-split"><div><b class="cnt" data-to="${R.movies}">0</b><span>${R.movies === 1 ? "filme" : "filmes"}</span></div><div><b class="cnt" data-to="${R.shows}">0</b><span>${R.shows === 1 ? "série" : "séries"}</span></div></div>
      <p class="rt-s">${R.episodes ? `${pl(R.episodes, "episódio", "episódios")} no caminho. ` : ""}Você é ${moviesMore ? "mais time filme" : "mais time série"} 🍿</p>` });
    if (R.genres.length) {
      const g = UD.GENRE_BY_KEY[R.genres[0].k];
      out.push({ id: "genre", bg: 3, html: `<div class="rt-k">Seu gênero do ano</div><div class="rt-emoji">${g.e}</div><h2 class="rt-h">${g.n}</h2>
        <div class="bars rt-bars2">${R.genres.map(b => `<div class="bar"><span>${UD.GENRE_BY_KEY[b.k].e} ${UD.GENRE_BY_KEY[b.k].n}</span><div class="track"><div class="fill" style="--w:${b.pct}%"></div></div><span class="pct">${b.pct}%</span></div>`).join("")}</div>
        <p class="rt-s">Parte do seu tempo por gênero.</p>` });
    }
    const maxM = Math.max(...R.byMonth) || 1;
    out.push({ id: "month", bg: 4, html: `<div class="rt-k">Seu mês campeão</div><h2 class="rt-h">${UD.retro.MESES[mes]}</h2>
      <div class="mchart">${R.byMonth.map((v, x) => `<div class="mcol ${x === mes ? "top" : ""}"><i style="--h:${Math.max(4, Math.round((v / maxM) * 100))}%"></i><span>${UD.retro.MESES[x][0]}</span></div>`).join("")}</div>
      <p class="rt-s">${fmtHM(R.byMonth[mes])} assistindo nesse mês.</p>` });
    const bd = R.bestDay, bdate = new Date(bd.d + "T12:00:00").toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
    out.push({ id: "marathon", bg: 5, html: `<div class="rt-k">Sua maior maratona</div><h2 class="rt-h">${fmtHM(bd.minutes)}</h2><div class="rt-date">${cap(bdate)}</div>
      <div class="rt-list">${bd.items.slice(0, 4).map(x => `<div><img src="${tmdb.img(x.it.poster, "w154")}" alt=""><span><b>${esc(x.it.title)}</b>${x.eps ? `<small>${pl(x.eps, "episódio", "episódios")}</small>` : `<small>Filme</small>`}</span></div>`).join("")}</div>` });
    const wd = UD.retro.DIAS[R.bestWeekday];
    const per = R.hour ? R_PER[R.hour] : null;
    out.push({ id: "weekday", bg: 6, html: `<div class="rt-k">Seu dia favorito</div><h2 class="rt-h">${cap(wd)}</h2>
      ${per ? `<div class="rt-emoji">${per[1]}</div><h3 class="rt-h2">${per[0]}</h3><p class="rt-s">Você marcou mais coisas ${per[2]}.</p>` : `<p class="rt-s">É quando você mais assiste.</p>`}` });
    if (R.streak >= 2) out.push({ id: "streak", bg: 7, html: `<div class="rt-k">Sua maior sequência</div><div class="rt-emoji">🔥</div><div class="rt-num"><span class="cnt" data-to="${R.streak}">0</span><small>dias seguidos</small></div><p class="rt-s">Sem falhar um dia.</p>` });
    if (R.topTitles.length) out.push({ id: "top", bg: 8, html: `<div class="rt-k">Os que mais te prenderam</div>
      <div class="rt-list big">${R.topTitles.map((x, n) => `<div><em>${n + 1}</em><img src="${tmdb.img(x.it.poster, "w154")}" alt=""><span><b>${esc(x.it.title)}</b><small>${fmtHM(x.minutes)}${x.eps ? ` · ${pl(x.eps, "episódio", "episódios")}` : ""}</small></span></div>`).join("")}</div>` });
    if (R.liked.length) out.push({ id: "liked", bg: 9, html: `<div class="rt-k">Os que você amou</div>
      <div class="rt-grid">${R.liked.map(x => `<img src="${tmdb.img(x.poster, "w185")}" alt="${esc(x.title)}">`).join("")}</div>
      <p class="rt-s">${R.disliked ? `E ${pl(R.disliked, "que não te agradou", "que não te agradaram")}. ` : ""}${R.dropped ? `${pl(R.dropped, "largado no meio", "largados no meio")}.` : ""}</p>` });
    out.push({ id: "end", bg: 0, html: `<div class="rt-emoji">🎬</div><h2 class="rt-h">Até ${R.year + 1}!</h2><p class="rt-s">Que venham mais filmes, séries e maratonas.</p>
      <button class="btn primary" id="rtAgain" style="margin-top:22px">Ver de novo</button><button class="btn ghost" id="rtDone" style="margin-top:10px">Fechar</button>` });
    return out;
  }

  /* ---------- imagem para compartilhar (1080x1920, formato Story) ---------- */
  const ST_BG = [["#3b1d06", "#0a0a0c"], ["#7a2a00", "#1a0a02"], ["#0b3a52", "#05080c"], ["#4a1257", "#0b050d"], ["#124a2a", "#050c08"], ["#6b0f2a", "#0d0509"], ["#1c2a6b", "#05060d"], ["#7a3a00", "#120700"], ["#3d2a66", "#08060d"], ["#6b4a00", "#0d0900"]];
  const loadImg = url => new Promise(res => {
    if (!url) return res(null);
    const im = new Image(); im.crossOrigin = "anonymous";
    const t = setTimeout(() => res(null), 7000);
    im.onload = () => { clearTimeout(t); res(im); }; im.onerror = () => { clearTimeout(t); res(null); };
    im.src = url;
  });
  async function storyBlob(R, id, bgIdx) {
    const W = 1080, H = 1920, AM = "#ffbf47", FONT = "Outfit, system-ui, sans-serif";
    try { await Promise.all([document.fonts.load("700 80px Outfit"), document.fonts.load("400 40px Outfit")]); } catch (e) { /* usa a fonte do sistema */ }
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const c = cv.getContext("2d");
    const g = c.createLinearGradient(0, 0, W * .55, H); g.addColorStop(0, ST_BG[bgIdx][0]); g.addColorStop(1, ST_BG[bgIdx][1]);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.textAlign = "center"; c.textBaseline = "alphabetic";
    const T = (s, x, y, size, w = 400, col = "#fff") => { c.font = `${w} ${size}px ${FONT}`; c.fillStyle = col; c.fillText(s, x, y); };
    const K = (s, y) => { c.letterSpacing = "7px"; T(s.toUpperCase(), W / 2, y, 40, 500, "rgba(255,255,255,.72)"); c.letterSpacing = "0px"; };
    const wrap = (s, x, y, size, lh, maxW, col = "rgba(255,255,255,.88)") => {
      c.font = `400 ${size}px ${FONT}`; c.fillStyle = col;
      let line = "", yy = y;
      s.split(" ").forEach(w => { const t = line ? line + " " + w : w; if (c.measureText(t).width > maxW && line) { c.fillText(line, x, yy); line = w; yy += lh; } else line = t; });
      if (line) c.fillText(line, x, yy); return yy;
    };
    const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
    const poster = async (it, x, y, w, h) => {
      const im = await loadImg(it.poster ? tmdb.img(it.poster, "w342") : null);
      c.save(); rr(x, y, w, h, 18); c.clip();
      if (im) { const s = Math.max(w / im.width, h / im.height); c.drawImage(im, x + (w - im.width * s) / 2, y + (h - im.height * s) / 2, im.width * s, im.height * s); }
      else { c.fillStyle = "rgba(255,255,255,.14)"; c.fillRect(x, y, w, h); }
      c.restore();
    };
    const trunc = (s, maxW, size, w) => { c.font = `${w} ${size}px ${FONT}`; if (c.measureText(s).width <= maxW) return s; while (s.length > 1 && c.measureText(s + "…").width > maxW) s = s.slice(0, -1); return s + "…"; };
    const rows = async (list, y0, step, ph, big) => {
      for (let n = 0; n < list.length; n++) {
        const x = list[n], y = y0 + n * step;
        c.fillStyle = "rgba(255,255,255,.09)"; rr(70, y, 940, step - 24, 30); c.fill();
        let tx = 120;
        if (big) { c.textAlign = "left"; T(String(n + 1), 105, y + (step - 24) / 2 + 28, 84, 800, AM); tx = 220; }
        await poster(x.it, big ? 215 : 100, y + 12, ph * 2 / 3, ph);
        const px = (big ? 215 : 100) + ph * 2 / 3 + 34;
        c.textAlign = "left";
        T(trunc(x.it.title, 1010 - px - 30, 52, 700), px, y + (step - 24) / 2 - 2, 52, 700);
        const sub = big ? `${fmtHM(x.minutes)}${x.eps ? " · " + pl(x.eps, "episódio", "episódios") : ""}` : (x.eps ? pl(x.eps, "episódio", "episódios") : "Filme");
        T(sub, px, y + (step - 24) / 2 + 56, 40, 400, "rgba(255,255,255,.72)");
        c.textAlign = "center";
      }
    };
    const fit = (str, size, w, maxW) => { while (size > 60) { c.font = `${w} ${size}px ${FONT}`; if (c.measureText(str).width <= maxW) break; size -= 6; } return size; };
    const hrs = R.minutes / 60, dias = R.minutes / 1440;
    if (id === "cover") {
      K("Uni Duni TV apresenta", 640); T("Sua", W / 2, 840, 160, 700); T("retrospectiva", W / 2, 1000, fit("retrospectiva", 160, 700, 940), 700);
      const yg = c.createLinearGradient(0, 1100, 0, 1380); yg.addColorStop(0, AM); yg.addColorStop(1, "#e07b0c");
      T(String(R.year), W / 2, 1360, 300, 800, yg); T("Um ano de filmes e séries", W / 2, 1500, 52, 400, "rgba(255,255,255,.85)");
    } else if (id === "time") {
      K("Você passou", 620); T(String(Math.round(hrs)), W / 2, 1060, 440, 800, AM); T("horas", W / 2, 1190, 100, 500);
      wrap(`${dias >= 1 ? `Isso dá ${dias.toFixed(1).replace(".", ",")} dias inteiros, sem dormir. ` : ""}Você teve algo na tela em ${pl(R.daysActive, "dia", "dias")} do ano.`, W / 2, 1340, 54, 74, 800);
    } else if (id === "split") {
      K("No total", 640);
      T(String(R.movies), 300, 1000, 320, 800, AM); T(R.movies === 1 ? "filme" : "filmes", 300, 1110, 78);
      T(String(R.shows), 780, 1000, 320, 800, AM); T(R.shows === 1 ? "série" : "séries", 780, 1110, 78);
      wrap(`${R.episodes ? pl(R.episodes, "episódio", "episódios") + " no caminho. " : ""}Você é ${R.movieMin >= R.tvMin ? "mais time filme" : "mais time série"} 🍿`, W / 2, 1290, 56, 76, 800);
    } else if (id === "genre") {
      const gn = UD.GENRE_BY_KEY[R.genres[0].k];
      K("Seu gênero do ano", 470); T(gn.e, W / 2, 700, 230); T(gn.n, W / 2, 860, fit(gn.n, 130, 700, 940), 700);
      R.genres.forEach((b, n) => {
        const y = 980 + n * 150, g2 = UD.GENRE_BY_KEY[b.k];
        c.textAlign = "left"; T(`${g2.e} ${g2.n}`, 90, y, 50, 500); c.textAlign = "right"; T(b.pct + "%", 990, y, 50, 700, AM);
        c.fillStyle = "rgba(255,255,255,.16)"; rr(90, y + 24, 900, 26, 13); c.fill();
        c.fillStyle = AM; rr(90, y + 24, Math.max(26, 900 * b.pct / 100), 26, 13); c.fill(); c.textAlign = "center";
      });
      T("Parte do seu tempo por gênero", W / 2, 1780, 42, 400, "rgba(255,255,255,.7)");
    } else if (id === "month") {
      K("Seu mês campeão", 520); T(UD.retro.MESES[R.bestMonth], W / 2, 700, 190, 700);
      const mx = Math.max(...R.byMonth) || 1, bw = 62, gap = 14, x0 = (W - (12 * bw + 11 * gap)) / 2;
      R.byMonth.forEach((v, n) => {
        const h = Math.max(10, Math.round(v / mx * 560)), x = x0 + n * (bw + gap), top = n === R.bestMonth;
        c.fillStyle = top ? AM : "rgba(255,255,255,.35)"; rr(x, 1420 - h, bw, h, 12); c.fill();
        T(UD.retro.MESES[n][0], x + bw / 2, 1480, 38, top ? 800 : 400, top ? AM : "rgba(255,255,255,.7)");
      });
      T(`${fmtHM(R.byMonth[R.bestMonth])} assistindo nesse mês`, W / 2, 1620, 54, 400, "rgba(255,255,255,.88)");
    } else if (id === "marathon") {
      const bd = R.bestDay;
      K("Sua maior maratona", 360); T(fmtHM(bd.minutes), W / 2, 560, 200, 800); T(cap(new Date(bd.d + "T12:00:00").toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })), W / 2, 660, 56, 400, "rgba(255,255,255,.85)");
      await rows(bd.items.slice(0, 4), 760, 250, 200, false);
    } else if (id === "weekday") {
      const per = R.hour ? R_PER[R.hour] : null;
      K("Seu dia favorito", 560); T(cap(UD.retro.DIAS[R.bestWeekday]), W / 2, 760, 150, 700);
      if (per) { T(per[1], W / 2, 1040, 230); T(per[0], W / 2, 1180, 84, 700); T(`Você marcou mais coisas ${per[2]}`, W / 2, 1290, 54, 400, "rgba(255,255,255,.85)"); }
      else T("É quando você mais assiste", W / 2, 900, 56, 400, "rgba(255,255,255,.85)");
    } else if (id === "streak") {
      K("Sua maior sequência", 520); T("🔥", W / 2, 780, 260); T(String(R.streak), W / 2, 1150, 400, 800, AM); T("dias seguidos", W / 2, 1270, 90, 500); T("Sem falhar um dia", W / 2, 1390, 54, 400, "rgba(255,255,255,.85)");
    } else if (id === "top") {
      K("Os que mais te prenderam", 330); await rows(R.topTitles, 420, 262, 220, true);
    } else if (id === "liked") {
      K("Os que você amou", 330);
      const pw = 260, ph = 390, gp = 28, x0 = (W - (3 * pw + 2 * gp)) / 2;
      for (let n = 0; n < R.liked.length; n++) await poster(R.liked[n], x0 + (n % 3) * (pw + gp), 420 + Math.floor(n / 3) * (ph + gp), pw, ph);
      const extra = `${R.disliked ? `E ${pl(R.disliked, "que não te agradou", "que não te agradaram")}. ` : ""}${R.dropped ? pl(R.dropped, "largado no meio", "largados no meio") + "." : ""}`;
      if (extra.trim()) T(extra.trim(), W / 2, 1760, 46, 400, "rgba(255,255,255,.8)");
    } else {
      T("🎬", W / 2, 900, 260); T(`Até ${R.year + 1}!`, W / 2, 1100, 170, 700); wrap("Que venham mais filmes, séries e maratonas.", W / 2, 1230, 56, 76, 800);
    }
    c.textAlign = "center"; c.letterSpacing = "4px"; T("UNI DUNI TV · RETROSPECTIVA " + R.year, W / 2, 1830, 32, 500, "rgba(255,255,255,.5)"); c.letterSpacing = "0px";
    return await new Promise(res => cv.toBlob(res, "image/png"));
  }
  async function shareStory(R, id, bgIdx) {
    toast("Gerando a imagem...");
    let blob;
    try { blob = await storyBlob(R, id, bgIdx); } catch (e) { toast("Não consegui gerar a imagem."); return; }
    if (!blob) { toast("Não consegui gerar a imagem."); return; }
    const file = new File([blob], `retrospectiva-${R.year}-${id}.png`, { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: `Minha retrospectiva ${R.year}` }); hideToast(); return; }
      catch (e) { if (e && e.name === "AbortError") { hideToast(); return; } }
    }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    toast("Imagem salva em Downloads.");
  }

  /* ---------- novidades da versão ---------- */
  const NEWS = [
    { v: "1.17.0", t: ["A aba Listas agora mostra Quero ver, Assistindo, Assistidos, Desisti, Não gostei e Histórico em linhas que rolam para o lado, com filtro Tudo, Séries ou Filmes. Toque no título da linha para ver a lista completa."] },
    { v: "1.16.0", t: ["A aba Lançamentos virou Em alta: linhas que rolam para o lado com Em alta esta semana, Já saiu, Mais aguardados, Novas temporadas e Populares, com filtro Tudo, Séries ou Filmes. Toque no título da linha para ver a lista completa com o streaming onde assistir.", "A Buscar ficou só com busca, temas e pessoas."] },
    { v: "1.15.0", t: ["O app agora abre na tela Início, no estilo do Trakt: Continuar assistindo (com episódios restantes), Calendário com filtro Estreia e Final, Sugestão de hoje, Começar a assistir e Histórico, tudo em linhas que rolam para o lado, com filtro Tudo, Séries ou Filmes no topo.", "O antigo Início (os cartões para arrastar) agora se chama Descobrir."] },
    { v: "1.14.0", t: ["Perfil reorganizado: estatísticas do mês, do ano e total, Favoritos, Tempo de tela (7 dias e horários de pico) e Histórico em linhas que rolam para o lado. Backup, chave do TMDB e demais ajustes foram para a engrenagem no canto de cima."] },
    { v: "1.13.0", t: ["Retrospectiva: botão Compartilhar em cada tela. Gera uma imagem em tamanho de Story, pronta para o Instagram, WhatsApp ou para salvar na galeria."] },
    { v: "1.12.0", t: ["Retrospectiva: um resumo bonito do seu ano em filmes e séries (tempo assistido, gêneros, mês campeão, maior maratona e mais). Ela começa a contar em 1º de janeiro de 2027 e fica em Perfil. Em dezembro, aparece também na tela Hoje."] },
    { v: "1.11.0", t: ["Lançamentos de séries agora mostram também estreias de novas temporadas (ex.: T3 estreia 05/12), das séries populares e das que você marcou."] },
    { v: "1.10.0", t: ["Importar lista: em Listas, aba Quero ver, cole vários títulos de uma vez e eles entram em Quero ver."] },
    { v: "1.9.0", t: ["Nova aba Lançamentos: o que saiu nos últimos 45 dias e o que estreia nos próximos 120, com o streaming do Brasil e filtro por serviço."] },
    { v: "1.8.0", t: ["Histórico: tudo o que você assistiu, com data. Ao marcar, o app pergunta se foi agora ou em outra data."] }
  ];
  const vnum = v => String(v || "0").split(".").reduce((a, x) => a * 1000 + (+x || 0), 0);
  function showNews() {
    if (!S.apiKey || !S.onboarded) { if (S.seenVer !== UD.VERSION) { S.seenVer = UD.VERSION; store.save(true); } return; }
    if (S.seenVer === UD.VERSION || $("#news")) return;
    const list = NEWS.filter(n => !S.seenVer || vnum(n.v) > vnum(S.seenVer)).slice(0, 4);
    if (!list.length) { S.seenVer = UD.VERSION; store.save(true); return; }
    const el = document.createElement("div");
    el.id = "news";
    el.innerHTML = `<button class="news-x" aria-label="Fechar">${IC.x || "✕"}</button>
      <h2>Novidades</h2>
      ${list.map(n => `<h3>Versão ${n.v}</h3><ul>${n.t.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}`;
    document.body.appendChild(el);
    $(".news-x", el).onclick = () => { S.seenVer = UD.VERSION; store.save(true); el.remove(); };
  }

  /* =========================================================
     INÍCIO DO APP
     ========================================================= */
  UD.VERSION = "1.17.0";
  function start() {
    const sv = $("#spVer"); if (sv) sv.textContent = "versão " + UD.VERSION;
    if (!S.apiKey) renderWelcome();
    else if (!S.onboarded) renderOnboarding();
    else go("today");
    setTimeout(() => {
      const sp = $("#splash"); if (sp) { sp.classList.add("out"); setTimeout(() => sp.remove(), 500); }
    }, 1600);
    setTimeout(showNews, 1900);
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  }
  UD.app = { go, openDetail, U };
  start();
})();
