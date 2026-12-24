"use client";
import { useEffect, useRef, useState } from "react";
import PLAYERS from "./players.json";

const FORM = {
  "4-3-3": { GOL: 1, DEF: 4, MEI: 3, ATA: 3 },
  "4-4-2": { GOL: 1, DEF: 4, MEI: 4, ATA: 2 },
  "3-5-2": { GOL: 1, DEF: 3, MEI: 5, ATA: 2 },
  "4-2-3-1": { GOL: 1, DEF: 4, MEI: 5, ATA: 1 },
  "3-4-3": { GOL: 1, DEF: 3, MEI: 4, ATA: 3 },
  "2-1-1 (time de 5)": { GOL: 1, DEF: 2, MEI: 1, ATA: 1 },
  "1-2-1 (time de 5)": { GOL: 1, DEF: 1, MEI: 2, ATA: 1 },
  "1-1-2 (time de 5)": { GOL: 1, DEF: 1, MEI: 1, ATA: 2 },
};
const teamSize = (p) => Object.values(FORM[p.formation]).reduce((a, b) => a + b, 0);
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const basePrice = (pl) => Math.max(1, Math.round((pl.ovr - 70) * 1.1));
const countPos = (p, pos) => p.squad.filter((i) => PLAYERS[i].pos === pos).length;
const needs = (p, pos) => countPos(p, pos) < FORM[p.formation][pos];
const TEAMS_BY_CATEGORY = {
  brasileirao: ["Internacional","Grêmio","Flamengo","Palmeiras","Corinthians","São Paulo","Santos","Botafogo","Fluminense","Vasco","Atlético-MG","Cruzeiro","Bahia","Fortaleza","Athletico-PR","Bragantino","Mirassol","Ceará","Vitória","Sport"],
  america: ["Boca Juniors","River Plate","Peñarol","Nacional","Colo-Colo","América do México","Inter Miami","LA Galaxy","Atlético Nacional","Olimpia","Cerro Porteño","Libertad","Universitario","Alianza Lima","LDU","Barcelona de Guayaquil","Flamengo","Palmeiras","Internacional","São Paulo"],
  europa: ["Real Madrid","Barcelona","Bayern de Munique","PSG","Inter de Milão","Milan","Juventus","Borussia Dortmund","Atlético de Madrid","Benfica","Porto","Sporting","Ajax","Napoli","Roma","Bayer Leverkusen","RB Leipzig","Monaco","Galatasaray","Fenerbahçe"],
  inglaterra: ["Manchester City","Liverpool","Arsenal","Chelsea","Manchester United","Tottenham","Newcastle","Aston Villa","West Ham","Brighton","Everton","Leicester City","Leeds United","Wolverhampton","Fulham","Crystal Palace","Brentford","Nottingham Forest","Bournemouth","Sunderland"],
};
const TEAM_LOGOS = {"brasileirao": {"Internacional": "https://r2.thesportsdb.com/images/media/team/badge/c3b8wq1795669610.png", "Grêmio": "https://r2.thesportsdb.com/images/media/team/badge/uvpwyt1473538089.png", "Flamengo": "https://r2.thesportsdb.com/images/media/team/badge/syptwx1473538074.png", "Palmeiras": "https://r2.thesportsdb.com/images/media/team/badge/vsqwqp1473538105.png", "Corinthians": "https://r2.thesportsdb.com/images/media/team/badge/vvuvps1473538042.png", "São Paulo": "https://r2.thesportsdb.com/images/media/team/badge/sxpupx1473538135.png", "Santos": "https://r2.thesportsdb.com/images/media/team/badge/j8xk9g1679447486.png", "Botafogo": "https://r2.thesportsdb.com/images/media/team/badge/bs5mbw1733004596.png", "Fluminense": "https://r2.thesportsdb.com/images/media/team/badge/stvvwp1473538082.png", "Vasco": "https://r2.thesportsdb.com/images/media/team/badge/ynqlxo1630521109.png", "Atlético-MG": "https://r2.thesportsdb.com/images/media/team/badge/x5lixs1743742872.png", "Cruzeiro": "https://r2.thesportsdb.com/images/media/team/badge/upsvvu1473538059.png", "Bahia": "https://r2.thesportsdb.com/images/media/team/badge/xuvtsv1473539308.png", "Fortaleza": "https://r2.thesportsdb.com/images/media/team/badge/tosmdr1532853458.png", "Athletico-PR": "https://r2.thesportsdb.com/images/media/team/badge/77dogk1795669667.png", "Bragantino": "https://r2.thesportsdb.com/images/media/team/badge/2p7tl41701423595.png", "Mirassol": "https://r2.thesportsdb.com/images/media/team/badge/pw8uo11765900737.png", "Ceará": "https://r2.thesportsdb.com/images/media/team/badge/rxxvyp1464886685.png", "Vitória": "https://r2.thesportsdb.com/images/media/team/badge/tysrrx1473538156.png", "Sport": "https://r2.thesportsdb.com/images/media/team/badge/tyrbls1545421563.png"}, "america": {"Boca Juniors": "https://r2.thesportsdb.com/images/media/team/badge/bm7krb1775741582.png", "River Plate": "https://r2.thesportsdb.com/images/media/team/badge/03dmi31645539717.png", "Peñarol": "https://r2.thesportsdb.com/images/media/team/badge/uuwpux1473541171.png", "Nacional": "https://r2.thesportsdb.com/images/media/team/badge/yxi2wi1736387630.png", "Colo-Colo": "https://www.ogol.com.br/img/logos/equipas/2261_imgbank_1741947161.png", "América do México": "https://r2.thesportsdb.com/images/media/team/badge/amy1xs1581857392.png", "Inter Miami": "https://r2.thesportsdb.com/images/media/team/badge/m4it3e1602103647.png", "LA Galaxy": "https://r2.thesportsdb.com/images/media/team/badge/ysyysr1420227188.png", "Atlético Nacional": "https://r2.thesportsdb.com/images/media/team/badge/efl4o41576157720.png", "Olimpia": "https://r2.thesportsdb.com/images/media/team/badge/387so51673691928.png", "Cerro Porteño": "https://r2.thesportsdb.com/images/media/team/badge/xkxqtz1652126507.png", "Libertad": "https://r2.thesportsdb.com/images/media/team/badge/9llbiw1608761052.png", "Universitario": "https://r2.thesportsdb.com/images/media/team/badge/xt290m1603137966.png", "Alianza Lima": "https://r2.thesportsdb.com/images/media/team/badge/y5wov41580040189.png", "LDU": "https://r2.thesportsdb.com/images/media/team/badge/5s45m41797480474.png", "Barcelona de Guayaquil": "https://r2.thesportsdb.com/images/media/team/badge/c5yr001653075296.png", "Flamengo": "https://r2.thesportsdb.com/images/media/team/badge/syptwx1473538074.png", "Palmeiras": "https://r2.thesportsdb.com/images/media/team/badge/vsqwqp1473538105.png", "Internacional": "https://r2.thesportsdb.com/images/media/team/badge/c3b8wq1795669610.png", "São Paulo": "https://r2.thesportsdb.com/images/media/team/badge/sxpupx1473538135.png"}, "europa": {"Real Madrid": "https://r2.thesportsdb.com/images/media/team/badge/vwvwrw1473502969.png", "Barcelona": "https://r2.thesportsdb.com/images/media/team/badge/wq9sir1639406443.png", "Bayern de Munique": "https://r2.thesportsdb.com/images/media/team/badge/01ogkh1716960412.png", "PSG": "https://static.challengeplace.com/2021/4/5/7/competitor/21b2576e-6426-44e4-90fe-a19b3c0a7c76.jpg", "Inter de Milão": "https://r2.thesportsdb.com/images/media/team/badge/ryhu6d1617113103.png", "Milan": "https://r2.thesportsdb.com/images/media/team/badge/31vu4p1705226276.png", "Juventus": "https://r2.thesportsdb.com/images/media/team/badge/uxf0gr1742983727.png", "Borussia Dortmund": "https://r2.thesportsdb.com/images/media/team/badge/tqo8ge1716960353.png", "Atlético de Madrid": "https://r2.thesportsdb.com/images/media/team/badge/0ulh3q1719984315.png", "Benfica": "https://r2.thesportsdb.com/images/media/team/badge/s5kxf01794325225.png", "Porto": "https://r2.thesportsdb.com/images/media/team/badge/xu47rb1628855600.png", "Sporting": "https://r2.thesportsdb.com/images/media/team/badge/5hiuk71783137875.png", "Ajax": "https://r2.thesportsdb.com/images/media/team/badge/zg9tii1755495289.png", "Napoli": "https://r2.thesportsdb.com/images/media/team/badge/l8qyxv1742982541.png", "Roma": "https://r2.thesportsdb.com/images/media/team/badge/jwro2s1760820674.png", "Bayer Leverkusen": "https://r2.thesportsdb.com/images/media/team/badge/3x9k851726760113.png", "RB Leipzig": "https://r2.thesportsdb.com/images/media/team/badge/zjgapo1594244951.png", "Monaco": "https://r2.thesportsdb.com/images/media/team/badge/exjf5l1678808044.png", "Galatasaray": "https://r2.thesportsdb.com/images/media/team/badge/io7jk21767941298.png", "Fenerbahçe": "https://r2.thesportsdb.com/images/media/team/badge/twxxvs1448199691.png"}, "inglaterra": {"Manchester City": "https://r2.thesportsdb.com/images/media/team/badge/vwpvry1467462651.png", "Liverpool": "https://r2.thesportsdb.com/images/media/team/badge/kfaher1737969724.png", "Arsenal": "https://r2.thesportsdb.com/images/media/team/badge/uyhbfe1612467038.png", "Chelsea": "https://r2.thesportsdb.com/images/media/team/badge/pbf4ul1782638263.png", "Manchester United": "https://r2.thesportsdb.com/images/media/team/badge/xzqdr11517660252.png", "Tottenham": "https://r2.thesportsdb.com/images/media/team/badge/dfyfhl1604094109.png", "Newcastle": "https://r2.thesportsdb.com/images/media/team/badge/kwaz8w1793219401.png", "Aston Villa": "https://r2.thesportsdb.com/images/media/team/badge/uwzw561787679026.png", "West Ham": "https://r2.thesportsdb.com/images/media/team/badge/yutyxs1467459956.png", "Brighton": "https://r2.thesportsdb.com/images/media/team/badge/ywypts1448810904.png", "Everton": "https://r2.thesportsdb.com/images/media/team/badge/eqayrf1523184794.png", "Leicester City": "https://r2.thesportsdb.com/images/media/team/badge/xtxwtu1448813356.png", "Leeds United": "https://r2.thesportsdb.com/images/media/team/badge/jcgrml1756649030.png", "Wolverhampton": "https://r2.thesportsdb.com/images/media/team/badge/u9qr031621593327.png", "Fulham": "https://r2.thesportsdb.com/images/media/team/badge/xwwvyt1448811086.png", "Crystal Palace": "https://r2.thesportsdb.com/images/media/team/badge/ia6i3m1656014992.png", "Brentford": "https://r2.thesportsdb.com/images/media/team/badge/grv1aw1546453779.png", "Nottingham Forest": "https://r2.thesportsdb.com/images/media/team/badge/1i2kvh1719918076.png", "Bournemouth": "https://r2.thesportsdb.com/images/media/team/badge/y08nak1534071116.png", "Sunderland": "https://r2.thesportsdb.com/images/media/team/badge/tprtus1448813498.png"}};
const CATEGORY_NAMES = { brasileirao: "Brasileirão", america: "América", europa: "Europa", inglaterra: "Inglaterra" };
const POS_OPTIONS = { GOL: ["GOL"], DEF: ["ZAG", "LE", "LD"], MEI: ["MEI", "VOL", "ME", "MD"], ATA: ["ATA", "PE", "PD"] };
const maxBid = (p, pos) => (needs(p, pos) ? p.money - (teamSize(p) - p.squad.length - 1) : 0);
const score = (p) => p.squad.reduce((s, i) => s + PLAYERS[i].ovr, 0);
function simulate(players) {
  const [a, b] = [...players].sort((x, y) => score(y) - score(x)); if (!b) return null;
  let seed = score(a) * 31 + score(b) * 17 + a.squad.length + 7;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const avg = (p) => score(p) / Math.max(1, p.squad.length);
  const goals = [];
  for (let min = 5; min <= 90; min += 5) {
    const pa = 0.09 + (avg(a) - avg(b)) * 0.012, pb = 0.09 + (avg(b) - avg(a)) * 0.012;
    if (rnd() < pa) { const sc = a.squad.map((i) => PLAYERS[i]).filter((x) => x.pos !== "GOL");
      goals.push({ min, team: a.team, scorer: sc[Math.floor(rnd() * sc.length)]?.name || a.team }); }
    else if (rnd() < pb) { const sc = b.squad.map((i) => PLAYERS[i]).filter((x) => x.pos !== "GOL");
      goals.push({ min, team: b.team, scorer: sc[Math.floor(rnd() * sc.length)]?.name || b.team }); }
  }
  const ga = goals.filter((g) => g.team === a.team).length, gb = goals.filter((g) => g.team === b.team).length;
  let pens = null;
  if (ga === gb) { let x = 0, y = 0; for (let i = 0; i < 5; i++) { if (rnd() < 0.75) x++; if (rnd() < 0.75) y++; } if (x === y) x++; pens = [x, y]; }
  return { a, b, ga, gb, goals, pens, champion: ga > gb || (pens && pens[0] > pens[1]) ? a : b };
}

const SLOT_LABELS = {
  GOL: { 1: ["GOL"] },
  DEF: { 1: ["ZAG"], 2: ["ZAG", "ZAG"], 3: ["ZAG", "ZAG", "ZAG"], 4: ["LE", "ZAG", "ZAG", "LD"], 5: ["LE", "ZAG", "ZAG", "ZAG", "LD"] },
  MEI: { 1: ["MEI"], 2: ["VOL", "MEI"], 3: ["ME", "MEI", "MD"], 4: ["ME", "VOL", "VOL", "MD"], 5: ["ME", "VOL", "MEI", "VOL", "MD"] },
  ATA: { 1: ["ATA"], 2: ["ATA", "ATA"], 3: ["PE", "ATA", "PD"] },
};
const slotKey = (pos, k) => pos + ":" + k;
function Pitch({ p, onSlotClick, clickablePos }) {
  const rows = ["ATA", "MEI", "DEF", "GOL"];
  const placed = {};
  const used = new Set();
  rows.forEach((pos) => {
    const labels = SLOT_LABELS[pos][FORM[p.formation][pos]] || [];
    labels.forEach((label, k) => {
      const idx = p.squad.find((i) => !used.has(i) && p.slots?.[i] === slotKey(pos, k));
      if (idx !== undefined) { placed[slotKey(pos, k)] = idx; used.add(idx); }
    });
  });
  rows.forEach((pos) => {
    const labels = SLOT_LABELS[pos][FORM[p.formation][pos]] || [];
    labels.forEach((label, k) => {
      if (placed[slotKey(pos, k)] !== undefined) return;
      const idx = p.squad.find((i) => !used.has(i) && PLAYERS[i].pos === pos && !(p.slots?.[i] || "").includes(":"));
      if (idx !== undefined) { placed[slotKey(pos, k)] = idx; used.add(idx); }
    });
  });
  return (
    <div style={{ background: "#0b6b35", borderRadius: 14, padding: 12, color: "#fff", minHeight: 340, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 10, border: "2px solid rgba(255,255,255,.55)", borderRadius: 10, pointerEvents: "none" }} />
      <div style={{ position: "absolute", left: "12%", right: "12%", top: "50%", height: 2, background: "rgba(255,255,255,.35)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", left: "50%", top: "50%", width: 74, height: 74, border: "2px solid rgba(255,255,255,.35)", borderRadius: "50%", transform: "translate(-50%,-50%)", pointerEvents: "none" }} />
      {rows.map((pos) => {
        const labels = SLOT_LABELS[pos][FORM[p.formation][pos]] || [];
        return (
        <div key={pos} style={{ display: "flex", justifyContent: "space-around", alignItems: "flex-start", minHeight: 78, position: "relative" }}>
          {labels.map((label, k) => {
            const idx = placed[slotKey(pos, k)];
            const pl = idx !== undefined ? PLAYERS[idx] : null;
            const clickable = !pl && onSlotClick && clickablePos === pos;
            return (
              <div key={k} onClick={clickable ? () => onSlotClick(slotKey(pos, k), label) : undefined}
                title={clickable ? "Colocar aqui: " + label : label}
                style={{ textAlign: "center", width: 76, cursor: clickable ? "pointer" : "default" }}>
                {pl ? <img src={pl.img} alt={pl.name} referrerPolicy="no-referrer" style={{ width: 54, height: 54, borderRadius: "50%", objectFit: "cover", background: "#fff", border: "3px solid #ffd400" }} />
                    : <div style={{ width: 54, height: 54, borderRadius: "50%", background: clickable ? "#ffd400" : "rgba(255,255,255,.25)", color: clickable ? "#111827" : "#fff", border: clickable ? "3px solid #fff" : "2px dashed #fff", margin: "auto", lineHeight: "54px", fontWeight: 900, boxShadow: clickable ? "0 0 0 4px rgba(255,212,0,.45)" : "none" }}>{label}</div>}
                <div style={{ fontSize: 11, fontWeight: 700, textShadow: "0 1px 2px rgba(0,0,0,.6)", lineHeight: 1.15 }}>{pl ? `${pl.name} ${pl.ovr} · ${label}` : clickable ? "clique: " + label : label}</div>
              </div>); })}
        </div>); })}
    </div>); }

function ParticleCanvas() {
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mql.matches);
    const handler = (e) => { setReducedMotion(mql.matches); };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);
  return reducedMotion ? null : (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      <CanvasParticles />
    </div>
  );
}

function CanvasParticles() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    const ctx = canvas.getContext("2d");
    const maxParticles = window.innerWidth < 768 ? 30 : 50;
    const particles = [];
    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 0.5,
        color: Math.random() > 0.5 ? "#00d4ff" : "#00ff88",
        alpha: 0.6 + Math.random() * 0.4,
      });
    }
    let animId = 0;
    const animate = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha > 0 ? `, ${p.alpha}` : ""}`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate(0);
    return () => cancelAnimationFrame(animId);
  }, [canvasRef]);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.position = "fixed";
      canvas.style.top = 0;
      canvas.style.left = 0;
      canvas.style.pointerEvents = "none";
      canvas.style.zIndex = 0;
    }
  }, []);
  return <canvas ref={canvasRef} />;
}

export default function Home() {
  const [coach, setCoach] = useState("");
  const [team, setTeam] = useState("");
  const [formation, setFormation] = useState("4-3-3");
  const [categoria, setCategoria] = useState("brasileirao");
  const [timeFavorito, setTimeFavorito] = useState("Internacional");
  const [marketTarget, setMarketTarget] = useState(null);
  const [marketSwap, setMarketSwap] = useState(null);
  const [marketMoney, setMarketMoney] = useState(0);
  const [overallHidden, setOverallHidden] = useState(false);
  const [postura, setPostura] = useState("Equilibrado");
  const [estilo, setEstilo] = useState("Equilibrado");
  const [chatText, setChatText] = useState("");
  const [darkMode, setDarkMode] = useState(() => {
  if (typeof window === "undefined") return false;
  const saved = localStorage.getItem("leilao100-theme");
  return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
});

useEffect(() => {
  const root = document.documentElement;
  if (darkMode) {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  localStorage.setItem("leilao100-theme", darkMode ? "dark" : "light");
}, [darkMode]);

function toggleDarkMode() {
  setDarkMode((prev) => !prev);
}

useEffect(() => {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", darkMode ? "#0a0a0f" : "#ffffff");
  }
}, [darkMode]);
  const [catalogQ, setCatalogQ] = useState("");
  const [teamSizeChoice, setTeamSizeChoice] = useState(11);
  const [cookiesOk, setCookiesOk] = useState(true);
  useEffect(() => {
    const tilt = (e) => { const card = e.target.closest?.(".carta-hover"); document.querySelectorAll(".carta-hover").forEach((c) => { if (c !== card) c.style.transform = ""; });
      if (!card) return; const r = card.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5; const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 38}deg) rotateX(${-y * 38}deg) translateY(-6px) scale(1.04)`; };
    window.addEventListener("pointermove", tilt); return () => window.removeEventListener("pointermove", tilt);
  }, []);
  useEffect(() => { setCookiesOk(localStorage.getItem("leilao100-cookies") === "aceito"); }, []);
  const [penResult, setPenResult] = useState("");
  const [penScore, setPenScore] = useState([0, 0]);
  const [penRound, setPenRound] = useState(0);
  const [joinCode, setJoinCode] = useState("");
  const [roomName, setRoomName] = useState("");
  const [roomVisibility, setRoomVisibility] = useState("publica");
  const [roomPassword, setRoomPassword] = useState("");
  const [joinPassword, setJoinPassword] = useState("");
  const [maxPlayers, setMaxPlayers] = useState(8);
  const [publicRooms, setPublicRooms] = useState([]);
  const [marketOppId, setMarketOppId] = useState(null);
  const [msg, setMsg] = useState("");
  const [spectating, setSpectating] = useState(false);
  const spectatingRef = useRef(false);
  const [screen, setScreen] = useState("landing");
  const [account, setAccount] = useState(null);
  const [whatsapp, setWhatsapp] = useState("");
  const [whatsappOk, setWhatsappOk] = useState(false);
  useEffect(() => { try { const a = JSON.parse(localStorage.getItem("leilao100-conta") || "null");
    if (a) { setAccount(a); setCoach(a.coach || ""); setTeam(a.team || ""); setFormation(a.formation || "4-3-3"); setWhatsapp(a.whatsapp || ""); setWhatsappOk(!!a.whatsappOk); } } catch {} }, []);
  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return;
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    let token = hash.get("access_token");
    const refresh = hash.get("refresh_token");
    if (token) {
      try { localStorage.setItem("leilao100-sessao", JSON.stringify({ access_token: token, refresh_token: refresh || "" })); } catch {}
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } else {
      try { token = JSON.parse(localStorage.getItem("leilao100-sessao") || "null")?.access_token || null; } catch {}
    }
    if (!token) return;
    const fromHash = !!hash.get("access_token");
    fetch(url + "/auth/v1/user", { headers: { apikey: key, Authorization: "Bearer " + token } })
      .then((r) => (r.ok ? r.json() : null)).then((u) => {
        if (!u) { try { localStorage.removeItem("leilao100-sessao"); } catch {} return; }
        let saved = null; try { saved = JSON.parse(localStorage.getItem("leilao100-conta") || "null"); } catch {}
        const meta = u.user_metadata || {};
        const identity = (u.identities || []).find((i) => i.provider === "google")?.identity_data || {};
        const name = meta.full_name || meta.name || identity.full_name || identity.name || (u.email || "").split("@")[0] || "Técnico";
        const avatar = meta.avatar_url || meta.picture || identity.avatar_url || identity.picture || saved?.avatar || "";
        const a = { coach: saved?.coach || name, team: saved?.team || "Meu Time", formation: saved?.formation || "4-3-3",
          whatsapp: saved?.whatsapp || "", whatsappOk: !!saved?.whatsappOk, google: true,
          googleName: name, email: u.email || saved?.email || "", avatar };
        localStorage.setItem("leilao100-conta", JSON.stringify(a)); setAccount(a);
        setCoach(a.coach); setTeam(a.team); setFormation(a.formation);
        if (fromHash) setMsg("Você entrou com Google, " + a.coach + ". Conta conectada: agora já pode criar sala.");
      }).catch(() => {}); }, []);
  async function saveAccount() { const zap = whatsapp.replace(/\D/g, "");
    if (zap && !whatsappOk) { setMsg("Para salvar o WhatsApp, marque a caixinha autorizando o contato. Ou apague o número e salve sem ele."); return; }
    if (zap && zap.length < 10) { setMsg("Confira o WhatsApp: parece faltar número. Use DDD + número."); return; }
    const a = { ...(account || {}), coach: coach.trim() || "Técnico", team: team.trim() || "Meu Time", formation, whatsapp: whatsappOk ? zap : "", whatsappOk };
    localStorage.setItem("leilao100-conta", JSON.stringify(a)); setAccount(a);
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (url && key) { try {
      const r = await fetch(url + "/rest/v1/contas", { method: "POST",
        headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates" },
        body: JSON.stringify({ nick: a.coach.toLowerCase(), tecnico: a.coach, time: a.team, formacao: a.formation, whatsapp: a.whatsapp || null }) });
      setMsg(r.ok ? "Conta salva no banco de dados. Seu nome fica guardado." : "Conta salva neste aparelho. O banco não respondeu agora.");
    } catch { setMsg("Conta salva neste aparelho. O banco não respondeu agora."); } }
    else setMsg("Conta salva neste aparelho. Seu nome de técnico, time e formação ficam guardados."); }
  function loginGoogle() { const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!url) { setMsg("Login com Google ainda não está ligado."); return; }
    window.location.href = url + "/auth/v1/authorize?provider=google&redirect_to=" + encodeURIComponent(window.location.origin); }
  function logoutAccount() { localStorage.removeItem("leilao100-conta"); localStorage.removeItem("leilao100-sessao"); setAccount(null); setCoach(""); setTeam(""); setMsg("Você saiu da conta neste aparelho."); }
  const [musicOn, setMusicOn] = useState(false);
  const [auctionSecs, setAuctionSecs] = useState(10);
  const [scrollY, setScrollY] = useState(0);
  const musicRef = useRef(null);
  function toggleMusic() {
    if (musicRef.current) { musicRef.current.pause(); musicRef.current = null; setMusicOn(false); return; }
    const audio = new Audio("/hino-leilao.mp3"); audio.loop = true; audio.volume = 0.55;
    audio.play().catch(() => {});
    musicRef.current = audio; setMusicOn(true); }
  useEffect(() => { const start = () => { if (!musicRef.current) toggleMusic(); window.removeEventListener("pointerdown", start); };
    window.addEventListener("pointerdown", start);
    const f = () => setScrollY(window.scrollY); window.addEventListener("scroll", f, { passive: true });
    return () => { window.removeEventListener("pointerdown", start); window.removeEventListener("scroll", f); }; }, []);
  const Logo = () => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <img src="/cabra-goat.webp" alt="Cabra GOAT, logo do Leilão dos 100" style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 12 }} />
      <span style={{ letterSpacing: -0.5 }}>Leilão <span style={{ color: "#71717a" }}>dos 100</span></span>
    </span>);
  const ui = {
    card: { background: "#ffffff", color: "#09090b", border: "1px solid #e4e4e7", borderRadius: 12, padding: 20, margin: "14px 0", boxShadow: "0 1px 2px rgba(0,0,0,.05)" },
    btnPrimary: { background: "#14231a", color: "#fafafa", border: "1px solid #14231a", borderRadius: 8, padding: "10px 18px", fontWeight: 600, fontSize: 15, cursor: "pointer" },
    btnPrimaryHover: { background: "#0b6b35" },
    btnSecondary: { background: "#ffffff", color: "#09090b", border: "1px solid #e4e4e7", borderRadius: 8, padding: "9px 16px", fontWeight: 600, fontSize: 14, cursor: "pointer" },
    btnDestructive: { background: "#d93636", color: "#fff", border: "1px solid #d93636", borderRadius: 8, padding: "9px 16px", fontWeight: 600, fontSize: 14, cursor: "pointer" },
    muted: { color: "#71717a" },
    input: { width: "100%", padding: "10px 12px", border: "1px solid #e4e4e7", borderRadius: 8, fontSize: 16, boxSizing: "border-box", background: "#ffffff", color: "#09090b", outlineColor: "#a1a1aa" },
    btn: { background: "#14231a", color: "#fafafa", border: "1px solid #14231a", borderRadius: 8, padding: "11px 18px", fontWeight: 600, fontSize: 15, cursor: "pointer", margin: "6px 4px 0 0", boxShadow: "0 1px 2px rgba(0,0,0,.06)" },
    btnGhost: { background: "#ffffff", color: "#09090b", border: "1px solid #e4e4e7", borderRadius: 8, padding: "11px 18px", fontWeight: 600, fontSize: 15, cursor: "pointer", margin: "6px 4px 0 0", boxShadow: "0 1px 2px rgba(0,0,0,.06)" },
    selected: { background: "#f4f4f5", border: "2px solid #14231a" },
    code: { fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace", letterSpacing: 6, fontWeight: 900, color: "#0b6b35" },
  };

  const AccountBadge = () => account ? (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: "auto" }} title={account.email || account.coach}>
      {account.avatar
        ? <img src={account.avatar} alt={"Foto da conta de " + (account.googleName || account.coach)} referrerPolicy="no-referrer"
            style={{ width: 38, height: 38, borderRadius: "50%", objectFit: "cover", border: "1px solid #e4e4e7", background: "#f4f4f5" }} />
        : <span aria-hidden="true" style={{ width: 38, height: 38, borderRadius: "50%", background: "#09090b", color: "#fafafa", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16 }}>{(account.googleName || account.coach || "T").trim().charAt(0).toUpperCase()}</span>}
      <span style={{ lineHeight: 1.2, textAlign: "left" }}>
        <span style={{ display: "block", fontWeight: 600, fontSize: 14, maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{account.googleName || account.coach}</span>
        <span style={{ display: "block", fontSize: 12, color: "#71717a" }}>{account.google ? "Conta Google conectada" : "Conta conectada"}</span>
      </span>
      <button onClick={logoutAccount} style={{ ...ui.btnSecondary, padding: "7px 12px", fontSize: 13 }}>Sair</button>
    </div>
  ) : (
    <div style={{ marginLeft: "auto" }}>
      <button onClick={loginGoogle} style={ui.btnSecondary}>Entrar com Google</button>
    </div>
  );

  const [state, setState] = useState(null);
  const [, setTick] = useState(0);
  const peerRef = useRef(null);
  const connRef = useRef(null);
  const connsRef = useRef([]);
  const roomPasswordRef = useRef("");
  const lastSeenRef = useRef({});
  const isHostRef = useRef(false);
  const myIdRef = useRef(null);
  const stateRef = useRef(null);
  stateRef.current = state;
  const pendingOfferRef = useRef(false);
  useEffect(() => {
    const mine = (state?.offers || []).some((o) => o.fromId === myIdRef.current);
    if (mine) { pendingOfferRef.current = true; return; }
    const log = state?.log || "";
    const resolvedLog = log.startsWith("Mercado:") && !log.includes("fez uma proposta");
    if ((pendingOfferRef.current || resolvedLog) && msg.startsWith("Proposta enviada")) {
      pendingOfferRef.current = false; setMsg("");
    }
    if (state && state.phase !== "market") pendingOfferRef.current = false;
  }, [state, msg]);

  const setup = () => ({ coach: coach.trim() || "Técnico", team: team.trim() || "Meu Time", formation });
  const broadcast = (s) => { if (channelRef.current) channelRef.current.send({ t: "state", state: s }); };
  const supa = () => { const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    return url && key ? { url, headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" } } : null; };
  const channelRef = useRef(null);
  function openChannel(code, onMessage) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return null;
    const wsUrl = url.replace("https://", "wss://") + "/realtime/v1/websocket?apikey=" + encodeURIComponent(key) + "&vsn=1.0.0";
    const topic = "realtime:leilao-" + code;
    let ref = 0, joined = false;
    const queue = [];
    const sendRaw = (obj) => { if (ws.readyState === 1) ws.send(JSON.stringify(obj)); };
    const api = {
      open: false,
      send: (payload) => {
        const msg = { topic, event: "broadcast", payload: { type: "broadcast", event: "msg", payload }, ref: String(++ref) };
        if (joined) sendRaw(msg); else queue.push(msg);
      },
      close: () => { try { ws.close(); } catch {} },
    };
    ws.onopen = () => sendRaw({ topic, event: "phx_join", payload: { config: { broadcast: { self: false } } }, ref: String(++ref) });
    ws.onmessage = (ev) => {
      let m; try { m = JSON.parse(ev.data); } catch { return; }
      if (m.event === "phx_reply" && m.payload?.status === "ok" && !joined) {
        joined = true; api.open = true;
        queue.splice(0).forEach(sendRaw);
        if (api.onJoin) api.onJoin();
      }
      if (m.event === "broadcast" && m.payload?.event === "msg") onMessage(m.payload.payload);
    };
    const hb = setInterval(() => sendRaw({ topic: "phoenix", event: "heartbeat", payload: {}, ref: String(++ref) }), 25000);
    ws.onclose = () => { api.open = false; clearInterval(hb); };
    channelRef.current = api;
    return api;
  }
  function updateMySetup(partial) {
    if (spectatingRef.current) return;
    const st = stateRef.current; if (!st) return;
    if (isHostRef.current) {
      const meP = st.players.find((x) => x.id === myIdRef.current);
      if (meP) Object.assign(meP, partial);
      update(st);
    } else {
      const meP = st.players.find((x) => x.id === myIdRef.current);
      if (meP) Object.assign(meP, partial);
      setState({ ...st });
      connRef.current?.send({ t: "setup", id: myIdRef.current, ...partial });
    }
  }
  async function publishRoom(code, playersCount) {
    const db = supa(); if (!db) return;
    try { await fetch(db.url + "/rest/v1/salas", { method: "POST",
      headers: { ...db.headers, Prefer: "resolution=merge-duplicates" },
      body: JSON.stringify({ codigo: code, nome: roomName.trim() || ("Sala do " + (coach.trim() || "Técnico")), publica: roomVisibility === "publica",
        jogadores: playersCount, max_jogadores: maxPlayers, categoria, atualizado_em: new Date().toISOString() }) }); } catch {}
  }
  async function removeRoom(code) {
    const db = supa(); if (!db || !code || code === "SOLO") return;
    try { await fetch(db.url + "/rest/v1/salas?codigo=eq." + encodeURIComponent(code), { method: "DELETE", headers: db.headers }); } catch {}
  }
  async function refreshRooms() {
    const db = supa(); if (!db) { setMsg("Hub de salas ainda não está ligado."); return; }
    try {
      const since = new Date(Date.now() - 2 * 60 * 1000).toISOString();
      const r = await fetch(db.url + "/rest/v1/salas?select=*&atualizado_em=gte." + encodeURIComponent(since) + "&order=atualizado_em.desc&limit=30", { headers: db.headers });
      if (r.ok) setPublicRooms(await r.json()); else setMsg("Não consegui carregar o hub de salas agora.");
    } catch { setMsg("Não consegui carregar o hub de salas agora."); }
  }
  useEffect(() => { refreshRooms(); const t = setInterval(refreshRooms, 20000); return () => clearInterval(t); }, []);
  useEffect(() => {
    const t = setInterval(() => { const s = stateRef.current;
      if (isHostRef.current && s && s.phase === "lobby" && s.code && s.code !== "SOLO") publishRoom(s.code, s.players.length); }, 30000);
    return () => clearInterval(t);
  }, [roomName, roomVisibility, maxPlayers, categoria, coach]);
  useEffect(() => {
    const t = setInterval(() => {
      const st = stateRef.current; if (!st || st.code === "SOLO") return;
      if (isHostRef.current) {
        const now = Date.now();
        const gone = st.players.filter((x) => x.id !== "host" && !x.bot && lastSeenRef.current[x.id] && now - lastSeenRef.current[x.id] > 20000);
        if (gone.length) {
          gone.forEach((x) => {
            delete lastSeenRef.current[x.id];
            if (st.auction && st.auction.leader === x.id) { st.auction.leader = null; st.auction.bid = 0; }
            if (st.choice && st.choice.playerId === x.id) { st.choice = null; if (st.phase === "choose") { st.phase = "auction"; nextPlayer(st); } }
          });
          st.notice = gone.map((x) => x.coach + " (" + x.team + ")").join(", ") + " saiu da sala.";
          st.chat = [...(st.chat || []), { from: "Sala", text: st.notice }].slice(-30);
          st.players = st.players.filter((x) => !gone.includes(x));
          publishRoom(st.code, st.players.length);
          update(st);
        }
      } else if (connRef.current && !spectatingRef.current) connRef.current.send({ t: "ping", id: myIdRef.current });
    }, 5000);
    const bye = () => { const st = stateRef.current; if (!st || st.code === "SOLO") return;
      if (isHostRef.current) { channelRef.current?.send({ t: "host-leave" }); removeRoom(st.code); }
      else if (!spectatingRef.current) connRef.current?.send({ t: "leave", id: myIdRef.current }); };
    window.addEventListener("pagehide", bye);
    window.addEventListener("beforeunload", bye);
    return () => { clearInterval(t); window.removeEventListener("pagehide", bye); window.removeEventListener("beforeunload", bye); };
  }, []);
  const update = (s) => { setState({ ...s }); if (isHostRef.current) broadcast(s); };

  function nextPlayer(s) {
    s.auction = null;
    while (s.queue.length) {
      const idx = s.queue.shift(), pl = PLAYERS[idx];
      if (s.players.some((p) => needs(p, pl.pos) && maxBid(p, pl.pos) >= 1)) {
        s.auction = { idx, bid: 0, leader: null, ends: Date.now() + auctionSecs * 1000, passed: [], botWants: Math.random() < (pl.ovr >= 84 ? 0.9 : pl.ovr >= 81 ? 0.65 : pl.ovr >= 78 ? 0.4 : 0.18) };
        s.log = "Novo jogador no leilão!";
        return;
      }
    }
    const used = new Set(s.players.flatMap((x) => x.squad));
    let filled = 0;
    s.players.forEach((p) => {
      ["GOL", "DEF", "MEI", "ATA"].forEach((pos) => {
        while (needs(p, pos)) {
          const opts = shuffle(PLAYERS.map((pl, i) => i).filter((i) =>
            (PLAYERS[i].pool || "brasileirao") === (s.categoria || "brasileirao") &&
            PLAYERS[i].pos === pos && !used.has(i)));
          if (!opts.length) return;
          const idx = opts[0]; used.add(idx); p.squad.push(idx); filled++;
          const labels = POS_OPTIONS[pos];
          const taken = new Set(Object.values(p.slots || {}));
          const label = labels.find((l) => !taken.has(l)) || labels[0];
          const slotIdx = labels.indexOf(label);
          p.slots = { ...(p.slots || {}), [idx]: pos + ":" + slotIdx };
          p.slotLabels = { ...(p.slotLabels || {}), [idx]: label };
        }
      });
    });
    if (filled) s.log = "Acabaram os 40 do leilão: os times que não fecharam foram completados com jogadores aleatórios da categoria.";
    s.phase = "market";
  }
  function closeAuction(s) {
    const a = s.auction; if (!a) return;
    const pl = PLAYERS[a.idx];
    if (a.leader) {
      const p = s.players.find((x) => x.id === a.leader);
      p.money -= a.bid; p.squad.push(a.idx);
      s.log = `🔨 ${pl.name} é do ${p.team} por ${a.bid} pila!`;
      if (!p.bot && POS_OPTIONS[pl.pos].length > 1) { s.phase = "choose"; s.choice = { playerId: p.id, idx: a.idx }; s.auction = null; return; }
    } else s.log = `Ninguém quis ${pl.name}. Ele saiu do leilão.`;
    s.auction = null;
    if (s.players.every((p) => p.squad.length >= teamSize(p))) s.phase = "market";
    else setTimeout(() => { const cur = stateRef.current; if (cur && cur.phase === "auction") { nextPlayer(cur); update(cur); } }, 1800);
  }
  function applyBid(s, id, amount) {
    const a = s.auction; if (!a) return;
    const p = s.players.find((x) => x.id === id), pl = PLAYERS[a.idx];
    if (!p || a.leader === id || amount <= a.bid || amount > maxBid(p, pl.pos)) return;
    if (p.squad.length >= teamSize(p) || !needs(p, pl.pos)) return;
    a.bid = amount; a.leader = id; a.passed = a.passed.filter((x) => x !== id);
    a.ends = Math.max(a.ends, Date.now() + 3000);
    s.log = `${p.team} deu ${amount} pila em ${pl.name}!`;
    const active = s.players.filter((x) => needs(x, pl.pos));
    if (active.every((x) => x.id === a.leader || a.passed.includes(x.id))) closeAuction(s);
  }
  function applyPass(s, id) {
    const a = s.auction; if (!a || a.leader === id) return;
    if (!a.passed.includes(id)) a.passed.push(id);
    const active = s.players.filter((p) => needs(p, PLAYERS[a.idx].pos));
    if (active.every((p) => p.id === a.leader || a.passed.includes(p.id))) closeAuction(s);
  }
  function queue40(s) {
    const pool = PLAYERS.map((p, i) => i).filter((i) => (PLAYERS[i].pool || "brasileirao") === (s.categoria || "brasileirao"));
    const quotas = { GOL: 4, DEF: 14, MEI: 12, ATA: 10 };
    let q = [];
    Object.entries(quotas).forEach(([pos, n]) => {
      q = q.concat(shuffle(pool.filter((i) => PLAYERS[i].pos === pos)).slice(0, n));
    });
    if (q.length < 40) q = q.concat(shuffle(pool.filter((i) => !q.includes(i))).slice(0, 40 - q.length));
    return shuffle(q).slice(0, 40);
  }
  function hostStart(s) {
    removeRoom(s.code);
    const leader = s.players.find((x) => x.id === "host") || s.players[0];
    const size = leader ? teamSize(leader) : 11;
    s.players.forEach((x) => { if (teamSize(x) !== size) x.formation = size === 5 ? "2-1-1 (time de 5)" : "4-3-3"; });
    s.queue = queue40(s);
    s.phase = "starting"; s.startsAt = Date.now() + 5000; s.log = "O leilão já vai começar..."; update(s);
    setTimeout(() => { const cur = stateRef.current; if (!cur || cur.phase !== "starting") return; cur.phase = "auction"; cur.log = ""; nextPlayer(cur); update(cur); }, 5000);
    return;
    s.phase = "auction";
    s.queue = queue40(s);
    nextPlayer(s);
    update(s);
  }

  useEffect(() => {
    const t = setInterval(() => {
      setTick((x) => x + 1);
      const s = stateRef.current;
      if (!isHostRef.current || !s || s.phase !== "auction") return;
      const a = s.auction;
      if (a) {
        const bot = s.players.find((p) => p.bot), pl = PLAYERS[a.idx];
        if (bot && a.botWants && a.leader !== "bot" && needs(bot, pl.pos) && Math.random() < 0.8) {
          const value = Math.max(1, Math.round(basePrice(pl) * 0.85) + Math.floor(Math.random() * 5) - 2);
          const amt = Math.min(maxBid(bot, pl.pos), Math.max(a.bid + 1, Math.min(value, a.bid + 1 + Math.floor(Math.random() * 4))));
          if (amt > a.bid && amt <= value + 3) applyBid(s, "bot", amt); else applyPass(s, "bot");
        }
        if (s.auction && Date.now() >= s.auction.ends) closeAuction(s);
        update(s);
      }
    }, 500);
    return () => clearInterval(t);
  }, []);

  async function createRoom() {
    if (!account) return setMsg("Para criar uma sala, você precisa criar uma conta ou entrar com Google aqui em cima. Sem conta, você ainda pode entrar numa sala existente ou jogar contra o computador.");
    if (roomVisibility === "privada" && roomPassword.trim().length < 3)
      return setMsg("Sala privada precisa de uma senha com pelo menos 3 caracteres.");
    setMsg("Criando a sala…");
    const code = Array.from({ length: 5 }, () => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 31)]).join("");
    isHostRef.current = true; myIdRef.current = "host"; connsRef.current = [];
    roomPasswordRef.current = roomVisibility === "privada" ? roomPassword.trim() : "";
    const initial = { phase: "lobby", code, roomName: roomName.trim() || ("Sala do " + (coach.trim() || "Técnico")),
      publica: roomVisibility === "publica", maxPlayers,
      players: [{ id: "host", ...setup(), money: 100, squad: [] }], categoria, queue: [], auction: null, log: "", chat: [] };
    const ch = openChannel(code, (d) => {
      const st = stateRef.current; if (!st || !d) return;
      if (d.t === "join") {
        if (st.phase !== "lobby") { ch.send({ t: "reject", to: d.id, reason: "Essa sala já começou o leilão. Peça para criarem outra sala." }); return; }
        if (roomPasswordRef.current && String(d.password || "") !== roomPasswordRef.current) {
          ch.send({ t: "reject", to: d.id, reason: "Senha da sala errada. Confira a senha e tente entrar de novo." }); return; }
        if (!st.players.find((x) => x.id === d.id) && st.players.length >= (st.maxPlayers || 8)) {
          ch.send({ t: "reject", to: d.id, reason: "Essa sala já está cheia (" + (st.maxPlayers || 8) + " técnicos)." }); return; }
        if (!st.players.find((x) => x.id === d.id))
          st.players.push({ id: d.id, coach: d.coach, team: d.team, formation: d.formation, money: 100, squad: [] });
        lastSeenRef.current[d.id] = Date.now();
        publishRoom(st.code, st.players.length);
        update(st); return;
      }
      if (d.t === "watch") {
        if (st.publica === false) { ch.send({ t: "reject", to: d.id, reason: "Sala privada não tem espectador. Só salas públicas dá para assistir." }); return; }
        ch.send({ t: "state", state: st }); return;
      }
      if (d.t === "ping") { lastSeenRef.current[d.id] = Date.now(); return; }
      if (d.t === "leave") {
        const left = st.players.find((x) => x.id === d.id);
        if (left) { st.notice = left.coach + " (" + left.team + ") saiu da sala.";
          st.chat = [...(st.chat || []), { from: "Sala", text: st.notice }].slice(-30); }
        st.players = st.players.filter((x) => x.id !== d.id);
        delete lastSeenRef.current[d.id];
        if (st.auction && st.auction.leader === d.id) { st.auction.leader = null; st.auction.bid = 0; }
        if (st.choice && st.choice.playerId === d.id) { st.choice = null; if (st.phase === "choose") { st.phase = "auction"; nextPlayer(st); } }
        publishRoom(st.code, st.players.length);
        update(st); return;
      }
      if (d.t === "setup") { const gp = st.players.find((x) => x.id === d.id); if (!gp) return;
        if (gp) { if (d.team) gp.team = d.team; if (d.formation) gp.formation = d.formation; if (d.coach) gp.coach = d.coach; } update(st); return; }
      if (d.t === "bid") applyBid(st, d.id, d.amount);
      if (d.t === "chat" && st.players.some((x) => x.id === d.id)) st.chat = [...(st.chat || []), { from: d.from, text: String(d.text).slice(0, 120) }].slice(-30);
      if (d.t === "pass") applyPass(st, d.id);
      if (d.t === "choose" && st.choice && st.choice.playerId === d.id) {
        const gp = st.players.find((x) => x.id === d.id); gp.slots = gp.slots || {}; gp.slots[st.choice.idx] = d.slot || d.label;
        st.log = `${PLAYERS[st.choice.idx].name} vai jogar de ${d.label} no ${gp.team}.`; st.choice = null; st.phase = "auction";
        if (st.players.every((x) => x.squad.length >= teamSize(x))) st.phase = "market"; else nextPlayer(st);
      }
      if (d.t === "market-offer") marketOffer(st, d.fromId, d.toId, d.targetIdx, d.swapIdx, d.money);
      if (d.t === "market-answer") marketAnswer(st, d.offerId, d.accept);
      if (d.t === "final" && st.players.some((x) => x.id === d.id)) st.phase = "end";
      update(st);
    });
    if (!ch) return setMsg("Conexão das salas ainda não está ligada.");
    ch.onJoin = () => { setMsg(""); setState(initial); publishRoom(code, 1); };
    setTimeout(() => { if (!stateRef.current) setMsg("Não consegui criar a sala: a conexão não respondeu. Tenta criar de novo."); }, 10000);
  }
  async function joinRoom(codeArg, passwordArg) {
    const code = String(codeArg || joinCode).trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (code.length < 5) return setMsg("Digite o código de 5 letras da sala.");
    const password = passwordArg !== undefined ? passwordArg : joinPassword.trim();
    setMsg("Conectando na sala " + code + "…");
    spectatingRef.current = false; setSpectating(false);
    isHostRef.current = false;
    myIdRef.current = "guest-" + Math.random().toString(36).slice(2, 9);
    let settled = false, joinTimer = null;
    const ch = openChannel(code, (d) => {
      if (!d) return;
      if (d.t === "reject" && d.to === myIdRef.current) {
        settled = true; if (joinTimer) clearInterval(joinTimer);
        setMsg(d.reason || "Não consegui entrar nessa sala."); return;
      }
      if (d.t === "host-leave") { setState(null); setMsg("Quem criou a sala saiu, então a sala acabou. Crie outra sala ou entre em outra pelo hub."); return; }
      if (d.t === "state" && d.state) {
        if (!settled) { settled = true; if (joinTimer) clearInterval(joinTimer); setMsg(""); }
        setState(d.state);
      }
    });
    if (!ch) return setMsg("Conexão das salas ainda não está ligada.");
    connRef.current = ch;
    let tries = 0;
    const sendJoin = () => { tries++; ch.send({ t: "join", id: myIdRef.current, password, ...setup() }); };
    ch.onJoin = () => { sendJoin(); joinTimer = setInterval(() => { if (!settled && tries < 6) sendJoin(); }, 2500); };
    setTimeout(() => {
      if (!settled) { if (joinTimer) clearInterval(joinTimer);
        setMsg("Não consegui entrar na sala " + code + ": ninguém respondeu. Confira o código, peça para quem criou deixar a tela da sala aberta (sem atualizar a página) e toque em Entrar de novo. Se a sala for privada, confira também a senha."); }
    }, 16000);
  }
  async function watchRoom(codeArg) {
    const code = String(codeArg || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (code.length < 5) return setMsg("Código da sala inválido para assistir.");
    setMsg("Entrando como espectador na sala " + code + "…");
    spectatingRef.current = true; setSpectating(true);
    isHostRef.current = false;
    myIdRef.current = "spectator-" + Math.random().toString(36).slice(2, 9);
    let settled = false, watchTimer = null;
    const ch = openChannel(code, (d) => {
      if (!d) return;
      if (d.t === "reject" && d.to === myIdRef.current) {
        settled = true; if (watchTimer) clearInterval(watchTimer);
        spectatingRef.current = false; setSpectating(false);
        setMsg(d.reason || "Não consegui assistir a essa sala."); return;
      }
      if (d.t === "host-leave") { setState(null); spectatingRef.current = false; setSpectating(false);
        setMsg("Quem criou a sala saiu, então a sala acabou."); return; }
      if (d.t === "state" && d.state) {
        if (!settled) { settled = true; if (watchTimer) clearInterval(watchTimer); setMsg(""); }
        setState(d.state);
      }
    });
    if (!ch) { spectatingRef.current = false; setSpectating(false); return setMsg("Conexão das salas ainda não está ligada."); }
    connRef.current = ch;
    let tries = 0;
    const sendWatch = () => { tries++; ch.send({ t: "watch", id: myIdRef.current }); };
    ch.onJoin = () => { sendWatch(); watchTimer = setInterval(() => { if (!settled && tries < 6) sendWatch(); }, 2500); };
    setTimeout(() => {
      if (!settled) { if (watchTimer) clearInterval(watchTimer);
        spectatingRef.current = false; setSpectating(false);
        setMsg("Não consegui assistir à sala " + code + ": ninguém respondeu. Ela pode ter fechado ou já ter começado sem o anfitrião transmitir. Atualize o hub e tente de novo."); }
    }, 16000);
  }
  function solo() {
    spectatingRef.current = false; setSpectating(false);
    isHostRef.current = true; myIdRef.current = "host";
    const s = { phase: "lobby", code: "SOLO", players: [
      { id: "host", ...setup(), money: 100, squad: [] },
      { id: "bot", coach: "Computador", team: "Robô FC", formation: "4-3-3", money: 100, squad: [], bot: true },
    ], queue: [], auction: null, log: "", categoria };
    setState(s);
  }
  function bid(add) {
    if (spectatingRef.current) return;
    const s = stateRef.current, a = s.auction;
    const amount = a.bid + add;
    if (isHostRef.current) { applyBid(s, myIdRef.current, amount); update(s); }
    else connRef.current?.send({ t: "bid", id: myIdRef.current, amount });
  }
  function doSwap(s, fromId, toId, targetIdx, swapIdx, money) {
    const from = s.players.find((x) => x.id === fromId), to = s.players.find((x) => x.id === toId);
    if (!from || !to || !to.squad.includes(targetIdx) || !from.squad.includes(swapIdx)) return false;
    if (PLAYERS[targetIdx].pos !== PLAYERS[swapIdx].pos) return false;
    money = Math.max(0, Math.min(from.money, Number(money) || 0));
    const slotTo = (to.slots || {})[targetIdx], slotFrom = (from.slots || {})[swapIdx];
    to.squad = to.squad.filter((i) => i !== targetIdx); to.squad.push(swapIdx);
    from.squad = from.squad.filter((i) => i !== swapIdx); from.squad.push(targetIdx);
    to.slots = { ...(to.slots || {}) }; from.slots = { ...(from.slots || {}) };
    delete to.slots[targetIdx]; delete from.slots[swapIdx];
    if (slotTo) to.slots[swapIdx] = slotTo;
    if (slotFrom) from.slots[targetIdx] = slotFrom;
    from.money -= money; to.money += money;
    s.log = `Mercado: ${PLAYERS[targetIdx].name} veio para o ${from.team}, ${PLAYERS[swapIdx].name} foi para o ${to.team}` + (money ? ` + ${money} pila.` : ".");
    return true;
  }
  function marketOffer(s, fromId, toId, targetIdx, swapIdx, money) {
    const from = s.players.find((x) => x.id === fromId), to = s.players.find((x) => x.id === toId);
    if (!from || !to || s.phase !== "market") return;
    money = Math.max(0, Math.min(from.money, Number(money) || 0));
    if (to.bot) {
      const fair = Math.max(0, Math.round((PLAYERS[targetIdx].ovr - PLAYERS[swapIdx].ovr) * 1.2));
      if (money >= fair) doSwap(s, fromId, toId, targetIdx, swapIdx, money);
      else s.log = `Mercado: o ${to.team} recusou. Ele quer pelo menos ${fair} pila nessa troca.`;
      return;
    }
    s.offers = [...(s.offers || []).filter((o) => !(o.fromId === fromId && o.toId === toId)),
      { id: Date.now() + "-" + fromId, fromId, toId, targetIdx, swapIdx, money }];
    s.log = `Mercado: ${from.team} fez uma proposta para o ${to.team}: ${PLAYERS[swapIdx].name}` + (money ? ` + ${money} pila` : "") + ` por ${PLAYERS[targetIdx].name}.`;
  }
  function marketAnswer(s, offerId, accept) {
    const o = (s.offers || []).find((x) => x.id === offerId); if (!o) return;
    s.offers = s.offers.filter((x) => x.id !== offerId);
    const from = s.players.find((x) => x.id === o.fromId), to = s.players.find((x) => x.id === o.toId);
    if (accept) { if (!doSwap(s, o.fromId, o.toId, o.targetIdx, o.swapIdx, o.money))
      s.log = "Mercado: a troca não vale mais, algum jogador já mudou de time."; }
    else s.log = `Mercado: o ${to ? to.team : "time"} recusou a proposta do ${from ? from.team : "outro time"}.`;
  }
  function proposeMarket() {
    if (spectatingRef.current) return;
    const s = stateRef.current; if (!s || marketTarget === null || marketSwap === null) return;
    const opp = s.players.find((p) => p.id === marketOppId) || s.players.find((p) => p.id !== myIdRef.current);
    if (!opp) return;
    const money = Math.max(0, Number(marketMoney) || 0);
    if (isHostRef.current) { marketOffer(s, myIdRef.current, opp.id, marketTarget, marketSwap, money); update(s); }
    else connRef.current?.send({ t: "market-offer", fromId: myIdRef.current, toId: opp.id, targetIdx: marketTarget, swapIdx: marketSwap, money });
    setMsg(opp.bot ? "" : "Proposta enviada. Esperando o outro técnico aceitar ou recusar.");
  }
  function answerOffer(offerId, accept) {
    if (spectatingRef.current) return;
    const s = stateRef.current; if (!s) return;
    if (isHostRef.current) { marketAnswer(s, offerId, accept); update(s); }
    else connRef.current?.send({ t: "market-answer", offerId, accept });
  }
  function sendChat() {
    if (spectatingRef.current) return;
    const text = chatText.trim().slice(0, 120); if (!text) return;
    if (/https?:|www\.|\d{4,}/.test(text)) { setMsg("Chat sem links nem telefone."); return; }
    setChatText("");
    if (isHostRef.current) { const s = stateRef.current; s.chat = [...(s.chat || []), { from: coach || "Técnico", text }].slice(-30); update(s); }
    else connRef.current?.send({ t: "chat", id: myIdRef.current, from: coach || "Técnico", text });
  }
  function goFinal() {
    if (spectatingRef.current) return; const s = stateRef.current; if (!s) return;
    if (isHostRef.current) { s.phase = "end"; update(s); } else connRef.current?.send({ t: "final" }); }
  function choosePosition(slot, label) {
    if (spectatingRef.current) return;
    const s = stateRef.current; if (!s || !s.choice) return;
    if (isHostRef.current) {
      const p = s.players.find((x) => x.id === s.choice.playerId);
      p.slots = p.slots || {}; p.slots[s.choice.idx] = slot;
      s.log = `${PLAYERS[s.choice.idx].name} vai jogar de ${label} no ${p.team}.`;
      s.choice = null; s.phase = "auction";
      if (s.players.every((x) => x.squad.length >= teamSize(x))) s.phase = "market"; else nextPlayer(s);
      update(s);
    } else connRef.current?.send({ t: "choose", id: myIdRef.current, slot, label });
  }
  function pass() {
    if (spectatingRef.current) return;
    const s = stateRef.current;
    if (isHostRef.current) { applyPass(s, myIdRef.current); update(s); }
    else connRef.current?.send({ t: "pass", id: myIdRef.current });
  }

  const me = state?.players.find((p) => p.id === myIdRef.current);
  const a = state?.auction;
  const pl = a ? PLAYERS[a.idx] : null;
  const secs = a ? Math.max(0, Math.ceil((a.ends - Date.now()) / 1000)) : 0;
  const leader = a ? state.players.find((p) => p.id === a.leader) : null;
  const canBid = me && pl && me.squad.length < teamSize(me) && needs(me, pl.pos) && a.leader !== myIdRef.current && maxBid(me, pl.pos) > a.bid;

  if (screen === "landing" && !state) {
    const stars = ["Pelé", "Neymar", "Arrascaeta", "Memphis Depay", "Pedro"]
      .map((n) => PLAYERS.find((p) => p.name === n)).filter(Boolean);
    return (
      <div style={{ minHeight: "100vh", background: "#ffffff", color: "#09090b", fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" }}>
        <header style={{ background: "#ffffff", borderBottom: "1px solid #e4e4e7", padding: "14px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, position: "sticky", top: 0, zIndex: 10 }}>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 900, letterSpacing: -0.5 }}><Logo /></h1>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginLeft: "auto", flexWrap: "wrap" }}>
            <button onClick={toggleDarkMode} style={{ ...ui.btnGhost, color: darkMode ? "#e0e0e8" : "#1a1a1a" }}>🌙/☀️</button>
            <AccountBadge />
          </div>
        </header>
        <main style={{ maxWidth: 1100, margin: "auto", padding: 16 }}>
          <section style={{ textAlign: "center", padding: "42px 16px 30px", background: "#ffffff", border: "1px solid #e4e4e7", borderRadius: 12, boxShadow: "0 1px 2px rgba(0,0,0,.04)" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", justifyContent: "center", textAlign: "left" }}>
              <div style={{ fontSize: 34, fontWeight: 900, letterSpacing: -1, lineHeight: 1.1, color: "#09090b" }}>100 pila na mão.<br />Um time para montar.<br /><span style={{ color: "#71717a" }}>Quem leva os craques?</span></div>
              <img src="/nota-100-pila.png" alt="Nota de 100 pila" style={{ width: "min(420px,100%)", display: "block", margin: "0 auto" }} />
            </div>
            <p style={{ fontSize: 18, maxWidth: 680, margin: "18px auto", color: "#09090b" }}>
              O mesmo jogador aparece para todo mundo, rola o leilão e quem der o maior lance leva.
              Jogadores reais que atuam no Brasil, com foto, sem repetir entre os times.
            </p>
            <button onClick={() => setScreen("game")} style={ui.btnPrimary}>Jogar agora</button>
            <p style={{ opacity: 0.85, fontSize: 14 }}>Grátis · versão Beta β 3.2 · para criar sala precisa de conta; entrar numa sala e jogar contra o computador é sem cadastro</p>
          </section>

          {/* Particle canvas below landing hero */}
          <ParticleCanvas />

          <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 12, margin: "18px 0" }}>
            {stars.map((p) => (
              <div key={p.name} style={{ background: "#ffffff", color: "#09090b", border: "1px solid #e4e4e7", borderRadius: 12, padding: 10, textAlign: "center", boxShadow: "0 1px 2px rgba(0,0,0,.04)" }}>
                <img src={p.img} alt={p.name} referrerPolicy="no-referrer" style={{ width: "100%", height: 170, objectFit: "contain", background: "#fafafa", borderRadius: 8 }} />
                <b style={{ display: "block", marginTop: 8 }}>{p.name}</b><div style={{ fontSize: 13, color: "#71717a" }}>{p.pos} · {p.club} · força {p.ovr}</div>
              </div>
            ))}
          </section>

          <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 12, margin: "18px 0" }}>
            {[
              ["Multiplayer de verdade", "Crie a sala, passe o código e jogue com seu primo ou amigo, cada um da sua casa."],
              ["Jogadores com foto", "Craques que atuam no Brasil, da Série A e alguns da Série B, todos com foto e força."],
              ["Estratégia ou farra?", "Gastar tudo num craque ou montar um time equilibrado? Os 100 pila são seus, a escolha também."],
              ["Contra o computador", "Sem amigo por perto? O robô entra no leilão, mas só disputa quem ele realmente quer."],
            ].map(([t, d]) => (
              <div key={t} style={{ ...ui.card }}>
                <h3 style={{ marginTop: 0, fontSize: 15, fontWeight: 700 }}>{t}</h3><p style={{ marginBottom: 0, color: "#71717a", fontSize: 14 }}>{d}</p>
              </div>
            ))}
          </section>

          <section style={{ ...ui.card }}>
            <h2 style={{ marginTop: 0, fontSize: 18, fontWeight: 700 }}>Perguntas rápidas</h2>
            <p style={{ color: "#71717a" }}><b>É de graça?</b> Sim. O dinheiro do jogo é de mentira, não tem aposta nem prêmio.</p>
            <p style={{ color: "#71717a" }}><b>Precisa criar conta?</b> Para <b>criar uma sala</b>, sim: crie sua conta ou entre com Google. Para entrar numa sala que já existe, assistir a uma sala pública ou jogar contra o computador, não precisa.</p>
            <p style={{ color: "#71717a" }}><b>Posso jogar no celular?</b> Pode, o site funciona no celular e no computador.</p>
            <p style={{ color: "#71717a" }}><b>O que acontece se eu fechar a aba?</b> A partida acaba para você. Crie outra sala quando voltar.</p>
          </section>

          <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 14, margin: "18px 0" }}>
            {[
              ["brasileirao", "Brasileirão", "Os craques que atuam no Brasil, da Série A e da Série B."],
              ["america", "América", "Gigantes de todo o continente, da Argentina aos Estados Unidos."],
              ["europa", "Futebol Europeu", "Os gigantes da Europa, de Real Madrid a Bayern. Time de 5 ou de 11."],
              ["inglaterra", "Inglaterra", "O clima da Premier League, com os craques ingleses."],
            ].map(([cat, title, desc]) => (
              <div key={cat} style={{ ...ui.card, cursor: "pointer" }} onClick={() => { setCategoria(cat); setTimeFavorito(TEAMS_BY_CATEGORY[cat][0]); setTeam(TEAMS_BY_CATEGORY[cat][0]); setScreen("game"); }}>
                <h2 style={{ marginTop: 0, fontSize: 18, fontWeight: 700 }}>{title}</h2><p style={{ color: "#71717a", fontSize: 14 }}>{desc}</p>
                <button style={{ ...ui.btnPrimary, marginTop: 10 }}>Criar sala</button>
              </div>
            ))}
          </section>

          <section style={{ ...ui.card }}>
            <h2 style={{ marginTop: 0, fontSize: 18, fontWeight: 700 }}>Catálogo de jogadores</h2>
            <input style={{ ...ui.input, margin: "10px 0" }} value={catalogQ} onChange={(e) => setCatalogQ(e.target.value)} placeholder="Buscar jogador ou clube..." />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 10, marginTop: 12 }}>
              {[...new Map(PLAYERS.map((p) => [p.name, p])).values()].filter((p) => { const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/ph/g, "f").replace(/(.)\1+/g, "$1");
                return !catalogQ || norm(p.name + " " + p.club).includes(norm(catalogQ)); }).slice(0, 24).map((p, i) => (
                <div key={p.name + p.pool + i} style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 8, textAlign: "center" }}>
                  <img src={p.img} alt={p.name} referrerPolicy="no-referrer" style={{ width: "100%", height: 110, objectFit: "contain", background: "#fafafa", borderRadius: 6 }} />
                  <b style={{ display: "block", fontSize: 13, marginTop: 6 }}>{p.name}</b><div style={{ fontSize: 12, color: "#71717a" }}>{p.pos} · {p.club} · {p.ovr}</div>
                </div>))}
            </div>
          </section>
          <section style={{ ...ui.card }}>
            <h2 style={{ marginTop: 0, fontSize: 18, fontWeight: 700 }}>Times do jogo</h2>
            <p style={{ color: "#71717a" }}>Mais completo e mais rápido: jogadores de times do Brasil e lendas do mundo inteiro, com foto e força.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
              {[["Times do Brasil","Flamengo, Palmeiras, Corinthians, São Paulo, Internacional, Grêmio, Atlético-MG, Botafogo, Fluminense, Santos e mais da Série A e da Série B."],
                ["Times da América","Boca Juniors, River Plate, Peñarol, Nacional, Colo-Colo, América do México, Inter Miami e os gigantes do continente."],
                ["Times da Europa","Real Madrid, Barcelona, Bayern de Munique, Paris Saint-Germain, Inter de Milão, Milan, Juventus e Borussia Dortmund."],
                ["Times da Inglaterra","Manchester City, Liverpool, Arsenal, Chelsea, Manchester United, Tottenham e Newcastle."]]
                .map(([t,d]) => (<div key={t} className="carta-hover" style={{ border: "1px solid #e4e4e7", borderRadius: 12, padding: 16 }}><h3 style={{ marginTop: 0, fontSize: 15, fontWeight: 700 }}>{t}</h3><p style={{ marginBottom: 0, color: "#71717a", fontSize: 14 }}>{d}</p></div>))}
            </div>
          </section>
          <section style={{ ...ui.card }}>
            <h2 style={{ marginTop: 0, fontSize: 18, fontWeight: 700 }}>Versão atual</h2>
            <p style={{ color: "#71717a" }}><b>Beta β 3.2</b> — o jogo ainda está em beta, o lançamento oficial 1.0 ainda não aconteceu.</p>
          </section>
          <footer style={{ textAlign: "center", padding: "18px 0 30px", opacity: 0.85 }}>
            <p style={{ color: "#71717a", fontSize: 13 }}>Leilão dos 100 · versão Beta β 3.2 — jogo de fã inspirado no 100 pra Cada (100pracada.thefenomeno.com), sem afiliação com clubes, ligas ou jogadores.</p>
            <p style={{ color: "#71717a", fontSize: 13 }}>
              <a href="/termos" style={{ color: "#09090b", fontWeight: 600, textDecoration: "none" }}>Termos de Uso</a>{" · "}
              <a href="/privacidade" style={{ color: "#09090b", fontWeight: 600, textDecoration: "none" }}>Política de Privacidade</a>{" · "}
              <a href="mailto:contato@leilaodos100.vercel.app" style={{ color: "#09090b", fontWeight: 600, textDecoration: "none" }}>Contato</a>
            </p>
          </footer>
        </main>
        {!cookiesOk && (
          <div style={{ position: "fixed", left: 16, right: 16, bottom: 16, zIndex: 50, background: "#111827", color: "#fff", borderRadius: 16, padding: 18 }}>
            <b>Cookies e privacidade</b>
            <p style={{ color: "#fff" }}>Usamos cookies para salvar sua conta e configurações. Ao continuar, você aceita os cookies, a <a href="/privacidade" style={{ color: "#86efac" }}>Política de Privacidade</a> e os <a href="/termos" style={{ color: "#86efac" }}>Termos de Uso</a>.</p>
            <button style={{ background: "#14231a", color: "#fff", border: 0, borderRadius: 10, padding: "13px 18px", fontWeight: "bold", cursor: "pointer", marginRight: 8 }} onClick={() => { localStorage.setItem("leilao100-cookies", "aceito"); setCookiesOk(true); }}>Aceito os cookies</button>
            <button style={{ background: "#27272a", color: "#fafafa", border: "1px solid #3f3f46", borderRadius: 8, padding: "11px 16px", fontWeight: 600, cursor: "pointer" }} onClick={() => { localStorage.setItem("leilao100-cookies", "aceito"); setCookiesOk(true); }}>Só os essenciais</button>
          </div>)}
      </div>
    );
  }

  const card = ui.card;
  const input = ui.input;
  const btn = ui.btn;

  return (
    <div style={{ minHeight: "100vh", background: "#ffffff", color: "#09090b", fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" }}>
      <header style={{ background: "#ffffff", borderBottom: "1px solid #e4e4e7", padding: "14px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, position: "sticky", top: 0, zIndex: 10 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 900, letterSpacing: -0.5 }}><Logo /></h1>
          <div style={{ color: "#71717a", fontSize: 14 }}>Leilão de jogadores que atuam no Brasil · moeda própria do jogo: o pila do Leilão dos 100</div>
          <button onClick={() => { const st = stateRef.current;
            if (st && st.code !== "SOLO") { if (isHostRef.current) { channelRef.current?.send({ t: "host-leave" }); removeRoom(st.code); }
              else if (!spectatingRef.current) connRef.current?.send({ t: "leave", id: myIdRef.current }); }
            setTimeout(() => location.reload(), 250); }} style={ui.btnSecondary}>Sair</button>
          <button onClick={toggleMusic} style={{ ...ui.btnSecondary, marginLeft: 8 }}>{musicOn ? "Parar música" : "Música de fundo"}</button>
        </div>
        <AccountBadge />
      </header>
      <main style={{ maxWidth: 1100, margin: "auto", padding: 16 }}>
        {!state && (
          <section style={card}>
            <h2 style={{ marginTop: 0, fontSize: 18, fontWeight: 700 }}>Montar seu time</h2>
            <label style={{ display: "block", marginBottom: 4, fontWeight: 600, fontSize: 14 }}><b>Nome do técnico</b></label>
            <input style={input} value={coach} onChange={(e) => setCoach(e.target.value)} placeholder="Ex.: Lorenzo" />
            <label style={{ display: "block", margin: "14px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Nome do time</b></label>
            <input style={input} value={team} onChange={(e) => setTeam(e.target.value)} placeholder="Ex.: Elizabeth FC" />
            <div style={{ margin: "14px 0", padding: 16, background: "#fafafa", border: "1px solid #e5e7eb", borderRadius: 12 }}>
              {account ? <p style={{ margin: "0 0 8px", display: "flex", alignItems: "center", gap: 10 }}>{account.avatar ? <img src={account.avatar} alt={"Foto da conta de " + (account.googleName || account.coach)} referrerPolicy="no-referrer" style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover", border: "1px solid #e4e4e7" }} /> : null}<span><b>{account.google ? "Conta Google conectada" : "Conta conectada"}</b><br />Logado como <b>{account.googleName || account.coach}</b> · {account.team} · {account.formation}</span></p>
               : <p style={{ margin: "0 0 8px" }}>Crie sua conta para manter seu nome de técnico, time e formação salvos neste aparelho.</p>}
              <label style={{ display: "block", margin: "10px 0 4px", fontWeight: 600, fontSize: 14 }}><b>WhatsApp (opcional)</b></label>
              <input style={input} value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="Ex.: 51 99999-9999" inputMode="tel" autoComplete="tel" />
              <label style={{ display: "flex", gap: 8, alignItems: "flex-start", margin: "8px 0", fontSize: 14 }}>
                <input type="checkbox" checked={whatsappOk} onChange={(e) => setWhatsappOk(e.target.checked)} style={{ marginTop: 3 }} />
                <span style={{ color: "#09090b" }}>Autorizo o Leilão dos 100 a me chamar neste WhatsApp sobre novidades do jogo. Posso pedir para parar quando quiser.</span>
              </label>
              <button style={{ ...ui.btnGhost, background: "#ffffff", color: "#09090b", border: "1px solid #e4e4e7" }} onClick={loginGoogle}>Entrar com Google</button><button style={{ ...ui.btnPrimary }} onClick={saveAccount}>{account ? "Atualizar conta" : "Criar conta e salvar"}</button>
              {account && <button style={{ ...ui.btnSecondary }} onClick={logoutAccount}>Sair da conta</button>}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 14 }}>
              <div>
                <h3 style={{ marginTop: 0, fontSize: 15, fontWeight: 700 }}>Criar sala</h3>
                <p style={{ color: "#71717a", fontSize: 14 }}>Você cria a sala, ela aparece no hub para todo mundo ver, e também dá para entrar pelo código. <b style={{ color: "#09090b" }}>Para criar sala, precisa ter conta criada ou estar logado com Google</b> (aqui em cima). Entrar numa sala e jogar solo continuam sem conta.</p>
                <label style={{ display: "block", margin: "10px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Nome da sala</b></label>
                <input style={input} maxLength={40} value={roomName} onChange={(e) => setRoomName(e.target.value)} placeholder="Ex.: Sala do Lorenzo" />
                <label style={{ display: "block", margin: "10px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Tipo da sala</b></label>
                <select style={input} value={roomVisibility} onChange={(e) => setRoomVisibility(e.target.value)}>
                  <option value="publica">Pública — qualquer um entra pelo hub</option>
                  <option value="privada">Privada — só entra com senha</option>
                </select>
                {roomVisibility === "privada" && (<>
                  <label style={{ display: "block", margin: "10px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Senha da sala</b></label>
                  <input style={input} maxLength={30} value={roomPassword} onChange={(e) => setRoomPassword(e.target.value)} placeholder="Senha para entrar" />
                </>)}
                <label style={{ display: "block", margin: "10px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Quantos técnicos cabem</b></label>
                <select style={input} value={maxPlayers} onChange={(e) => setMaxPlayers(Number(e.target.value))}>
                  {[2,3,4,5,6,7,8].map((n) => <option key={n} value={n}>{n} técnicos</option>)}
                </select>
                <button style={ui.btnPrimary} onClick={createRoom}>Criar sala</button>
              </div>
              <div>
                <h3 style={{ marginTop: 0, fontSize: 15, fontWeight: 700 }}>Entrar numa sala</h3>
                <p style={{ color: "#71717a", fontSize: 14 }}>Digite o código de 5 letras da sala que alguém criou.</p>
                <label style={{ display: "block", margin: "10px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Código da sala</b></label>
                <input style={{ ...input, textTransform: "uppercase" }} maxLength={5} value={joinCode} onChange={(e) => setJoinCode(e.target.value)} placeholder="ABCDE" />
                <label style={{ display: "block", margin: "10px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Senha (só se a sala for privada)</b></label>
                <input style={input} maxLength={30} value={joinPassword} onChange={(e) => setJoinPassword(e.target.value)} placeholder="Senha da sala privada" />
                <button style={{ ...ui.btnPrimary, background: "#14231a" }} onClick={() => joinRoom()}>Entrar pelo código</button>
                <button style={ui.btnGhost} onClick={solo}>Jogar contra o computador</button>
              </div>
              <p><b style={{ color: "#09090b" }}>{msg}</b></p>
              <div style={{ ...ui.card, border: "1px solid #e5e7eb" }}>
                <h3 style={{ margin: "2px 0", fontSize: 15, fontWeight: 700 }}>Hub de salas</h3>
                <p style={{ color: "#71717a", fontSize: 14, marginTop: 0 }}>Salas abertas agora. Sala pública entra direto ou dá para <b style={{ color: "#09090b" }}>assistir como espectador</b>; sala privada pede a senha aqui em cima.</p>
                <button style={ui.btnSecondary} onClick={refreshRooms}>Atualizar salas</button>
                {publicRooms.length === 0 ? <p style={{ color: "#71717a", fontSize: 14 }}>Nenhuma sala aberta agora. Crie a sua e ela aparece aqui.</p> :
                  publicRooms.map((r) => (
                    <div key={r.codigo} style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #e5e7eb", padding: "10px 0" }}>
                      <div><b>{r.nome}</b><br /><span style={{ color: "#71717a", fontSize: 13 }}>{r.publica ? "Pública" : "Privada 🔒"} · {r.jogadores}/{r.max_jogadores} técnicos · {CATEGORY_NAMES[r.categoria] || r.categoria}</span></div>
                      <span>
                      <button style={{ ...btn, background: "#14231a", color: "#fff" }} disabled={r.jogadores >= r.max_jogadores}
                        onClick={() => joinRoom(r.codigo, joinPassword.trim())}>{r.jogadores >= r.max_jogadores ? "Sala cheia" : "Entrar"}</button>
                      {r.publica && <button style={{ ...btnGhost }} onClick={() => watchRoom(r.codigo)}>Assistir</button>}
                      </span>
                    </div>))}
              </div>
            </div>
          </section>
        )}

        {state?.phase === "starting" && (<section style={{ ...card, textAlign: "center", padding: 40 }}><h2 style={{ fontSize: 18, fontWeight: 700 }}>O leilão já vai começar...</h2><p style={{ color: "#71717a" }}>Todo mundo carregando. Prepare os 100 pila.</p><div style={{ fontSize: 64, fontWeight: 900, letterSpacing: 6, color: "#0b6b35" }}>{Math.max(0, Math.ceil(((state.startsAt || Date.now()) - Date.now()) / 1000))}</div></section>)}
        {state?.phase === "lobby" && (
          <section style={card}>
            <h2 style={{ marginTop: 0, fontSize: 18, fontWeight: 700 }}>{state.roomName || "Sala"}</h2>
            {spectating && <p style={{ background: "#e0f2fe", border: "1px solid #38bdf8", borderRadius: 10, padding: "8px 12px", color: "#09090b" }}><b>👀 Você está assistindo como espectador.</b> Você não ocupa vaga de técnico e não dá lance. É só acompanhar o lobby, o leilão, o mercado e a final.</p>}
            <div style={{ fontSize: 42, fontWeight: 900, letterSpacing: 6, color: "#0b6b35", fontFamily: ui.code.fontFamily }}>{state.code}</div>
            <p style={{ color: "#71717a" }}>{state.code === "SOLO" ? "Partida contra o computador." : (state.publica === false ? "Sala privada 🔒 — aparece no hub e só entra com a senha, ou pelo código com a senha." : "Sala pública — aparece no hub para qualquer um entrar, ou pelo código.")} Técnicos na sala: <b style={{ color: "#09090b" }}>{state.players.length}/{state.maxPlayers || 8}</b>. Deixe esta tela aberta para os outros conseguirem entrar.</p>
            <div style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: 12, margin: "12px 0" }}>
              <b style={{ color: "#09090b" }}>Configurações da sala</b><div style={{ height: 10 }} />
              {!isHostRef.current && state.code !== "SOLO" && <p><b style={{ color: "#09090b" }}>Só quem criou a sala muda as opções da partida.</b> Você escolhe seu time, sua formação, postura e estilo.</p>}
              <label style={{ display: "block", margin: "8px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Categoria do leilão</b></label>
              <select style={input} disabled={!isHostRef.current} value={state.categoria || categoria} onChange={(e) => { setCategoria(e.target.value); if (stateRef.current) { stateRef.current.categoria = e.target.value; update(stateRef.current); } setTimeFavorito(TEAMS_BY_CATEGORY[e.target.value][0]); setTeam(TEAMS_BY_CATEGORY[e.target.value][0]); }}>
                <option value="brasileirao">Brasileirão (jogadores que atuam no Brasil)</option>
                <option value="america">América (craques das Américas)</option>
                <option value="europa">Europa (craques europeus)</option>
                <option value="inglaterra">Inglaterra (Premier League)</option>
              </select>
              <label style={{ display: "block", margin: "10px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Time que você vai representar nesta categoria</b></label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(84px,1fr))", gap: 10, margin: "8px 0 14px" }}>
                {TEAMS_BY_CATEGORY[categoria].map((t) => (
                  <button key={t} type="button" onClick={() => { setTimeFavorito(t); setTeam(t); updateMySetup({ team: t }); }}
                    style={{ ...(timeFavorito === t ? ui.selected : {}), background: timeFavorito === t ? "#f4f4f5" : "#ffffff", borderRadius: 14, padding: 8, cursor: "pointer", textAlign: "center", border: timeFavorito === t ? "2px solid #14231a" : "1px solid #e5e7eb" }}>
                    {TEAM_LOGOS[categoria]?.[t]
                      ? <img src={TEAM_LOGOS[categoria][t]} alt={t} referrerPolicy="no-referrer" style={{ width: 64, height: 64, objectFit: "contain", background: "#fff", padding: 4, boxSizing: "border-box" }} />
                      : <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#f3f4f6", margin: "auto", lineHeight: "56px", fontWeight: 900 }}>{t.slice(0,2).toUpperCase()}</div>}
                    <div style={{ fontSize: 12, fontWeight: 700, marginTop: 4 }}>{t}</div>
                  </button>))}
              </div>
              <label style={{ display: "block", margin: "10px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Tempo de cada leilão (quem cria a sala decide)</b></label>
              <select style={input} disabled={!isHostRef.current} value={isHostRef.current ? auctionSecs : (state.auctionSecs || 10)} onChange={(e) => { const v = Number(e.target.value); setAuctionSecs(v); if (stateRef.current) { stateRef.current.auctionSecs = v; update(stateRef.current); } }}>
                <option value={10}>10 segundos — rápido</option>
                <option value={20}>20 segundos — normal</option>
                <option value={30}>30 segundos — tranquilo</option>
              </select>
              <label style={{ display: "block", margin: "10px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Overall escondido</b></label>
              <select style={input} disabled={!isHostRef.current} value={(isHostRef.current ? overallHidden : state.overallHidden) ? "sim" : "nao"} onChange={(e) => { const v = e.target.value === "sim"; setOverallHidden(v); if (stateRef.current) { stateRef.current.overallHidden = v; update(stateRef.current); } }}>
                <option value="nao">Mostrar overall dos jogadores</option>
                <option value="sim">Esconder overall até o fim</option>
              </select>
              <label style={{ display: "block", margin: "10px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Postura do time</b></label>
              <select style={input} value={postura} onChange={(e) => setPostura(e.target.value)}>
                {["Atacar","Equilibrado","Defender","Pressão total"].map((t) => <option key={t}>{t}</option>)}
              </select>
              <label style={{ display: "block", margin: "10px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Estilo de jogo</b></label>
              <select style={input} value={estilo} onChange={(e) => setEstilo(e.target.value)}>
                {["Equilibrado","Toque de bola","Contra-ataque","Bola longa","Jogo pelas pontas","Chute de fora"].map((t) => <option key={t}>{t}</option>)}
              </select>
              <label style={{ display: "block", margin: "10px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Tamanho do time (o líder da sala decide para todo mundo)</b></label>
              <select style={input} disabled={!isHostRef.current} value={isHostRef.current ? teamSizeChoice : (state.teamSizeChoice || 11)} onChange={(e) => { const v = Number(e.target.value); setTeamSizeChoice(v); const f = v === 5 ? "2-1-1 (time de 5)" : "4-3-3"; setFormation(f); updateMySetup({ formation: f }); if (stateRef.current) { stateRef.current.teamSizeChoice = v; update(stateRef.current); } }}>
                <option value={11}>Time de 11</option>
                <option value={5}>Time de 5</option>
              </select>
              <label style={{ display: "block", margin: "10px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Formação</b></label>
              <select style={input} value={formation} onChange={(e) => { setFormation(e.target.value); updateMySetup({ formation: e.target.value }); }}>
                {Object.keys(FORM).filter((f) => (isHostRef.current ? teamSizeChoice : (state.teamSizeChoice || 11)) === 5 ? f.includes("time de 5") : !f.includes("time de 5")).map((f) => <option key={f}>{f}</option>)}
              </select>
              </div>
              <p style={{ color: "#71717a" }}>Categoria da sala: <b style={{ color: "#09090b" }}>{CATEGORY_NAMES[state.categoria || "brasileirao"]}</b> — quem criou a sala escolheu.</p>
              {state.notice && <p style={{ background: "#fef3c7", border: "1px solid #f59e0b", borderRadius: 10, padding: "8px 12px", color: "#09090b" }}><b>{state.notice}</b></p>}
              {state.players.map((p) => <p key={p.id} style={{ margin: "4px 0", color: "#09090b" }}>⚽ <b>{p.team}</b> — técnico {p.coach} · {p.formation}</p>)}
              {isHostRef.current && state.code !== "SOLO" && (
                <button style={{ ...ui.btnDestructive }} onClick={() => { channelRef.current?.send({ t: "host-leave" }); removeRoom(state.code);
                  setTimeout(() => { setState(null); setMsg("Você fechou a sala."); refreshRooms(); }, 250); }}>Fechar a sala</button>
              )}
              {isHostRef.current && (
                <button style={{ ...ui.btnPrimary, opacity: state.players.length < 2 ? 0.4 : 1 }} disabled={state.players.length < 2} onClick={() => hostStart(stateRef.current)}>Começar o leilão</button>
              )}
              <div style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: 12, margin: "12px 0" }}>
                <b style={{ color: "#09090b" }}>Chat da sala</b>
                {(state.chat || []).map((m, i) => <p key={i} style={{ margin: "4px 0", color: "#09090b", fontSize: 13 }}><b style={{ color: "#09090b" }}>{m.from}:</b> {m.text}</p>)}
                {!spectating && (<>
                <input style={{ ...input, maxWidth: 420, marginTop: 8 }} maxLength={120} value={chatText} onChange={(e) => setChatText(e.target.value)} placeholder="Mensagem (até 120 caracteres)" />
                <button style={ui.btnPrimary} onClick={sendChat}>Enviar</button>
                </>)}
              </div>
              <p style={{ color: "#71717a" }}>{state.players.length < 2 ? "Esperando os outros técnicos entrarem pelo hub ou pelo código…" : state.players.length + " técnicos na sala. Pode começar quando todo mundo tiver entrado."}</p>
          </section>
        )}

        {state && state.phase !== "lobby" && (
          <>
            <section style={card}>
              {spectating && <p style={{ background: "#e0f2fe", border: "1px solid #38bdf8", borderRadius: 10, padding: "8px 12px", color: "#09090b" }}><b>👀 Você está assistindo como espectador.</b> Sem lance, sem passar, sem trocar: só acompanhar.</p>}
              {state.phase === "choose" && state.choice ? (
                <>
                  <h2 style={{ fontSize: 18, fontWeight: 700 }}>Onde {PLAYERS[state.choice.idx].name} vai jogar?</h2>
                  <p style={{ color: "#71717a" }}>Clique na posição do campinho onde ele vai jogar. Se clicar na lateral esquerda (LE), ele fica na lateral esquerda; se clicar num zagueiro (ZAG), fica na zaga. Depois não muda durante a partida, só no mercado.</p>
                  {state.choice.playerId === myIdRef.current
                    ? (() => { const meP = state.players.find((x) => x.id === myIdRef.current);
                        const semEle = meP ? { ...meP, squad: meP.squad.filter((i) => i !== state.choice.idx) } : null;
                        return semEle ? <Pitch p={semEle} clickablePos={PLAYERS[state.choice.idx].pos} onSlotClick={(slot, label) => choosePosition(slot, label)} /> : null; })()
                    : <p style={{ color: "#71717a" }}>Esperando o técnico que comprou clicar na posição dele no campinho…</p>}
                </>
              ) : state.phase === "market" ? (
                <>
                  <h2 style={{ fontSize: 18, fontWeight: 700 }}>Mercado de trocas</h2>
                  <p style={{ color: "#71717a" }}>{state.log}</p>
                  <p style={{ color: "#71717a" }}>Antes da final, você pode tentar comprar um jogador do time oponente: escolha quem você quer, quem vai no lugar e quantos pila coloca na troca.</p>
                  {(() => { const opp = state.players.find((p) => p.id === marketOppId) || state.players.find((p) => p.id !== myIdRef.current); const meP = state.players.find((p) => p.id === myIdRef.current);
                    return (<>
                      <label style={{ display: "block", margin: "8px 0 4px", fontWeight: 600, fontSize: 14 }}><b>Trocar com qual técnico?</b></label>
                      <select style={{ ...input, maxWidth: 360 }} value={opp?.id || ""} onChange={(e) => { setMarketOppId(e.target.value); setMarketTarget(null); }}>
                        {state.players.filter((p) => p.id !== myIdRef.current).map((p) => <option key={p.id} value={p.id}>{p.team} — técnico {p.coach}</option>)}
                      </select>
                      <h3 style={{ marginTop: 12, fontSize: 14, fontWeight: 700 }}>Jogadores do {opp?.team}</h3>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{opp?.squad.map((i) => (
                        <button key={i} onClick={() => setMarketTarget(i)} style={{ ...btn, background: marketTarget === i ? "#14231a" : "#e5e7eb", color: marketTarget === i ? "#fff" : "#09090b" }}>{PLAYERS[i].name} {PLAYERS[i].pos} {PLAYERS[i].ovr}</button>))}</div>
                      <h3 style={{ marginTop: 12, fontSize: 14, fontWeight: 700 }}>Quem sai do seu time</h3>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{meP?.squad.filter((i) => marketTarget === null || PLAYERS[i].pos === PLAYERS[marketTarget].pos).map((i) => (
                        <button key={i} onClick={() => setMarketSwap(i)} style={{ ...btn, background: marketSwap === i ? "#14231a" : "#e5e7eb", color: marketSwap === i ? "#fff" : "#09090b" }}>{PLAYERS[i].name} {PLAYERS[i].pos} {PLAYERS[i].ovr}</button>))}</div>
                      <p style={{ marginTop: 10 }}><label style={{ display: "block", marginBottom: 4, fontWeight: 600, fontSize: 14 }}><b>Pila na troca</b></label><input style={{ ...input, maxWidth: 160, display: "inline-block", width: "auto" }} type="number" min="0" value={marketMoney} onChange={(e) => setMarketMoney(e.target.value)} /></p>
                      {(state.offers || []).filter((o) => o.toId === myIdRef.current).map((o) => { const from = state.players.find((x) => x.id === o.fromId); return (
                        <div key={o.id} style={{ background: "#fef3c7", border: "1px solid #f59e0b", borderRadius: 12, padding: 12, margin: "10px 0" }}>
                          <p><b style={{ color: "#09090b" }}>Proposta do {from?.team}:</b> {PLAYERS[o.swapIdx].name} ({PLAYERS[o.swapIdx].pos} {PLAYERS[o.swapIdx].ovr}){o.money ? ` + ${o.money} pila` : ""} pelo seu {PLAYERS[o.targetIdx].name} ({PLAYERS[o.targetIdx].pos} {PLAYERS[o.targetIdx].ovr}).</p>
                          <button style={ui.btnPrimary} onClick={() => answerOffer(o.id, true)}>Aceitar troca</button>
                          <button style={{ ...ui.btnDestructive }} onClick={() => answerOffer(o.id, false)}>Recusar</button>
                        </div>); })}
                      {(state.offers || []).filter((o) => o.fromId === myIdRef.current).map((o) => { const to = state.players.find((x) => x.id === o.toId); return (
                        <p key={o.id} style={{ color: "#71717a" }}><b style={{ color: "#09090b" }}>Proposta enviada para o {to?.team}</b>, esperando resposta…</p>); })}
                      {!spectating && (<>
                      <button style={ui.btnPrimary} onClick={proposeMarket}>Fazer proposta</button>
                      <button style={ui.btnGhost} onClick={goFinal}>Ir para a final</button>
                      </>)}
                      <p style={{ color: "#71717a" }}><b>{msg}</b></p>
                    </>); })()}
                </>
              ) : state.phase === "end" ? (
                <>
                  {(() => { const sim = simulate(state.players); return sim ? (<>
                    <div style={{ fontSize: 30, fontWeight: 900, color: "#0b6b35" }}>🏆 {sim.champion.team} é o campeão!</div>
                    <h3 style={{ fontSize: 15, fontWeight: 700, marginTop: 16 }}>Campeonato — a grande final</h3>
                    <p style={{ fontSize: 24, fontWeight: 900 }}>{sim.a.team} {sim.ga} × {sim.gb} {sim.b.team}{sim.pens ? ` (pênaltis ${sim.pens[0]} × ${sim.pens[1]})` : ""}</p>
                    {sim.goals.length ? sim.goals.map((g, i) => <p key={i} style={{ color: "#09090b" }}>⚽ {g.min}&apos; Gol do {g.team}! {g.scorer} balança as redes.</p>) : <p style={{ color: "#09090b" }}>Final sem gols no tempo normal. Decisão nos pênaltis!</p>}
                  </>) : null; })()}
                  {[...state.players].sort((x, y) => score(y) - score(x)).map((p) => (
                    <p key={p.id} style={{ color: "#09090b" }}><b>{p.team}</b> (técnico {p.coach}) — força total {score(p)} · sobraram {p.money} pila</p>
                  ))}
                  <h3 style={{ fontSize: 15, fontWeight: 700, marginTop: 16 }}>Pênaltis interativos</h3>
                  <p style={{ color: "#71717a" }}>Treine a decisão: escolha o canto para bater. Você {penScore[0]} × {penScore[1]} goleiro · cobrança {Math.min(penRound + 1, 5)} de 5</p>
                  <div>{["Esquerda", "Meio", "Direita"].map((corner) => (
                    <button key={corner} style={{ ...ui.btnPrimary }} disabled={penRound >= 5} onClick={() => {
                      const keeper = ["Esquerda", "Meio", "Direita"][Math.floor(Math.random() * 3)];
                      const goal = keeper !== corner;
                      setPenScore(([a, b]) => [a + (goal ? 1 : 0), b + (goal ? 0 : 1)]);
                      setPenRound((r) => r + 1);
                      setPenResult(goal ? `GOL! Você bateu na ${corner.toLowerCase()} e o goleiro foi para ${keeper.toLowerCase()}.` : `DEFENDEU! O goleiro adivinhou a ${corner.toLowerCase()}.`);
                    }}>{corner}</button>))}</div>
                  <p><b style={{ color: "#09090b" }}>{penResult}</b>{penRound >= 5 ? (penScore[0] > penScore[1] ? " Você venceu a disputa de pênaltis!" : " O goleiro venceu dessa vez.") : ""}</p>
                  <h3 style={{ fontSize: 15, fontWeight: 700, marginTop: 16 }}>Artilharia da final</h3>
                  {(() => { const sim = simulate(state.players); const counts = {};
                    (sim?.goals || []).forEach((g) => { counts[g.scorer] = (counts[g.scorer] || 0) + 1; });
                    const list = Object.entries(counts).sort((a, b) => b[1] - a[1]);
                    return list.length ? list.map(([n, c]) => <p key={n} style={{ color: "#09090b" }}>⚽ {n} — {c} gol{c > 1 ? "s" : ""}</p>) : <p style={{ color: "#71717a" }}>Ninguém fez gol no tempo normal.</p>; })()}
                  <button style={ui.btnPrimary} onClick={() => location.reload()}>Jogar de novo</button>
                  <button style={ui.btnSecondary} onClick={() => { const sim = simulate(state.players); const text = sim ? `Leilão dos 100: ${sim.a.team} ${sim.ga} x ${sim.gb} ${sim.b.team}. Campeão: ${sim.champion.team}! Jogue em leilaodos100.vercel.app` : "Leilão dos 100";
                    if (navigator.share) navigator.share({ text }); else { navigator.clipboard?.writeText(text); setMsg("Resultado copiado para compartilhar."); } }}>Compartilhar resultado</button>
                </>
              ) : pl ? (
                <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
                  <img className="carta-hover" src={pl.img} alt={pl.name} referrerPolicy="no-referrer"
                    onError={(e) => { if (pl.thumb && e.currentTarget.src !== pl.thumb) e.currentTarget.src = pl.thumb; }}
                    style={{ width: 210, height: 250, objectFit: "contain", background: "#fafafa", borderRadius: 14 }} />
                  <div>
                    <div style={{ fontSize: 30, fontWeight: 900, lineHeight: 1 }}>{pl.name}</div>
                    <div style={{ fontSize: 16, margin: "8px 0", color: "#71717a" }}>{pl.pos} · {pl.club} · força {(isHostRef.current ? overallHidden : state.overallHidden) ? "?" : pl.ovr}</div>
                    <div style={{ fontSize: 26, fontWeight: 900, color: "#0b6b35" }}>
                      {a.bid ? `Lance atual: ${a.bid} pila` : "Lance inicial: 1 pila"}
                    </div>
                    <p style={{ color: "#71717a" }}>{leader ? <>Quem está ganhando: <b style={{ color: "#09090b" }}>{leader.team}</b></> : "Ninguém deu lance ainda."}</p>
                    <div style={{ fontSize: 44, fontWeight: 900, color: "#0b6b35" }}>{secs}s</div>
                    <p style={{ color: "#71717a" }}>{state.log}</p>
                    <p>{state.players.map((p) => <span key={p.id} style={{ marginRight: 12, color: "#09090b" }}>{a.passed.includes(p.id) ? "❌" : a.leader === p.id ? "👑" : "⏳"} {p.team}{a.passed.includes(p.id) ? " passou" : a.leader === p.id ? " ganhando" : " pensando"}</span>)}</p>
                    <div>
                      <button style={{ ...btn, opacity: canBid ? 1 : 0.4 }} disabled={!canBid} onClick={() => bid(1)}>Dar lance +1</button>
                      <button style={{ ...btn, opacity: canBid ? 1 : 0.4 }} disabled={!canBid} onClick={() => bid(5)}>+5</button>
                      <button style={{ ...btn, opacity: canBid ? 1 : 0.4 }} disabled={!canBid} onClick={() => bid(10)}>+10</button>
                      <button style={{ ...btnDestructive, opacity: spectating ? 0.4 : 1 }} disabled={spectating} onClick={pass}>Passar</button>
                    </div>
                    {me && me.squad.length >= teamSize(me)
                        ? <p><b style={{ color: "#09090b" }}>Seu time já está completo: todas as posições ocupadas. Você não pode comprar mais jogadores, só assistir e passar.</b></p>
                        : me && !needs(me, pl.pos) && <p><b style={{ color: "#09090b" }}>As posições de {pl.pos} do seu time já estão todas ocupadas. Você não pode comprar jogadores dessa posição.</b></p>}
                  </div>
                </div>
              ) : (
                <><h2 style={{ fontSize: 18, fontWeight: 700 }}>{state.log}</h2><p style={{ color: "#71717a" }}>Preparando o próximo jogador…</p></>
              )}
            </section>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 14 }}>
              {state.players.map((p) => (
                <div key={p.id} style={card}>
                  <h3 style={{ margin: "2px 0", fontSize: 15, fontWeight: 700 }}>{p.team}</h3>
                  <div style={{ color: "#71717a", fontSize: 13 }}>Técnico {p.coach} · {p.formation}</div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: "#0b6b35" }}>{p.money} pila restantes</div>
                  <Pitch p={state.phase === "choose" && state.choice && state.choice.playerId === p.id ? { ...p, squad: p.squad.filter((i) => i !== state.choice.idx) } : p} /><div style={{ fontSize: 13, lineHeight: 1.55, marginTop: 10, color: "#09090b" }}>
                    {["GOL", "DEF", "MEI", "ATA"].map((pos) => (
                      <div key={pos}><b style={{ color: "#09090b" }}>{pos}</b> ({countPos(p, pos)}/{FORM[p.formation][pos]}): {p.squad.filter((i) => PLAYERS[i].pos === pos).map((i) => PLAYERS[i].name).join(", ") || "vazio"}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        <footer style={{textAlign:"center",padding:"14px 0 26px"}}><a href="/termos" style={{color:"#09090b",fontWeight:600,textDecoration:"none"}}>Termos de Uso</a>{" · "}<a href="/privacidade" style={{color:"#09090b",fontWeight:600,textDecoration:"none"}}>Política de Privacidade</a></footer>      </main>
      </div>
    );
  }


