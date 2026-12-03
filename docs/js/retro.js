/* Retrospectiva: calcula o ano a partir do histórico (S.log).
   Só conta o que foi assistido a partir de UD.RETRO_FROM. */
(function () {
  const UD = window.UD;
  UD.RETRO_FROM = "2027-01-01";
  const DEF = { movie: 105, tv: 45 };      // minutos, quando o TMDB não informa a duração
  const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  const DIAS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
  const S = () => UD.S;

  function info(e) {
    const it = S().items[e.k];
    if (!it) return null;
    const type = it.type;
    const rt = e.rt || it.rt || DEF[type];
    let eps = 0;
    if (type === "tv") {
      if (e.kind === "season") eps = e.n || 1;
      else if (e.kind === "title") {
        const p = S().prog[e.k] || {};
        eps = Object.values(p).reduce((a, l) => a + l.length, 0) || 8;
      } else eps = 1;
    }
    return { e, it, type, eps, minutes: type === "movie" ? rt : rt * eps, d: e.d, ts: e.ts };
  }

  function entriesOf(year) {
    return S().log
      .filter(e => e.d && e.d.slice(0, 4) === String(year) && e.d >= UD.RETRO_FROM)
      .map(info).filter(Boolean);
  }

  function years() {
    const ys = new Set();
    S().log.forEach(e => { if (e.d && e.d >= UD.RETRO_FROM) ys.add(+e.d.slice(0, 4)); });
    return [...ys].sort();
  }

  // entradas que ainda não têm a duração do título (para buscar no TMDB)
  function missingRuntime(year) {
    const out = new Map();
    S().log.forEach(e => {
      if (!e.d || e.d.slice(0, 4) !== String(year) || e.d < UD.RETRO_FROM) return;
      const it = S().items[e.k];
      if (it && !e.rt && !it.rt) out.set(e.k, it);
    });
    return [...out.values()];
  }

  function bestRun(days) {
    const list = [...new Set(days)].sort();
    let best = 0, run = 0, prev = null;
    list.forEach(d => {
      if (prev) {
        const a = new Date(prev + "T12:00:00"); a.setDate(a.getDate() + 1);
        const n = `${a.getFullYear()}-${String(a.getMonth() + 1).padStart(2, "0")}-${String(a.getDate()).padStart(2, "0")}`;
        run = n === d ? run + 1 : 1;
      } else run = 1;
      best = Math.max(best, run); prev = d;
    });
    return best;
  }

  function compute(year) {
    const list = entriesOf(year);
    if (!list.length) return null;
    const total = list.reduce((a, x) => a + x.minutes, 0);
    const movies = new Set(), shows = new Set();
    let episodes = 0, movieMin = 0, tvMin = 0;
    list.forEach(x => {
      if (x.type === "movie") { movies.add(x.e.k); movieMin += x.minutes; }
      else { shows.add(x.e.k); episodes += x.eps; tvMin += x.minutes; }
    });

    const byMonth = Array(12).fill(0), byWeekday = Array(7).fill(0), byDay = {}, byTitle = {}, byGenre = {};
    const hours = { madrugada: 0, manha: 0, tarde: 0, noite: 0 };
    list.forEach(x => {
      const dt = new Date(x.d + "T12:00:00");
      byMonth[dt.getMonth()] += x.minutes;
      byWeekday[dt.getDay()] += x.minutes;
      (byDay[x.d] = byDay[x.d] || { d: x.d, minutes: 0, items: {} });
      byDay[x.d].minutes += x.minutes;
      const di = byDay[x.d].items[x.e.k] = byDay[x.d].items[x.e.k] || { it: x.it, minutes: 0, eps: 0 };
      di.minutes += x.minutes; di.eps += x.eps;
      const bt = byTitle[x.e.k] = byTitle[x.e.k] || { it: x.it, minutes: 0, eps: 0 };
      bt.minutes += x.minutes; bt.eps += x.eps;
      const gs = (x.it.genres || []).filter(g => UD.GENRE_BY_KEY[g]);
      gs.forEach(g => { byGenre[g] = (byGenre[g] || 0) + x.minutes / gs.length; });
      // horário só vale quando foi marcado na hora (data retroativa fica às 12:00 exatas)
      const t = new Date(x.ts);
      const retro = t.getHours() === 12 && t.getMinutes() === 0 && t.getSeconds() === 0;
      if (!retro) {
        const h = t.getHours();
        hours[h < 6 ? "madrugada" : h < 12 ? "manha" : h < 18 ? "tarde" : "noite"]++;
      }
    });

    const best = (arr) => arr.reduce((bi, v, i) => (v > arr[bi] ? i : bi), 0);
    const bm = best(byMonth), bw = best(byWeekday);
    const days = Object.values(byDay);
    const bd = days.reduce((a, b) => (b.minutes > a.minutes ? b : a), days[0]);
    const gTotal = Object.values(byGenre).reduce((a, b) => a + b, 0) || 1;
    const genres = Object.entries(byGenre).sort((a, b) => b[1] - a[1]).slice(0, 5)
      .map(([k, v]) => ({ k, pct: Math.round((v / gTotal) * 100) }));
    const topTitles = Object.values(byTitle).sort((a, b) => b.minutes - a.minutes).slice(0, 5);
    const watchedKeys = new Set(list.map(x => x.e.k));
    const liked = [...watchedKeys].map(k => S().items[k]).filter(i => i && i.status === "liked")
      .sort((a, b) => (b.vote || 0) - (a.vote || 0)).slice(0, 9);
    const disliked = [...watchedKeys].filter(k => S().items[k] && S().items[k].status === "disliked").length;
    const dropped = [...watchedKeys].filter(k => S().items[k] && S().items[k].status === "dropped").length;
    const streakDays = (S().streak || []).filter(d => d.slice(0, 4) === String(year) && d >= UD.RETRO_FROM);
    const hTotal = hours.madrugada + hours.manha + hours.tarde + hours.noite;
    const hBest = hTotal >= 5 ? Object.keys(hours).reduce((a, b) => (hours[b] > hours[a] ? b : a)) : null;

    return {
      year, minutes: total, movies: movies.size, shows: shows.size, episodes, movieMin, tvMin,
      daysActive: days.length, byMonth, bestMonth: bm, byWeekday, bestWeekday: bw,
      bestDay: { d: bd.d, minutes: bd.minutes, items: Object.values(bd.items).sort((a, b) => b.minutes - a.minutes) },
      genres, topTitles, liked, disliked, dropped, streak: bestRun(streakDays), hour: hBest
    };
  }


  /* ---------- estatísticas do Perfil (qualquer período, sem o limite da retrospectiva) ---------- */
  const dk = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  function stats(from, to) {
    const list = S().log.filter(e => e.d && e.d >= from && e.d <= to).map(info).filter(Boolean);
    const movies = new Set(), shows = new Set();
    let eps = 0, minutes = 0, est = false;
    list.forEach(x => {
      if (x.type === "movie") movies.add(x.e.k); else { shows.add(x.e.k); eps += x.eps; }
      minutes += x.minutes; if (!x.e.rt && !x.it.rt) est = true;
    });
    return { eps, shows: shows.size, movies: movies.size, minutes, est };
  }
  function screenTime() {
    const days = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push({ d: dk(d), wd: d.getDay(), min: 0, today: i === 0 }); }
    const idx = Object.fromEntries(days.map((x, n) => [x.d, n]));
    const hours = { manha: 0, tarde: 0, noite: 0, madrugada: 0 };
    const lim = new Date(); lim.setDate(lim.getDate() - 90); const limK = dk(lim);
    S().log.forEach(e => {
      const x = info(e); if (!x) return;
      if (idx[e.d] !== undefined) days[idx[e.d]].min += x.minutes;
      if (e.d >= limK) {
        const t = new Date(e.ts);
        if (!(t.getHours() === 12 && t.getMinutes() === 0 && t.getSeconds() === 0)) {
          const h = t.getHours(); hours[h < 6 ? "madrugada" : h < 12 ? "manha" : h < 18 ? "tarde" : "noite"] += x.minutes;
        }
      }
    });
    return { days, hours };
  }

  UD.retro = { compute, years, missingRuntime, stats, screenTime, MESES, DIAS };
})();
