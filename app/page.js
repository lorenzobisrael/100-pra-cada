"use client";
import { useEffect, useRef, useState } from "react";
import PLAYERS from "./players.json";

const FORM = {
  "4-3-3": { GOL: 1, DEF: 4, MEI: 3, ATA: 3 },
  "4-4-2": { GOL: 1, DEF: 4, MEI: 4, ATA: 2 },
  "3-5-2": { GOL: 1, DEF: 3, MEI: 5, ATA: 2 },
  "4-2-3-1": { GOL: 1, DEF: 4, MEI: 5, ATA: 1 },
  "3-4-3": { GOL: 1, DEF: 3, MEI: 4, ATA: 3 },
};
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const basePrice = (pl) => Math.max(1, Math.round((pl.ovr - 70) * 1.1));
const countPos = (p, pos) => p.squad.filter((i) => PLAYERS[i].pos === pos).length;
const needs = (p, pos) => countPos(p, pos) < FORM[p.formation][pos];
const maxBid = (p, pos) => (needs(p, pos) ? p.money - (11 - p.squad.length - 1) : 0);
const score = (p) => p.squad.reduce((s, i) => s + PLAYERS[i].ovr, 0);

export default function Home() {
  const [coach, setCoach] = useState("");
  const [team, setTeam] = useState("");
  const [formation, setFormation] = useState("4-3-3");
  const [joinCode, setJoinCode] = useState("");
  const [msg, setMsg] = useState("");
  const [state, setState] = useState(null);
  const [, setTick] = useState(0);
  const peerRef = useRef(null);
  const connRef = useRef(null);
  const isHostRef = useRef(false);
  const myIdRef = useRef(null);
  const stateRef = useRef(null);
  stateRef.current = state;

  const setup = () => ({ coach: coach.trim() || "Técnico", team: team.trim() || "Meu Time", formation });
  const broadcast = (s) => { if (connRef.current?.open) connRef.current.send(s); };
  const update = (s) => { setState({ ...s }); if (isHostRef.current) broadcast(s); };

  function nextPlayer(s) {
    s.auction = null;
    while (s.queue.length) {
      const idx = s.queue.shift(), pl = PLAYERS[idx];
      if (s.players.some((p) => needs(p, pl.pos) && maxBid(p, pl.pos) >= 1)) {
        s.auction = { idx, bid: 0, leader: null, ends: Date.now() + 20000, passed: [], botWants: Math.random() < (pl.ovr >= 84 ? 0.9 : pl.ovr >= 81 ? 0.65 : pl.ovr >= 78 ? 0.4 : 0.18) };
        s.log = "Novo jogador no leilão!";
        return;
      }
    }
    s.phase = "end";
  }
  function closeAuction(s) {
    const a = s.auction; if (!a) return;
    const pl = PLAYERS[a.idx];
    if (a.leader) {
      const p = s.players.find((x) => x.id === a.leader);
      p.money -= a.bid; p.squad.push(a.idx);
      s.log = `🔨 ${pl.name} é do ${p.team} por R$ ${a.bid}!`;
    } else s.log = `Ninguém quis ${pl.name}. Ele saiu do leilão.`;
    s.auction = null;
    if (s.players.every((p) => p.squad.length >= 11)) s.phase = "end";
    else setTimeout(() => { const cur = stateRef.current; if (cur && cur.phase === "auction") { nextPlayer(cur); update(cur); } }, 1800);
  }
  function applyBid(s, id, amount) {
    const a = s.auction; if (!a) return;
    const p = s.players.find((x) => x.id === id), pl = PLAYERS[a.idx];
    if (!p || a.leader === id || amount <= a.bid || amount > maxBid(p, pl.pos)) return;
    a.bid = amount; a.leader = id; a.passed = a.passed.filter((x) => x !== id);
    a.ends = Math.max(a.ends, Date.now() + 6000);
    s.log = `${p.team} deu R$ ${amount} em ${pl.name}!`;
  }
  function applyPass(s, id) {
    const a = s.auction; if (!a || a.leader === id) return;
    if (!a.passed.includes(id)) a.passed.push(id);
    const active = s.players.filter((p) => needs(p, PLAYERS[a.idx].pos));
    if (active.every((p) => p.id === a.leader || a.passed.includes(p.id))) closeAuction(s);
  }
  function hostStart(s) {
    s.phase = "auction";
    s.queue = shuffle(PLAYERS.map((_, i) => i)); // ordem aleatória
    nextPlayer(s);
    update(s);
  }

  // relógio do anfitrião: fecha leilão no tempo e faz o robô dar lances
  useEffect(() => {
    const t = setInterval(() => {
      setTick((x) => x + 1);
      const s = stateRef.current;
      if (!isHostRef.current || !s || s.phase !== "auction") return;
      const a = s.auction;
      if (a) {
        const bot = s.players.find((p) => p.bot), pl = PLAYERS[a.idx];
        if (bot && a.botWants && a.leader !== "bot" && needs(bot, pl.pos) && Math.random() < 0.35) {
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
    const { default: Peer } = await import("peerjs");
    const code = Array.from({ length: 5 }, () => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 31)]).join("");
    isHostRef.current = true; myIdRef.current = "host";
    const peer = new Peer("cem-pra-cada-" + code);
    peerRef.current = peer;
    peer.on("open", () => setState({ phase: "lobby", code, players: [{ id: "host", ...setup(), money: 100, squad: [] }], queue: [], auction: null, log: "" }));
    peer.on("connection", (c) => {
      connRef.current = c;
      c.on("data", (d) => {
        const s = stateRef.current; if (!s) return;
        if (d.t === "join" && !s.players.find((p) => p.id === d.id))
          s.players.push({ id: d.id, coach: d.coach, team: d.team, formation: d.formation, money: 100, squad: [] });
        if (d.t === "bid") applyBid(s, d.id, d.amount);
        if (d.t === "pass") applyPass(s, d.id);
        update(s);
      });
    });
    peer.on("error", (e) => setMsg("Erro de conexão: " + e.type + ". Tenta criar de novo."));
  }
  async function joinRoom() {
    const code = joinCode.trim().toUpperCase();
    if (code.length < 5) return setMsg("Digite o código de 5 letras.");
    const { default: Peer } = await import("peerjs");
    isHostRef.current = false;
    myIdRef.current = "guest-" + Math.random().toString(36).slice(2, 7);
    const peer = new Peer();
    peerRef.current = peer;
    peer.on("open", () => {
      const c = peer.connect("cem-pra-cada-" + code, { reliable: true });
      connRef.current = c;
      c.on("open", () => c.send({ t: "join", id: myIdRef.current, ...setup() }));
      c.on("data", (d) => setState(d));
      c.on("error", () => setMsg("Não consegui entrar. Confira o código."));
    });
    peer.on("error", (e) => setMsg("Erro de conexão: " + e.type));
  }
  function solo() {
    isHostRef.current = true; myIdRef.current = "host";
    const s = { phase: "lobby", code: "SOLO", players: [
      { id: "host", ...setup(), money: 100, squad: [] },
      { id: "bot", coach: "Computador", team: "Robô FC", formation: "4-3-3", money: 100, squad: [], bot: true },
    ], queue: [], auction: null, log: "" };
    setState(s); hostStart(s);
  }
  function bid(add) {
    const s = stateRef.current, a = s.auction;
    const amount = a.bid + add;
    if (isHostRef.current) { applyBid(s, myIdRef.current, amount); update(s); }
    else connRef.current?.send({ t: "bid", id: myIdRef.current, amount });
  }
  function pass() {
    const s = stateRef.current;
    if (isHostRef.current) { applyPass(s, myIdRef.current); update(s); }
    else connRef.current?.send({ t: "pass", id: myIdRef.current });
  }

  const card = { background: "#fff", color: "#14231a", borderRadius: 16, padding: 18, margin: "14px 0", boxShadow: "0 8px 24px #0005" };
  const input = { width: "100%", padding: 12, border: "2px solid #cbd5ce", borderRadius: 10, fontSize: 17, boxSizing: "border-box" };
  const btn = { background: "#ffd400", border: 0, borderRadius: 10, padding: "13px 18px", fontWeight: "bold", fontSize: 16, cursor: "pointer", margin: "6px 4px 0 0" };
  const me = state?.players.find((p) => p.id === myIdRef.current);
  const a = state?.auction;
  const pl = a ? PLAYERS[a.idx] : null;
  const secs = a ? Math.max(0, Math.ceil((a.ends - Date.now()) / 1000)) : 0;
  const leader = a ? state.players.find((p) => p.id === a.leader) : null;
  const canBid = me && pl && needs(me, pl.pos) && a.leader !== myIdRef.current && maxBid(me, pl.pos) > a.bid;

  return (
    <div>
      <header style={{ background: "#072a18", padding: "14px 18px", borderBottom: "4px solid #ffd400" }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>Leilão <span style={{ color: "#ffd400" }}>dos 100</span></h1>
        <div style={{ opacity: 0.85, fontSize: 14 }}>Leilão de jogadores que atuam no Brasil</div>
      </header>
      <main style={{ maxWidth: 1100, margin: "auto", padding: 16 }}>
        {!state && (
          <section style={card}>
            <h2>Montar seu time</h2>
            <label><b>Nome do técnico</b></label>
            <input style={input} value={coach} onChange={(e) => setCoach(e.target.value)} placeholder="Ex.: Lorenzo" />
            <label><b>Nome do time</b></label>
            <input style={input} value={team} onChange={(e) => setTeam(e.target.value)} placeholder="Ex.: Elizabeth FC" />
            <label><b>Formação</b></label>
            <select style={input} value={formation} onChange={(e) => setFormation(e.target.value)}>
              {Object.keys(FORM).map((f) => <option key={f}>{f}</option>)}
            </select>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 14 }}>
              <div>
                <h3>Criar sala</h3>
                <p>Você cria, manda o código para seu primo e ele entra da casa dele.</p>
                <button style={{ ...btn, background: "#159947", color: "#fff" }} onClick={createRoom}>Criar sala</button>
                <button style={btn} onClick={solo}>Jogar contra o computador</button>
              </div>
              <div>
                <h3>Entrar numa sala</h3>
                <input style={{ ...input, textTransform: "uppercase" }} maxLength={5} value={joinCode} onChange={(e) => setJoinCode(e.target.value)} placeholder="ABCDE" />
                <button style={{ ...btn, background: "#14231a", color: "#fff" }} onClick={joinRoom}>Entrar</button>
              </div>
            </div>
            <p><b>{msg}</b></p>
            <p><b>Como joga:</b> cada técnico começa com <b>R$ 100</b>. O mesmo jogador aparece para todo mundo, em ordem aleatória, rola o leilão e quem der o maior lance leva. Jogador vendido não aparece para outro time. Complete 11 jogadores na sua formação.</p>
          </section>
        )}

        {state?.phase === "lobby" && (
          <section style={card}>
            <h2>Sala</h2>
            <div style={{ fontSize: 42, fontWeight: 900, letterSpacing: 6, color: "#0b6b35" }}>{state.code}</div>
            <p>Manda esse código para quem vai jogar com você.</p>
            {state.players.map((p) => <p key={p.id}>⚽ <b>{p.team}</b> — técnico {p.coach} · {p.formation}</p>)}
            {isHostRef.current && (
              <button style={{ ...btn, background: "#159947", color: "#fff", opacity: state.players.length < 2 ? 0.4 : 1 }}
                disabled={state.players.length < 2} onClick={() => hostStart(stateRef.current)}>
                Começar o leilão
              </button>
            )}
            <p>{state.players.length < 2 ? "Esperando o outro técnico entrar com o código…" : "Todo mundo entrou! Pode começar."}</p>
          </section>
        )}

        {state && state.phase !== "lobby" && (
          <>
            <section style={card}>
              {state.phase === "end" ? (
                <>
                  <div style={{ fontSize: 30, fontWeight: 900, color: "#0b6b35" }}>
                    🏆 {[...state.players].sort((x, y) => score(y) - score(x))[0].team} montou o time mais forte!
                  </div>
                  {[...state.players].sort((x, y) => score(y) - score(x)).map((p) => (
                    <p key={p.id}><b>{p.team}</b> (técnico {p.coach}) — força total {score(p)} · sobrou R$ {p.money}</p>
                  ))}
                  <button style={{ ...btn, background: "#159947", color: "#fff" }} onClick={() => location.reload()}>Jogar de novo</button>
                </>
              ) : pl ? (
                <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pl.img} alt={pl.name} referrerPolicy="no-referrer"
                    onError={(e) => { if (pl.thumb && e.currentTarget.src !== pl.thumb) e.currentTarget.src = pl.thumb; }}
                    style={{ width: 210, height: 250, objectFit: "contain", background: "linear-gradient(#dff3e4,#fff)", borderRadius: 14 }} />
                  <div>
                    <div style={{ fontSize: 34, fontWeight: 900, lineHeight: 1 }}>{pl.name}</div>
                    <div style={{ fontSize: 18, margin: "8px 0" }}>{pl.pos} · {pl.club} · força {pl.ovr}</div>
                    <div style={{ fontSize: 30, fontWeight: 900, color: "#0b6b35" }}>
                      {a.bid ? `Lance atual: R$ ${a.bid}` : "Lance inicial: R$ 1"}
                    </div>
                    <p>{leader ? <>Quem está ganhando: <b>{leader.team}</b></> : "Ninguém deu lance ainda."}</p>
                    <div style={{ fontSize: 44, fontWeight: 900 }}>{secs}s</div>
                    <p>{state.log}</p>
                    <div>
                      <button style={{ ...btn, opacity: canBid ? 1 : 0.4 }} disabled={!canBid} onClick={() => bid(1)}>Dar lance +1</button>
                      <button style={{ ...btn, opacity: canBid ? 1 : 0.4 }} disabled={!canBid} onClick={() => bid(5)}>+5</button>
                      <button style={{ ...btn, opacity: canBid ? 1 : 0.4 }} disabled={!canBid} onClick={() => bid(10)}>+10</button>
                      <button style={{ ...btn, background: "#d93636", color: "#fff" }} onClick={pass}>Passar</button>
                    </div>
                    {me && !needs(me, pl.pos) && <p>Seu time já fechou a posição {pl.pos} na formação {me.formation}.</p>}
                  </div>
                </div>
              ) : (
                <><h2>{state.log}</h2><p>Preparando o próximo jogador…</p></>
              )}
            </section>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 14 }}>
              {state.players.map((p) => (
                <div key={p.id} style={card}>
                  <h3 style={{ margin: "2px 0" }}>{p.team}</h3>
                  <div>Técnico {p.coach} · {p.formation}</div>
                  <div style={{ fontSize: 24, fontWeight: 900, color: "#0b6b35" }}>R$ {p.money} restantes</div>
                  <div style={{ fontSize: 14, lineHeight: 1.55 }}>
                    {["GOL", "DEF", "MEI", "ATA"].map((pos) => (
                      <div key={pos}><b>{pos}</b> ({countPos(p, pos)}/{FORM[p.formation][pos]}): {p.squad.filter((i) => PLAYERS[i].pos === pos).map((i) => PLAYERS[i].name).join(", ") || "vazio"}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
