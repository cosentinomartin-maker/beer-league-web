// ============================================================
// BASE DE DATOS
// ============================================================
 
const DB = {
  teams: {
    beer: [
      { name: "Beerros Azulvestrados",    color: "#1a4fa3", seed: 1 },
      { name: "Green Seven",              color: "#2a7a3a", seed: 2 },
      { name: "Hantachoppers",            color: "#080400", seed: 3 },
      { name: "Frozen Sucucho",           color: "#e8a820", seed: 4 },
      { name: "Almirante Beerizar",       color: "#cc6600", seed: 5 },
      { name: "Castores",                 color: "#cc3333", seed: 6 },
      { name: "Blancaespuma",             color: "#f5f5f5", seed: 7 },
    ],
    wbeer: [
      { name: "Castores Mujeres",             color: "#cc3333", seed: 1 },
      { name: "Green Seven Mujeres",          color: "#2a7a3a", seed: 2 },
      { name: "Frozen Sucucho Mujeres",       color: "#e8a820", seed: 3 },
      { name: "Almirante Beerizar Mujeres",   color: "#8833cc", seed: 4 },
    ],
    milk:  [],
    stars: [
      { name: "Oeste", color: "#1a4fa3", seed: 1 },
      { name: "Este",  color: "#cc3333", seed: 2 },
    ],
  },
 
  standings: {
    beer: [
      { name: "Beerros Azulvestrados",   pj: 4, g: 4, e: 0, p: 0, gf: 10, gc: 6 },
      { name: "Green Seven",             pj: 4, g: 3, e: 1, p: 0, gf:  8, gc: 4 },
      { name: "Hantachoppers",           pj: 4, g: 3, e: 1, p: 0, gf:  6, gc: 4 },
      { name: "Frozen Sucucho",          pj: 4, g: 2, e: 0, p: 2, gf:  4, gc: 7 },
      { name: "Almirante Beerizar",      pj: 4, g: 1, e: 0, p: 3, gf:  7, gc: 5 },
      { name: "Castores",                pj: 4, g: 0, e: 0, p: 4, gf:  4, gc: 12 },
      { name: "Blancaespuma",            pj: 0, g: 0, e: 0, p: 0, gf:  0, gc: 0 },
    ],
    wbeer: [
      { name: "Castores Mujeres",           pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 },
      { name: "Green Seven Mujeres",        pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 },
      { name: "Frozen Sucucho Mujeres",     pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 },
      { name: "Almirante Beerizar Mujeres", pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 },
    ],
    milk:  [],
    stars: [
      { name: "Oeste", pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 },
      { name: "Este",  pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 },
    ],
  },
 
  players: {
    beer:  [],
    wbeer: [],
    milk:  [],
    stars: [],
  },
 
  goalies: { beer: [], wbeer: [], milk: [], stars: [] },
  subPlayers: { beer: [], wbeer: [], milk: [], stars: [] },
  subGoalies: { beer: [], wbeer: [], milk: [], stars: [] },
 
  fixture: {
    beer:  [],
    milk:  [],
    stars: [],
  },
 
  playoffs: {
    beer: {
      qf: [
        { t1: "Beerros Azulvestrados", t1s: 0, t2: "Castores",           t2s: 0 },
        { t1: "Green Seven",           t1s: 0, t2: "Almirante Beerizar", t2s: 0 },
        { t1: "Hantachoppers",         t1s: 0, t2: "Frozen Sucucho",     t2s: 0 },
      ],
      sf: [
        { t1: "", t1s: 0, t2: "", t2s: 0 },
        { t1: "", t1s: 0, t2: "", t2s: 0 },
      ],
      f: [{ t1: "", t1s: 0, t2: "", t2s: 0 }],
    },
    wbeer: {
      qf: [
        { t1: "Castores Mujeres",    t1s: 0, t2: "Almirante Beerizar Mujeres", t2s: 0 },
        { t1: "Green Seven Mujeres", t1s: 0, t2: "Frozen Sucucho Mujeres",     t2s: 0 },
      ],
      sf: [],
      f:  [{ t1: "", t1s: 0, t2: "", t2s: 0 }],
    },
    milk:  { qf: [], sf: [], f: [] },
    stars: {
      qf: [],
      sf: [],
      f:  [{ t1: "Oeste", t1s: 0, t2: "Este", t2s: 0 }],
    },
  },
 
  photos: [
    { url: "", desc: "Partido inaugural",       filled: false },
    { url: "", desc: "Gol del partido",         filled: false },
    { url: "", desc: "Hantachoppers vs Beerros Azulvestrados", filled: false },
    { url: "", desc: "Post-partido",            filled: false },
    { url: "", desc: "Ushuaia nevado",          filled: false },
    { url: "", desc: "Equipo completo",         filled: false },
  ],
 
  sponsors: [
    { name: "Green Seven", tipo: "Sponsor principal", icon: "🍺" },
    { name: "Castores",    tipo: "Sponsor oficial",   icon: "🏒" },
    { name: "Yamana Bar & Patin", tipo: "Venue oficial",  icon: "⛸️" },
    { name: "Deportes Sur",    tipo: "Equipamiento",      icon: "⚙️" },
  ],
};
 
 
// ============================================================
// ESTADO GLOBAL
// ============================================================
 
let curLeague  = "beer";
let curPlayoff = "beer";
let curTab     = "standings";
let fixtureData = [];
let rosterPlayers = [];
let appliedResultStats = new Set();
let playerStatsLoadedFromStorage = false;
const FIXTURE_STORAGE_KEY = "fixture";
const PLAYERS_STORAGE_KEY = "players";
const FIXTURE_VERSION = 2;
const FIXTURE_VERSION_KEY = "fixture_version";
 
 
// ============================================================
// UTILIDADES
// ============================================================
 
const tc = (league, name) => {
  const t = (DB.teams[league] || []).find(x => x.name === name);
  return t ? t.color : "#888";
};
 
const pts = t => t.g * 3 + t.e;
 
function toast(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = "block";
  setTimeout(() => el.style.display = "none", 2600);
}

const TEAM_NAME_MAP = {
  "Zhockey": "Castores",
  "Tipo Nine": "Almirante Beerizar",
  "Short Shift Soft Sticks": "Beerros Azulvestrados",
  "Rock Choppers": "Hantachoppers",
  "Birra del Fuego": "Green Seven",
  "Sucucho": "Frozen Sucucho",
  "Blanco": "Blancaespuma",
};

const MONTH_MAP = {
  ene: "01", enero: "01", jan: "01", january: "01",
  feb: "02", febrero: "02", february: "02",
  mar: "03", marzo: "03", march: "03",
  abr: "04", abril: "04", apr: "04", april: "04",
  may: "05", mayo: "05",
  jun: "06", junio: "06", june: "06",
  jul: "07", julio: "07", july: "07",
  ago: "08", agosto: "08", aug: "08", august: "08",
  sep: "09", septiembre: "09", september: "09",
  oct: "10", octubre: "10", october: "10",
  nov: "11", noviembre: "11", november: "11",
  dic: "12", diciembre: "12", dec: "12", december: "12",
};

function normalizeTeamName(name) {
  if (typeof name !== "string") return name;
  if (TEAM_NAME_MAP[name]) return TEAM_NAME_MAP[name];
  const suffix = " Mujeres";
  if (name.endsWith(suffix)) {
    const base = name.slice(0, -suffix.length);
    return (TEAM_NAME_MAP[base] || base) + suffix;
  }
  return name;
}

function migrateTeamText(text) {
  return normalizeTeamName(text);
}

function migrateDBNames() {
  const walk = value => {
    if (Array.isArray(value)) return value.forEach(walk);
    if (!value || typeof value !== "object") return;
    Object.keys(value).forEach(key => {
      if (typeof value[key] === "string") value[key] = migrateTeamText(value[key]);
      else walk(value[key]);
    });
  };

  walk(DB);
  Object.keys(DB.teams).forEach(liga => {
    DB.teams[liga] = dedupeByName(DB.teams[liga] || []);
  });
  Object.keys(DB.standings).forEach(liga => {
    DB.standings[liga] = dedupeByName(DB.standings[liga] || [], true);
  });
}

function dedupeByName(rows, sumStats = false) {
  const map = new Map();
  rows.forEach(row => {
    const name = normalizeTeamName(row.name);
    if (!map.has(name)) {
      map.set(name, { ...row, name });
      return;
    }
    if (sumStats) {
      const target = map.get(name);
      ["pj", "g", "e", "p", "gf", "gc"].forEach(k => target[k] = (target[k] || 0) + (row[k] || 0));
    }
  });
  return [...map.values()];
}

function parseMaybeNumber(value) {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function extractTime(value) {
  const match = String(value || "").match(/(\d{1,2}:\d{2})/);
  return match ? match[1].padStart(5, "0") : "";
}

function normalizeDate(value) {
  const raw = String(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;

  const clean = raw.replace("·", " ");
  const match = clean.match(/(\d{1,2})\s+([A-Za-zÁÉÍÓÚáéíóúÑñ]+)/);
  if (!match) return "";

  const day = match[1].padStart(2, "0");
  const month = MONTH_MAP[match[2].toLowerCase()];
  return month ? `2026-${month}-${day}` : "";
}

function formatDateLabel(date) {
  if (!date) return "Fecha sin definir";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "short" })
    .format(new Date(year, month - 1, day))
    .replace(".", "");
}

function formatFixtureMeta(match) {
  return [formatDateLabel(match.date), match.time, match.rink].filter(Boolean).join(" | ");
}

function slugTeamLogo(name) {
  return normalizeTeamName(name)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "") + ".png";
}

function normalizeStatus(status, played) {
  if (status) return String(status).toUpperCase();
  return played ? "FINAL" : "PROXIMO";
}

function normalizeFixtureMatch(match, index = 0, league = "beer") {
  const status = normalizeStatus(match.status, match.played);
  const played = status === "FINAL";
  const homeGoals = parseMaybeNumber(match.homeGoals);
  const awayGoals = parseMaybeNumber(match.awayGoals);
  const fallbackHomeGoals = played ? parseMaybeNumber(match.sh) : null;
  const fallbackAwayGoals = played ? parseMaybeNumber(match.sa) : null;
  const home = normalizeTeamName(match.home || "");
  const away = normalizeTeamName(match.away || "");

  return {
    ...match,
    id: match.id || `${league}-${index + 1}`,
    league: match.league || league,
    fecha: match.fecha || `Fecha ${Math.floor(index / 4) + 1}`,
    date: normalizeDate(match.date) || match.date || "",
    time: match.time || extractTime(match.date),
    rink: match.rink || "",
    home,
    away,
    homeLogo: match.homeLogo || slugTeamLogo(home),
    awayLogo: match.awayLogo || slugTeamLogo(away),
    homeGoals: homeGoals !== null ? homeGoals : fallbackHomeGoals,
    awayGoals: awayGoals !== null ? awayGoals : fallbackAwayGoals,
    sh: homeGoals !== null ? homeGoals : fallbackHomeGoals || 0,
    sa: awayGoals !== null ? awayGoals : fallbackAwayGoals || 0,
    played,
    status,
  };
}

function readFixtureStorage() {
  try {
    const raw = localStorage.getItem(FIXTURE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch (error) {
    console.warn("Fixture local inválido:", error);
    return null;
  }
}

function saveFixtureStorage(matches = fixtureData) {
  fixtureData = (matches || []).map((m, i) => normalizeFixtureMatch(m, i, m.league || "beer"));
  localStorage.setItem(FIXTURE_STORAGE_KEY, JSON.stringify(fixtureData));
}

function loadPlayerStatsStorage() {
  try {
    const raw = localStorage.getItem(PLAYERS_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return;
    Object.keys(DB.players).forEach(liga => {
      if (Array.isArray(parsed[liga])) DB.players[liga] = parsed[liga];
    });
    playerStatsLoadedFromStorage = true;
  } catch (error) {
    console.warn("Stats de jugadores locales inválidas:", error);
  }
}

function savePlayerStatsStorage() {
  localStorage.setItem(PLAYERS_STORAGE_KEY, JSON.stringify(DB.players));
}

function getFixtureMatches(league) {
  if (fixtureData.length) {
    const fromStorage = fixtureData.filter(m => (m.league || "beer") === league);
    if (fromStorage.length) return fromStorage;
  }

  return (DB.fixture[league] || []).map((m, i) => normalizeFixtureMatch(m, i, league));
}

function updateStandingsWithResult(liga, local, visita, gl, gv, delta = 1) {
  const st = DB.standings[liga];
  let tL = st.find(t => t.name === local);
  let tV = st.find(t => t.name === visita);

  if (!tL) { tL = { name: local,  pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 }; st.push(tL); }
  if (!tV) { tV = { name: visita, pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 }; st.push(tV); }

  tL.pj += delta; tL.gf += gl * delta; tL.gc += gv * delta;
  tV.pj += delta; tV.gf += gv * delta; tV.gc += gl * delta;

  if      (gl > gv) { tL.g += delta; tV.p += delta; }
  else if (gl === gv) { tL.e += delta; tV.e += delta; }
  else              { tL.p += delta; tV.g += delta; }
}

function getMatchByResultSelection() {
  const select = document.getElementById("r-partido");
  if (!select || select.value === "") return null;
  return fixtureData[Number(select.value)] || null;
}

function getPlayersForTeam(team) {
  const name = normalizeTeamName(team);
  const fromRoster = rosterPlayers.filter(p => normalizeTeamName(p.team) === name);
  const fromStats = Object.values(DB.players).flat()
    .filter(p => normalizeTeamName(p.team) === name)
    .map(p => ({ name: p.name, team: normalizeTeamName(p.team) }));

  return dedupeByName([...fromRoster, ...fromStats])
    .sort((a, b) => a.name.localeCompare(b.name, "es"));
}

function playerOptions(team, includeNone = false) {
  const options = includeNone ? ['<option value="">Sin asistencia</option>'] : ['<option value="">Seleccionar jugador</option>'];
  return options.concat(getPlayersForTeam(team).map(p => `<option value="${p.name}">${p.name}</option>`)).join("");
}

function updatePlayerStats(liga, team, name, stats, delta = 1) {
  const cleanName = (name || "").trim();
  if (!cleanName) return;

  const cleanTeam = normalizeTeamName(team);
  const rows = DB.players[liga] || (DB.players[liga] = []);

  let player = rows.find(
    p => p.name === cleanName &&
    normalizeTeamName(p.team) === cleanTeam
  );

  if (!player) {
    player = {
      name: cleanName,
      team: cleanTeam,
      pj: 0,
      g: 0,
      a: 0,
      pm: 0,
      pim: 0,
      ppg: 0,
      shg: 0
    };

    rows.push(player);
  }

  if (stats.played) {
      player.pj += delta;
  }

  player.g += (stats.g || 0) * delta;
  player.a += (stats.a || 0) * delta;
}

function collectGoalEvents() {
  return [...document.querySelectorAll(".r-goal-row")].map(row => ({
    team: row.querySelector(".r-goal-team")?.value || "",
    scorer: row.querySelector(".r-goal-scorer")?.value || "",
    assist1: row.querySelector(".r-goal-assist1")?.value || "",
    assist2: row.querySelector(".r-goal-assist2")?.value || "",
  })).filter(e => e.team || e.scorer || e.assist1 || e.assist2);
}

function syncGoalEventsWithScore() {
  const list = document.getElementById("r-goals-list");
  if (!list) return;

  const gl = parseInt(document.getElementById("r-gl").value, 10) || 0;
  const gv = parseInt(document.getElementById("r-gv").value, 10) || 0;
  const total = gl + gv;
  const local = normalizeTeamName(document.getElementById("r-local").value);
  const visita = normalizeTeamName(document.getElementById("r-visita").value);

  while (list.children.length < total) {
    const events = collectGoalEvents();
    const localGoals = events.filter(e => normalizeTeamName(e.team) === local).length;
    addGoalEvent(localGoals < gl ? local : visita);
  }
  while (list.children.length > total) list.lastElementChild.remove();
}

function addGoalEvent(teamValue = "") {
  const list = document.getElementById("r-goals-list");
  if (!list) return;

  const match = getMatchByResultSelection();
  const local = normalizeTeamName(document.getElementById("r-local").value);
  const visita = normalizeTeamName(document.getElementById("r-visita").value);
  const teams = [match?.home || local, match?.away || visita].filter(Boolean);
  const selectedTeam = teamValue || teams[0] || "";
  const row = document.createElement("div");
  row.className = "r-goal-row";
  row.style.cssText = "display:grid;grid-template-columns:1fr 1fr 1fr 1fr auto;gap:.35rem;align-items:end;";
  row.innerHTML = `
    <select class="r-goal-team">${teams.map(t => `<option value="${t}" ${t === selectedTeam ? "selected" : ""}>${t}</option>`).join("")}</select>
    <select class="r-goal-scorer">${playerOptions(selectedTeam)}</select>
    <select class="r-goal-assist1">${playerOptions(selectedTeam, true)}</select>
    <select class="r-goal-assist2">${playerOptions(selectedTeam, true)}</select>
    <button type="button" class="adm-btn adm-btn-g" onclick="this.closest('.r-goal-row').remove()">Quitar</button>
  `;

  row.querySelector(".r-goal-team").addEventListener("change", e => {
    const team = e.target.value;
    row.querySelector(".r-goal-scorer").innerHTML = playerOptions(team);
    row.querySelector(".r-goal-assist1").innerHTML = playerOptions(team, true);
    row.querySelector(".r-goal-assist2").innerHTML = playerOptions(team, true);
  });

  list.appendChild(row);
  return row;
}

function renderGoalEvents(events) {
  const list = document.getElementById("r-goals-list");
  if (!list) return;
  list.innerHTML = "";

  events.forEach(event => {
    const row = addGoalEvent(event.team);
    if (!row) return;
    row.querySelector(".r-goal-scorer").value = event.scorer || "";
    row.querySelector(".r-goal-assist1").value = event.assist1 || "";
    row.querySelector(".r-goal-assist2").value = event.assist2 || "";
  });
}

function applyGoalEventsToPlayers(liga, events, delta = 1) {
  events.forEach(event => {
    updatePlayerStats(liga, event.team, event.scorer, { g: 1 }, delta);
    updatePlayerStats(liga, event.team, event.assist1, { a: 1 }, delta);
    updatePlayerStats(liga, event.team, event.assist2, { a: 1 }, delta);
  });
}

function populateResultMatches() {
  const select = document.getElementById("r-partido");
  if (!select) return;

  const liga = document.getElementById("r-liga").value;
  const matches = fixtureData.length ? fixtureData : getFixtureMatches(liga);
  select.innerHTML = '<option value="">Seleccionar partido</option>' + matches
    .map((m, i) => ({ match: m, index: i }))
    .filter(item => (item.match.league || "beer") === liga)
    .map(item => `<option value="${item.index}">${formatDateLabel(item.match.date)} ${item.match.time || ""} | ${item.match.home} vs ${item.match.away}</option>`)
    .join("");
}

function selectResultMatch() {
  const match = getMatchByResultSelection();
  if (!match) return;

  document.getElementById("r-liga").value = match.league || "beer";
  populateSel("r-liga", "r-local");
  populateSel("r-liga", "r-visita");
  document.getElementById("r-fecha").value = normalizeDate(match.date);
  document.getElementById("r-local").value = match.home;
  document.getElementById("r-visita").value = match.away;
  document.getElementById("r-gl").value = match.homeGoals ?? 0;
  document.getElementById("r-gv").value = match.awayGoals ?? 0;
  renderGoalEvents(match.scoringEvents || []);
  if (!match.scoringEvents || !match.scoringEvents.length) syncGoalEventsWithScore();
}

migrateDBNames();
 
 
// ============================================================
// RENDER - STANDINGS
// ============================================================
 
function renderStandings() {
  const rows = [...(DB.standings[curLeague] || [])].sort(
    (a, b) => pts(b) - pts(a) || (b.gf - b.gc) - (a.gf - a.gc)
  );
  const body = document.getElementById("standings-body");
 
  if (!rows.length) {
    body.innerHTML = '<tr><td colspan="10" style="text-align:center;padding:2rem;color:var(--muted)">Sin datos aún</td></tr>';
    return;
  }
 
  body.innerHTML = rows.map((t, i) => `
    <tr>
      <td><span class="rk ${i < 2 ? "top" : ""}">${i + 1}</span></td>
      <td><span class="tdot" style="background:${tc(curLeague, t.name)}"></span>${t.name}</td>
      <td class="r">${t.pj}</td>
      <td class="r">${t.g}</td>
      <td class="r">${t.e}</td>
      <td class="r">${t.p}</td>
      <td class="r">${t.gf}</td>
      <td class="r">${t.gc}</td>
      <td class="r" style="color:${t.gf - t.gc >= 0 ? "#4caf70" : "#e05050"}">
        ${t.gf - t.gc > 0 ? "+" : ""}${t.gf - t.gc}
      </td>
      <td class="r"><span class="pts-val">${pts(t)}</span></td>
    </tr>
  `).join("");
}
 
 
// ============================================================
// RENDER - TOP SCORERS
// ============================================================
 
function renderTopScorers() {
  const rows = [...(DB.players[curLeague] || [])].sort((a, b) => b.g - a.g);
  const list = document.getElementById("topscorers-list");
 
  if (!rows.length) {
    list.innerHTML = '<div style="color:var(--muted);padding:1.5rem;text-align:center;font-family:Barlow Condensed,sans-serif">Sin datos aún</div>';
    return;
  }
 
  list.innerHTML = rows.map((p, i) => `
    <div class="scorer-row ${i === 0 ? "first" : ""}">
      <div class="scorer-rank ${i === 0 ? "gold" : ""}">${i + 1}</div>
      <div class="scorer-info">
        <div class="scorer-name">${p.name}</div>
        <div class="scorer-team">
          <span class="tdot" style="background:${tc(curLeague, p.team)}"></span>${p.team}
        </div>
      </div>
      <div style="text-align:right">
        <div class="scorer-goals">${p.g}</div>
        <div class="scorer-goals-lbl">goles</div>
      </div>
    </div>
  `).join("");
}
 
 
// ============================================================
// RENDER - PLAYERS
// ============================================================
 
function renderPlayers() {
  const rows = [...(DB.players[curLeague] || [])].sort((a, b) => (b.g + b.a) - (a.g + a.a));
  const body = document.getElementById("players-body");
 
  if (!rows.length) {
    body.innerHTML = '<tr><td colspan="11" style="text-align:center;padding:2rem;color:var(--muted)">Sin datos aún</td></tr>';
    return;
  }
 
  body.innerHTML = rows.map((p, i) => `
    <tr>
      <td><span class="rk ${i < 3 ? "top" : ""}">${i + 1}</span></td>
      <td style="font-weight:600">${p.name}</td>
      <td><span class="tdot" style="background:${tc(curLeague, p.team)}"></span>${p.team}</td>
      <td class="r">${p.pj}</td>
      <td class="r">${p.g}</td>
      <td class="r">${p.a}</td>
      <td class="r"><span class="pts-val">${p.g + p.a}</span></td>
      <td class="r ${p.pm >= 0 ? "pm-p" : "pm-n"}">${p.pm > 0 ? "+" : ""}${p.pm}</td>
      <td class="r">${p.pim}</td>
      <td class="r">${p.ppg}</td>
      <td class="r">${p.shg}</td>
    </tr>
  `).join("");
}
 
 
// ============================================================
// RENDER - GOALIES
// ============================================================
 
function renderGoalies() {
 const rows = [...(DB.goalies[curLeague] || [])].sort((a, b) => {
  const aSv = a.sa > 0 ? (1 - a.ga / a.sa) : 0;
  const bSv = b.sa > 0 ? (1 - b.ga / b.sa) : 0;

  return bSv - aSv;
});
  const body = document.getElementById("goalies-body");
 
  if (!rows.length) {
    body.innerHTML = '<tr><td colspan="11" style="text-align:center;padding:2rem;color:var(--muted)">Sin datos aún</td></tr>';
    return;
  }
 
  body.innerHTML = rows.map(g => {
    const sv = Math.max(0, g.sa - g.ga);
    const svp = g.sa > 0 ? ((1 - g.ga / g.sa) * 100).toFixed(1) + "%" : "-”";
    const gaa = g.min > 0
      ? (g.ga / (g.min / 60)).toFixed(2)
      : g.pj > 0 ? (g.ga / g.pj).toFixed(2) : "-”";
 
    return `
      <tr>
        <td style="font-weight:600">${g.name}</td>
        <td><span class="tdot" style="background:${tc(curLeague, g.team)}"></span>${g.team}</td>
        <td class="r">${g.pj}</td>
        <td class="r">${g.w}</td>
        <td class="r">${g.l}</td>
        <td class="r">${g.otl}</td>
        <td class="r">${g.ga}</td>
        <td class="r">${g.sa}</td>
        <td class="r">${sv}</td>
        <td class="r" style="font-weight:600">${svp}</td>
        <td class="r">${g.so}</td>
      </tr>
    `;
  }).join("");
}

// ============================================================
// RENDER - SUPLENTES
// ============================================================ 

function renderSubPlayers() {
  const rows = DB.subPlayers[curLeague] || [];
  const body = document.getElementById("subplayers-body");

  if (!body) return;

  if (!rows.length) {
    body.innerHTML = `
      <tr>
        <td colspan="10" style="text-align:center;padding:2rem;color:var(--muted)">
          Sin suplentes aún
        </td>
      </tr>
    `;
    return;
  }

  body.innerHTML = "";
}

// ============================================================
// RENDER - SUB GOALIES
// ============================================================

function renderSubGoalies() {
  const rows = DB.subGoalies[curLeague] || [];
  const body = document.getElementById("subgoalies-body");

  if (!body) return;

  if (!rows.length) {
    body.innerHTML = `
      <tr>
        <td colspan="11" style="text-align:center;padding:2rem;color:var(--muted)">
          Sin porteros suplentes aún
        </td>
      </tr>
    `;
    return;
  }

  body.innerHTML = "";

  rows.forEach(g => {
    const sv = Math.max((g.sa || 0) - (g.ga || 0), 0);
    const svp = g.sa ? ((sv / g.sa) * 100).toFixed(1) : "0.0";

    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${g.name}</td>
      <td>${g.team}</td>
      <td class="r">${g.pj || 0}</td>
      <td class="r">${g.w || 0}</td>
      <td class="r">${g.l || 0}</td>
      <td class="r">${g.otl || 0}</td>
      <td class="r">${g.ga || 0}</td>
      <td class="r">${g.sa || 0}</td>
      <td class="r">${sv}</td>
      <td class="r">${svp}</td>
      <td class="r">${g.so || 0}</td>
    `;

    body.appendChild(tr);
  });
}

// ============================================================
// RENDER - FIXTURE
// ============================================================
 
function renderFixture() {
  const matches = getFixtureMatches(curLeague);
  const list = document.getElementById("fixture-list");
 
  if (!matches.length) {
    list.innerHTML = '<div style="color:var(--muted);padding:2rem;text-align:center;font-family:Barlow Condensed,sans-serif;letter-spacing:.1em">Sin partidos programados</div>';
    return;
  }
 
  const groups = {};
  matches.forEach(m => {
    const key = m.fecha || formatDateLabel(m.date);
    if (!groups[key]) groups[key] = [];
    groups[key].push(m);
  });
 
  list.innerHTML = Object.keys(groups).map(f => `
    <div class="fecha-group-label">${f}</div>
    ${groups[f].map(m => `
      <div class="match-row ${m.played ? "played" : ""}">
        <div class="mteam home">
          <span class="tdot" style="background:${tc(curLeague, m.home)}"></span>${m.home}
        </div>
        <div>
          <div class="mscore">${m.played ? m.homeGoals + " - " + m.awayGoals : "vs"}</div>
          <div class="mdate">${formatFixtureMeta(m)}</div>
          <div style="text-align:center">
            <span class="mbadge ${ m.status === "REPROGRAMADO" ? "reprogramado" : (m.played ? "played" : "next") }"> ${m.status || (m.played ? "FINAL" : "PROXIMO")} </span> 
          </div>
        </div>
        <div class="mteam">
          ${m.away}<span class="tdot" style="background:${tc(curLeague, m.away)};margin-left:5px;"></span>
        </div>
      </div>
    `).join("")}
  `).join("");
}
 
 
// ============================================================
// RENDER - BRACKET
// ============================================================
 
function renderBracket() {
  const po = DB.playoffs[curPlayoff];
  const container = document.getElementById("bracket-container");
 
  const rl = { qf: "Cuartos de final", sf: "Semifinal", f: "Final" };
  const rounds = po.qf && po.qf.length
    ? ["qf", "sf", "f"]
    : po.sf && po.sf.length
      ? ["sf", "f"]
      : ["f"];
 
  let champion = "";
  if (po.f[0]) {
    const fm = po.f[0];
    if (fm.t1s >= 4) champion = fm.t1;
    else if (fm.t2s >= 4) champion = fm.t2;
  }
 
  const bmHTML = m => {
    if (!m || (!m.t1 && !m.t2)) return `
      <div class="bm">
        <div class="bm-row"><span class="bm-team tbd">Por definir</span></div>
        <div class="bm-row"><span class="bm-team tbd">Por definir</span></div>
      </div>`;
 
    const w1 = m.t1s > m.t2s && (m.t1s >= 4 || m.t2s >= 4);
    const w2 = m.t2s > m.t1s && (m.t1s >= 4 || m.t2s >= 4);
 
    return `
      <div class="bm">
        <div class="bm-row ${w1 ? "winner" : ""}">
          <span class="tdot" style="background:${tc(curPlayoff, m.t1)}"></span>
          <span class="bm-team ${!m.t1 ? "tbd" : ""}">${m.t1 || "TBD"}</span>
          <span class="bm-sc ${w1 ? "w" : ""}">${m.t1 || m.t1s ? m.t1s : ""}</span>
        </div>
        <div class="bm-row ${w2 ? "winner" : ""}">
          <span class="tdot" style="background:${tc(curPlayoff, m.t2)}"></span>
          <span class="bm-team ${!m.t2 ? "tbd" : ""}">${m.t2 || "TBD"}</span>
          <span class="bm-sc ${w2 ? "w" : ""}">${m.t2 || m.t2s ? m.t2s : ""}</span>
        </div>
      </div>`;
  };
 
  let html = "";
  rounds.forEach(r => {
    const ms = po[r] || [];
    html += `
      <div class="bracket-col">
        <div class="br-label">${rl[r]}</div>
        ${ms.map(m => bmHTML(m)).join("")}
      </div>`;
 
    if (r !== "f") {
      html += `
        <div style="display:flex;flex-direction:column;justify-content:space-around;width:16px;padding-top:2.4rem;">
          ${ms.map(() => `<div style="flex:1;border-top:1px solid rgba(120,180,210,.18);border-right:1px solid rgba(120,180,210,.18);border-bottom:1px solid rgba(120,180,210,.18);"></div>`).join("")}
        </div>`;
    }
  });
 
  html += `
    <div class="bracket-col" style="max-width:148px;">
      <div class="br-label">Campeón</div>
      <div class="champion-box">
        <div class="ch-lbl">🏆 Campeón</div>
        ${champion
          ? `<div class="ch-trophy">🥇</div><div class="ch-name">${champion}</div>`
          : `<div class="ch-trophy" style="opacity:.3">🏆</div><div class="ch-tbd">Por definir</div>`
        }
      </div>
    </div>`;
 
  container.innerHTML = html;
}
 
 
// ============================================================
// RENDER - GALLERY
// ============================================================
 
function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  grid.innerHTML = DB.photos.map((p, i) => `
    <div class="g-slot ${!p.url ? "empty" : ""} ${i === 0 ? "tall" : ""} ${i === 2 ? "wide" : ""}">
      ${p.url
        ? `<img src="${p.url}" alt="${p.desc}"
             onerror="this.parentElement.classList.add('empty');this.parentElement.innerHTML='<span style=\\"font-size:1.5rem;opacity:.3\\">ðŸ“·</span><span>${p.desc}</span>'"/>`
        : `<span style="font-size:1.4rem;opacity:.3">ðŸ“·</span><span>${p.desc || "Agregar foto"}</span>`
      }
    </div>
  `).join("");
}
 
 
// ============================================================
// RENDER - SPONSORS
// ============================================================
 
function renderSponsors() {
  const grid = document.getElementById("sponsors-grid");
  grid.innerHTML = DB.sponsors.map(s => `
    <div class="sp-card">
      <div class="sp-icon">${s.icon || "⭐"}</div>
      <div class="sp-name">${s.name}</div>
      <div class="sp-type">${s.tipo}</div>
    </div>
  `).join("");
}
 
 
// ============================================================
// RENDER - TEAMS LIST (admin)
// ============================================================
 
function renderTeamsList() {
  const liga = document.getElementById("eq-liga").value;
  const list = document.getElementById("teams-list");
 
  list.innerHTML = (DB.teams[liga] || []).map(t => `
    <div style="display:flex;align-items:center;gap:.5rem;padding:.35rem .65rem;background:var(--panel);border:1px solid var(--border);">
      <span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${t.color}"></span>
      <span style="font-family:Barlow Condensed,sans-serif;font-size:.82rem;flex:1;">${t.name}</span>
      <span style="font-size:.68rem;color:var(--muted);">#${t.seed}</span>
    </div>
  `).join("");
}
 
 
// ============================================================
// SWITCH - LIGA / TAB / PLAYOFF
// ============================================================
 
function switchLeague(league, btn) {
  curLeague = league;
  document.querySelectorAll("#league-sw .cs-btn").forEach(b => b.className = "cs-btn");
  btn.className = "cs-btn active-" + league;
  renderAll();
}
 
function switchTab(tab, btn) {
  curTab = tab;
  ["teams", "standings", "topscorers", "players", "goalies", "subs", "subgoalies", "fixture"].forEach(t => {
    document.getElementById("tab-" + t).classList.toggle("hide", t !== tab);
  });
  document.querySelectorAll(".inner-tabs .it-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}
 
function switchPlayoff(league, btn) {
  curPlayoff = league;
  document.querySelectorAll("#playoff-sw .cs-btn").forEach(b => b.className = "cs-btn");
  btn.className = "cs-btn active-" + league;
  renderBracket();
}
 
function jumpLeague(league) {
  document.getElementById("ligas").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => {
    const btn = document.querySelectorAll("#league-sw .cs-btn")[["beer", "wbeer", "milk", "stars"].indexOf(league)];
    if (btn) switchLeague(league, btn);
  }, 400);
}
 
 
// ============================================================
// ADMIN - GUARDAR RESULTADO
// ============================================================
 
function saveResult() {
  const liga   = document.getElementById("r-liga").value;
  const selectedMatch = getMatchByResultSelection();
  const local  = normalizeTeamName(selectedMatch?.home || document.getElementById("r-local").value);
  const visita = normalizeTeamName(selectedMatch?.away || document.getElementById("r-visita").value);
  const gl     = parseInt(document.getElementById("r-gl").value, 10) || 0;
  const gv     = parseInt(document.getElementById("r-gv").value, 10) || 0;
  const fecha  = normalizeDate(selectedMatch?.date || document.getElementById("r-fecha").value) || document.getElementById("r-fecha").value;
  const totalGoals = gl + gv;

  if (local === visita) { alert("Los equipos no pueden ser el mismo."); return; }

  syncGoalEventsWithScore();
  const goalEvents = collectGoalEvents();
  if (goalEvents.length !== totalGoals) {
    alert("La cantidad de goles cargados no coincide con el resultado.");
    return;
  }
  if (goalEvents.some(e => !e.team || !e.scorer)) {
    alert("Cada gol necesita equipo y jugador que lo marcó.");
    return;
  }

  const currentFixture = fixtureData.length ? fixtureData : getFixtureMatches(liga);
  const match = selectedMatch || currentFixture.find(m =>
    (m.league || "beer") === liga &&
    normalizeTeamName(m.home) === local &&
    normalizeTeamName(m.away) === visita &&
    (!fecha || normalizeDate(m.date) === fecha)
  );
  let savedMatch = match;

  if (match) {
    if (match.played && match.homeGoals !== null && match.awayGoals !== null) {
      updateStandingsWithResult(liga, local, visita, Number(match.homeGoals), Number(match.awayGoals), -1);
    }
    if ((appliedResultStats.has(String(match.id)) || playerStatsLoadedFromStorage) && match.scoringEvents && match.scoringEvents.length) {
      applyGoalEventsToPlayers(liga, match.scoringEvents, -1);
    }
    match.date = fecha || match.date;
    match.homeGoals = gl;
    match.awayGoals = gv;
    match.sh = gl;
    match.sa = gv;
    match.status = "FINAL";
    match.played = true;
    match.scoringEvents = goalEvents;
  } else {
    savedMatch = normalizeFixtureMatch({
      id: Date.now(),
      league: liga,
      fecha: "Nueva fecha",
      date: fecha,
      home: local,
      away: visita,
      homeGoals: gl,
      awayGoals: gv,
      sh: gl,
      sa: gv,
      status: "FINAL",
      played: true,
      scoringEvents: goalEvents,
    }, currentFixture.length, liga);
    currentFixture.push(savedMatch);
  }

  saveFixtureStorage(currentFixture);
  updateStandingsWithResult(liga, local, visita, gl, gv);
  applyGoalEventsToPlayers(liga, goalEvents);
  appliedResultStats.add(String(savedMatch.id));
  savePlayerStatsStorage();

  if (curLeague === liga) {
    renderFixture();
    renderStandings();
    renderPlayers();
    renderTopScorers();
  }
  loadFixtureAdmin();
  populateResultMatches();
  toast("toast-result");
}
 
function clearResult() {
  document.getElementById("r-gl").value    = 0;
  document.getElementById("r-gv").value    = 0;
  document.getElementById("r-notas").value = "";
  const goalsList = document.getElementById("r-goals-list");
  if (goalsList) goalsList.innerHTML = "";
}
 
 
// ============================================================
// ADMIN - GUARDAR JUGADOR
// ============================================================
 
function savePlayer() {
  const liga   = document.getElementById("j-liga").value;
  const nombre = document.getElementById("j-nombre").value || "Jugador";
  const equipo = document.getElementById("j-equipo").value;
 
  const p = {
    name: nombre, team: equipo, pj: 1,
    g:   parseInt(document.getElementById("j-g").value)   || 0,
    a:   parseInt(document.getElementById("j-a").value)   || 0,
    pm:  parseInt(document.getElementById("j-pm").value)  || 0,
    pim: parseInt(document.getElementById("j-pim").value) || 0,
    ppg: parseInt(document.getElementById("j-ppg").value) || 0,
    shg: parseInt(document.getElementById("j-shg").value) || 0,
  };
 
  const ex = DB.players[liga].find(x => x.name === nombre && x.team === equipo);
  if (ex) {
    ex.pj++; ex.g += p.g; ex.a += p.a; ex.pm += p.pm;
    ex.pim += p.pim; ex.ppg += p.ppg; ex.shg += p.shg;
  } else {
    DB.players[liga].push(p);
  }
 
  if (curLeague === liga) { renderPlayers(); renderTopScorers(); }
  savePlayerStatsStorage();
  toast("toast-player");
}
 
 
// ============================================================
// ADMIN - GUARDAR GOALIE
// ============================================================
 
function saveGoalie() {
  const liga   = document.getElementById("g-liga").value;
  const nombre = document.getElementById("g-nombre").value || "Portero";
  const equipo = document.getElementById("g-equipo").value;
 
  const g = {
    name: nombre, team: equipo, pj: 1,
    w:   parseInt(document.getElementById("g-w").value)   || 0,
    l:   parseInt(document.getElementById("g-l").value)   || 0,
    otl: parseInt(document.getElementById("g-otl").value) || 0,
    ga:  parseInt(document.getElementById("g-ga").value)  || 0,
    sa:  parseInt(document.getElementById("g-sa").value)  || 0,
    so:  parseInt(document.getElementById("g-so").value)  || 0,
    min: parseInt(document.getElementById("g-min").value) || 60,
  };
 
  const ex = DB.goalies[liga].find(x => x.name === nombre && x.team === equipo);
  if (ex) {
    ex.pj++; ex.w += g.w; ex.l += g.l; ex.otl += g.otl;
    ex.ga += g.ga; ex.sa += g.sa; ex.so += g.so; ex.min += g.min;
  } else {
    DB.goalies[liga].push(g);
  }
 
  if (curLeague === liga) renderGoalies();
  toast("toast-goalie");
}
 

// ============================================================
// ADMIN - GUARDAR SUPLENTE
// ============================================================
 
function saveSubPlayer() {
  const liga   = document.getElementById("sj-liga").value;
  const nombre = document.getElementById("sj-nombre").value || "Suplente";
  const equipo = document.getElementById("sj-equipo").value;

  const p = {
    name: nombre, team: equipo,
    gp:  parseInt(document.getElementById("sj-gp").value)  || 0,
    g:   parseInt(document.getElementById("sj-g").value)   || 0,
    a:   parseInt(document.getElementById("sj-a").value)   || 0,
    pim: parseInt(document.getElementById("sj-pim").value) || 0,
  };

  const ex = DB.subPlayers[liga].find(x => x.name === nombre && x.team === equipo);

  if (ex) {
    ex.gp  += p.gp;
    ex.g   += p.g;
    ex.a   += p.a;
    ex.pim += p.pim;
  } else {
    DB.subPlayers[liga].push(p);
  }

  if (curLeague === liga) renderSubPlayers();

  toast("toast-subplayer");
}

// ============================================================
// ADMIN - GUARDAR GOALIE SUPLENTE
// ============================================================

function saveSubGoalie() {
  const liga   = document.getElementById("sg-liga").value;
  const nombre = document.getElementById("sg-nombre").value || "Portero";
  const equipo = document.getElementById("sg-equipo").value;

  const g = {
    name: nombre, team: equipo, pj: 1,
    w:   parseInt(document.getElementById("sg-w").value)   || 0,
    l:   parseInt(document.getElementById("sg-l").value)   || 0,
    otl: parseInt(document.getElementById("sg-otl").value) || 0,
    ga:  parseInt(document.getElementById("sg-ga").value)  || 0,
    sa:  parseInt(document.getElementById("sg-sa").value)  || 0,
    so:  parseInt(document.getElementById("sg-so").value)  || 0,
    min: parseInt(document.getElementById("sg-min").value) || 60,
  };

  const ex = DB.subGoalies[liga].find(x => x.name === nombre && x.team === equipo);

  if (ex) {
    ex.pj++; ex.w += g.w; ex.l += g.l; ex.otl += g.otl;
    ex.ga += g.ga; ex.sa += g.sa; ex.so += g.so; ex.min += g.min;
  } else {
    DB.subGoalies[liga].push(g);
  }

  if (curLeague === liga) renderSubGoalies();

  toast("toast-subgoalie");
}

// ============================================================
// ADMIN - GUARDAR EQUIPO
// ============================================================
 
function saveTeam() {
  const liga   = document.getElementById("eq-liga").value;
  const nombre = document.getElementById("eq-nombre").value;
  if (!nombre) return;
 
  const color = document.getElementById("eq-color").value;
  const seed  = parseInt(document.getElementById("eq-seed").value) || 1;
 
  if (!DB.teams[liga].find(t => t.name === nombre)) {
    DB.teams[liga].push({ name: nombre, color, seed });
    if (!DB.standings[liga].find(s => s.name === nombre)) {
      DB.standings[liga].push({ name: nombre, pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0 });
    }
  }
 
  document.getElementById("eq-nombre").value = "";
  renderTeamsList();
  toast("toast-team");
}
 
 
// ============================================================
// ADMIN - GUARDAR PLAYOFF
// ============================================================
 
function savePlayoff() {
  const liga  = document.getElementById("po-liga").value;
  const ronda = document.getElementById("po-ronda").value;
  const t1    = document.getElementById("po-t1").value;
  const t2    = document.getElementById("po-t2").value;
  const g1    = parseInt(document.getElementById("po-g1").value) || 0;
  const g2    = parseInt(document.getElementById("po-g2").value) || 0;
 
  if (!DB.playoffs[liga][ronda]) DB.playoffs[liga][ronda] = [];
  DB.playoffs[liga][ronda].push({ t1, t1s: g1, t2, t2s: g2 });
 
  if (curPlayoff === liga) renderBracket();
  toast("toast-playoff");
}
 
 
// ============================================================
// ADMIN - GALERÍA Y SPONSORS
// ============================================================
 
function savePhoto() {
  const url  = document.getElementById("img-url").value;
  const desc = document.getElementById("img-desc").value || "Foto";
  DB.photos.push({ url, desc, filled: !!url });
  document.getElementById("img-url").value  = "";
  document.getElementById("img-desc").value = "";
  renderGallery();
  toast("toast-photo");
}
 
function saveSponsor() {
  const nombre = document.getElementById("sp-nombre").value;
  if (!nombre) return;
  DB.sponsors.push({
    name: nombre,
    tipo: document.getElementById("sp-tipo").value,
    icon: document.getElementById("sp-icon").value || "⭐",
  });
  document.getElementById("sp-nombre").value = "";
  renderSponsors();
  toast("toast-sponsor");
}
 
 
// ============================================================
// ADMIN - POPULATE SELECTS
// ============================================================
 
function populateSel(ligaId, selId) {
  const liga = document.getElementById(ligaId).value;
  const sel  = document.getElementById(selId);
  sel.innerHTML = DB.teams[liga].map(t => `<option value="${t.name}">${t.name}</option>`).join("");
}
 
document.getElementById("r-liga").addEventListener("change", () => {
  populateSel("r-liga", "r-local");
  populateSel("r-liga", "r-visita");
  populateResultMatches();
  clearResult();
});
document.getElementById("r-partido").addEventListener("change", selectResultMatch);
document.getElementById("r-gl").addEventListener("change", syncGoalEventsWithScore);
document.getElementById("r-gv").addEventListener("change", syncGoalEventsWithScore);
document.getElementById("j-liga").addEventListener("change", () => populateSel("j-liga", "j-equipo"));
document.getElementById("g-liga").addEventListener("change", () => populateSel("g-liga", "g-equipo"));
document.getElementById("po-liga").addEventListener("change", () => {
  populateSel("po-liga", "po-t1");
  populateSel("po-liga", "po-t2");
});
 
 
// ============================================================
// ADMIN - LOGIN / LOGOUT / NAVEGACIÓN
// ============================================================
 
function openAdmin()  { document.getElementById("admin-overlay").classList.add("open"); }
function closeAdmin() { document.getElementById("admin-overlay").classList.remove("open"); }
 
function doLogin() {
  const user = document.getElementById("l-user").value;
  const pass = document.getElementById("l-pass").value;
  const err  = document.getElementById("login-err");
 
  if (!user) { err.style.display = "block"; err.textContent = "Seleccioná un usuario."; return; }
  if (pass !== "1234") { err.style.display = "block"; err.textContent = "Contraseña incorrecta."; return; }
 
  err.style.display = "none";
 
  const labels = { admin: "Admin general", beer: "Beer League", wbeer: "Women's BL", milk: "MilkShake", stars: "All-Stars" };
  document.getElementById("adm-uname").textContent = labels[user];
  document.getElementById("adm-role").textContent  = user === "admin" ? "Admin" : "Encargado";
  document.getElementById("adm-login-screen").style.display = "none";
  document.getElementById("adm-panel-inner").style.display  = "flex";
 
  populateSel("r-liga", "r-local"); populateSel("r-liga", "r-visita");
  populateResultMatches();
  populateSel("j-liga", "j-equipo");
  populateSel("g-liga", "g-equipo");
  populateSel("sg-liga", "sg-equipo");
  populateSel("sj-liga", "sj-equipo");
  populateSel("po-liga", "po-t1"); populateSel("po-liga", "po-t2");
  renderTeamsList();
}
 
function doLogout() {
  document.getElementById("adm-login-screen").style.display = "block";
  document.getElementById("adm-panel-inner").style.display  = "none";
  document.getElementById("l-pass").value = "";
  document.getElementById("l-user").value = "";
}
 
function admPage(pageId, el) {
  document.querySelectorAll(".ap").forEach(p => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
  document.querySelectorAll(".anav").forEach(n => n.classList.remove("active"));
  el.classList.add("active");
  if (pageId === "ap-equipos") renderTeamsList();
}
 
 
// ============================================================
// CARGA ASÍNCRONA - EQUIPOS Y JUGADORES
// ============================================================
 
async function loadTeams() {
  try {
    const response = await fetch("data/teams.json");
    const teams    = await response.json();
    const container = document.getElementById("teams-container");
    container.innerHTML = "";
 
    teams.forEach(team => {
      container.innerHTML += `
        <div class="team-card" onclick="showTeamPlayers(${team.id})">
          <img src="${team.logo}" class="team-logo" alt="${team.name}">
          <h3>${team.name}</h3>
        </div>`;
    });
  } catch (error) {
    console.error("Error cargando equipos:", error);
  }
}
 
async function showTeamPlayers(teamId) {
  try {
    const response  = await fetch("data/players.json");
    const players   = await response.json();
    const roster    = players.filter(p => p.teamId === teamId);
    const container = document.getElementById("team-roster");
 
    container.innerHTML = `
      <h2>Jugadores</h2>
      ${roster.map(player => `
        <div class="player-row">
          <img src="${player.photo}" class="player-photo" alt="${player.name}">
          <div class="player-info">
            <strong>#${player.number || "-"} ${player.name}</strong>
            <small>PJ: ${player.gamesPlayed || 0} | G: ${player.goals || 0} | A: ${player.assists || 0}</small>
          </div>
        </div>
      `).join("")}`;
  } catch (error) {
    console.error("Error jugadores:", error);
  }
}

async function loadRosterPlayers() {
  try {
    const [teamsResponse, playersResponse] = await Promise.all([
      fetch("data/teams.json"),
      fetch("data/players.json"),
    ]);
    const teams = await teamsResponse.json();
    const players = await playersResponse.json();
    const teamsById = new Map(teams.map(t => [t.id, normalizeTeamName(t.name)]));

    rosterPlayers = players.map(player => ({
      id: player.id,
      name: player.name,
      team: teamsById.get(player.teamId) || "",
      number: player.number,
    })).filter(player => player.name && player.team);
  } catch (error) {
    console.error("Error cargando roster:", error);
    rosterPlayers = [];
  }
}
 
 
// ============================================================
// CARGA ASÍNCRONA - FIXTURE
// ============================================================
 
async function loadFixture() {
  try {
    const storedVersion = parseInt(localStorage.getItem(FIXTURE_VERSION_KEY) || "0", 10);
    const stored = readFixtureStorage();

    if (stored && stored.length && storedVersion === FIXTURE_VERSION) {
      fixtureData = stored.map((m, i) => normalizeFixtureMatch(m, i, m.league || "beer"));
    } else {
      const response = await fetch("data/fixture.json");
      const fresh = await response.json();

      const adminEdits = new Map(
        (stored || [])
          .filter(m => m._adminEdited)
          .map(m => [m.id, m])
      );

      const merged = fresh.map((m, i) => {
        const edit = adminEdits.get(m.id);
        if (edit) {
          return { ...m, date: edit.date, time: edit.time, rink: edit.rink, status: edit.status };
        }
        return m;
      });

      saveFixtureStorage(merged.map((m, i) => normalizeFixtureMatch(m, i, "beer")));
      localStorage.setItem(FIXTURE_VERSION_KEY, FIXTURE_VERSION);
    }

    renderFixture();
  } catch (error) {
    console.error("Error fixture:", error);
    fixtureData = [];
    renderFixture();
  }
}
 
// ============================================================
// ADMIN - FIXTURE (edición)
// ============================================================
 
async function loadFixtureAdmin() {
  if (!fixtureData.length) await loadFixture();
  populateResultMatches();

  const select = document.getElementById("fixture-match");
  if (!select) return;
  select.innerHTML = '<option value="">Seleccionar partido</option>';

  fixtureData.forEach((m, i) => {
    select.innerHTML += `<option value="${i}">${formatDateLabel(m.date)} ${m.time || ""} | ${m.home} vs ${m.away}</option>`;
  });
}
 
document.getElementById("fixture-match").addEventListener("change", function () {
  const match = fixtureData[this.value];
  if (!match) return;
  document.getElementById("fixture-date").value   = match.date;
  document.getElementById("fixture-time").value   = match.time;
  document.getElementById("fixture-rink").value   = match.rink;
  document.getElementById("fixture-status").value = match.status || "PROXIMO";
});
 
 
// ============================================================
// INTERSECTION OBSERVER - FADE IN
// ============================================================
 
const observer = new IntersectionObserver(
  entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) setTimeout(() => e.target.classList.add("visible"), i * 70);
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));
 
 
// ============================================================
// INIT
// ============================================================
 
function renderAll() {
  renderStandings();
  renderTopScorers();
  renderPlayers();
  renderGoalies();
  renderSubGoalies();
  renderSubPlayers();
  renderFixture();
}
 
async function init() {
  loadTeams();
  loadPlayerStatsStorage();
  await loadRosterPlayers();
  await loadFixture();
  await loadFixtureAdmin();
  renderStandings();
  renderTopScorers();
  renderPlayers();
  renderGoalies();
  renderSubPlayers();
  renderBracket();
  renderGallery();
  renderSponsors();
}

init();

function saveFixtureEdit() {
  const index = document.getElementById("fixture-match").value;

  if (index === "") {
    alert("Selecciona un partido");
    return;
  }

  const match = fixtureData[Number(index)];
  if (!match) return;

  match.date = normalizeDate(document.getElementById("fixture-date").value) || document.getElementById("fixture-date").value;
  match.time = document.getElementById("fixture-time").value;
  match.rink = document.getElementById("fixture-rink").value;
  match.status = normalizeStatus(document.getElementById("fixture-status").value, match.played);
  match.played = match.status === "FINAL";
  match._adminEdited = true;

  saveFixtureStorage(fixtureData);
  renderFixture();
  loadFixtureAdmin();
  toast("toast-result");
}

