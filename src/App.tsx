import { useState } from "react";

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const HORAS = ["08:00","08:30","09:00","09:30","10:00","10:30","11:00","11:30",
               "12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30",
               "16:00","16:30","17:00","17:30","18:00","18:30","19:00"];

const DIAS_PT  = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
const DIAS_KEY = ["dom","seg","ter","qua","qui","sex","sab"];
const MESES    = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho",
                  "Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];

function getToday() { return new Date().toISOString().split("T")[0]; }
function addDays(base, n) {
  const d = new Date(base + "T12:00");
  d.setDate(d.getDate() + n);
  return d.toISOString().split("T")[0];
}
function nextDays(n) {
  const today = getToday();
  return Array.from({ length: n }, (_, i) => addDays(today, i));
}
function fmtDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
function fmtShort(iso) {
  if (!iso) return "";
  const [, m, d] = iso.split("-");
  return `${d}/${m}`;
}
function dowLabel(iso) { return DIAS_PT[new Date(iso + "T12:00").getDay()]; }
function dowKey(iso)   { return DIAS_KEY[new Date(iso + "T12:00").getDay()]; }
function wppLink(num, msg) { return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`; }
function uid() { return "x" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

function defHorarios() {
  return {
    seg: { ativo: true,  ini: "08:00", fim: "18:00" },
    ter: { ativo: true,  ini: "08:00", fim: "18:00" },
    qua: { ativo: true,  ini: "08:00", fim: "18:00" },
    qui: { ativo: true,  ini: "08:00", fim: "18:00" },
    sex: { ativo: true,  ini: "08:00", fim: "18:00" },
    sab: { ativo: true,  ini: "08:00", fim: "14:00" },
    dom: { ativo: false, ini: "",      fim: ""       },
  };
}

// ─── SEED ─────────────────────────────────────────────────────────────────────
function buildSeed() {
  const today = getToday();
  const hist = Array.from({ length: 10 }, (_, i) => ({
    id: "rv" + (i + 10),
    email: i % 2 === 0 ? "joao@email.com" : "pedro@email.com",
    nome:  i % 2 === 0 ? "João Ferreira"  : "Pedro Costa",
    bar:   i % 2 === 0 ? "bar1" : "bar2",
    svc:   ["sv1","sv2","sv3","sv4"][i % 4],
    data:  addDays(today, -(i + 1)),
    hora:  HORAS[(i * 2) % HORAS.length],
    status: "confirmado",
  }));

  return {
    superAdmin: { senha: "master2024" },
    barbearias: [
      {
        id: "b1", nome: "Atelier Dom",
        endereco: "Rua das Flores, 123 — Jardins, SP",
        telefone: "(11) 9 9999-0001",
        about: "Corte de precisão, acabamento impecável.",
        senha: "dom123", ativo: true,
        clientes: ["joao@email.com","pedro@email.com"],
        barbeiros: [
          { id:"bar1", nome:"Carlos Mendes", whatsapp:"5511999990001", esps:["Corte Clássico","Barba","Degradê"],
            horarios:{ seg:{ativo:true,ini:"08:00",fim:"18:00"}, ter:{ativo:true,ini:"08:00",fim:"18:00"}, qua:{ativo:true,ini:"08:00",fim:"18:00"}, qui:{ativo:true,ini:"08:00",fim:"18:00"}, sex:{ativo:true,ini:"08:00",fim:"18:00"}, sab:{ativo:true,ini:"08:00",fim:"14:00"}, dom:{ativo:false,ini:"",fim:""} },
            bloqueios:[] },
          { id:"bar2", nome:"Rafael Souza",  whatsapp:"5511999990002", esps:["Skin Fade","Navalhado"],
            horarios:{ seg:{ativo:true,ini:"09:00",fim:"19:00"}, ter:{ativo:true,ini:"09:00",fim:"19:00"}, qua:{ativo:true,ini:"09:00",fim:"19:00"}, qui:{ativo:true,ini:"09:00",fim:"19:00"}, sex:{ativo:true,ini:"09:00",fim:"19:00"}, sab:{ativo:false,ini:"",fim:""}, dom:{ativo:false,ini:"",fim:""} },
            bloqueios:[] },
        ],
        servicos: [
          { id:"sv1", nome:"Corte Clássico",  preco:55, dur:40 },
          { id:"sv2", nome:"Corte + Barba",   preco:85, dur:60 },
          { id:"sv3", nome:"Barba Navalhada", preco:45, dur:35 },
          { id:"sv4", nome:"Degradê",         preco:65, dur:45 },
        ],
        reservas: [
          { id:"rv1", email:"joao@email.com",  nome:"João Ferreira", bar:"bar1", svc:"sv1", data:today,             hora:"09:00", status:"confirmado" },
          { id:"rv2", email:"pedro@email.com", nome:"Pedro Costa",   bar:"bar2", svc:"sv2", data:today,             hora:"11:00", status:"confirmado" },
          { id:"rv3", email:"joao@email.com",  nome:"João Ferreira", bar:"bar1", svc:"sv4", data:addDays(today,1), hora:"14:00", status:"confirmado" },
          ...hist,
        ],
      },
      {
        id:"b2", nome:"Studio Nord",
        endereco:"Av. Paulista, 1578 — Bela Vista, SP",
        telefone:"(11) 9 9999-0004",
        about:"Estética contemporânea.",
        senha:"nord123", ativo:true,
        clientes:["joao@email.com"],
        barbeiros:[
          { id:"bar3", nome:"Matheus Costa", whatsapp:"5511999990004", esps:["Skin Fade"],
            horarios:defHorarios(), bloqueios:[] }
        ],
        servicos:[
          { id:"sv5", nome:"Skin Fade",   preco:70,  dur:45 },
          { id:"sv6", nome:"Pigmentação", preco:110, dur:70 },
        ],
        reservas:[],
      },
    ],
    usuarios:[
      { id:"u1", nome:"João Ferreira", email:"joao@email.com",  senha:"joao123"  },
      { id:"u2", nome:"Pedro Costa",   email:"pedro@email.com", senha:"pedro123" },
    ],
  };
}

// ─── CSS ──────────────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --w:#fff;--ow:#f5f5f7;--g100:#f0f0f0;--g200:#e8e8ed;--g300:#d1d1d6;
  --g400:#aeaeb2;--g500:#8e8e93;--g600:#636366;--g700:#3a3a3c;--g800:#1c1c1e;--g900:#111113;
  --blue:#0071e3;--blueh:#0077ed;--bluel:#e8f0fb;
  --green:#1a7f4b;--greenl:#e3f5ec;
  --red:#d93025;--redl:#fce8e6;
  --purple:#6d28d9;--purplel:#ede9fe;
  --f:-apple-system,"SF Pro Display","Inter","Helvetica Neue",sans-serif;
  --out:cubic-bezier(.16,1,.3,1);
}
body{font-family:var(--f);background:var(--w);color:var(--g900);-webkit-font-smoothing:antialiased;overflow-x:hidden}
::-webkit-scrollbar{width:5px;height:5px}
::-webkit-scrollbar-thumb{background:var(--g300);border-radius:3px}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes scaleIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:scale(1)}}
.fu{animation:fadeUp .5s var(--out) both}
.fi{animation:fadeIn .3s ease both}
.si{animation:scaleIn .32s var(--out) both}
.d1{animation-delay:.06s}.d2{animation-delay:.12s}.d3{animation-delay:.18s}
.d4{animation-delay:.24s}.d5{animation-delay:.30s}

/* NAV */
.nav{position:fixed;top:0;left:0;right:0;z-index:200;height:52px;display:flex;align-items:center;
  justify-content:space-between;padding:0 24px;
  backdrop-filter:blur(20px) saturate(180%);background:rgba(255,255,255,.86);
  border-bottom:1px solid rgba(0,0,0,.07)}
.nav.dk{background:rgba(17,17,19,.92);border-bottom-color:rgba(255,255,255,.08)}
.nav-logo{font-size:15px;font-weight:600;letter-spacing:-.3px;display:flex;align-items:center;gap:6px;color:var(--g900);cursor:pointer}
.nav.dk .nav-logo{color:#fff}

/* BUTTONS */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;font-family:var(--f);
  font-size:14px;font-weight:500;padding:9px 18px;border-radius:980px;border:none;cursor:pointer;
  transition:all .17s ease;text-decoration:none;white-space:nowrap;user-select:none;line-height:1}
.btn:disabled{opacity:.35;pointer-events:none}
.b-p{background:var(--blue);color:#fff}
.b-p:hover{background:var(--blueh);transform:translateY(-1px);box-shadow:0 4px 14px rgba(0,113,227,.3)}
.b-g{background:transparent;color:var(--blue)}.b-g:hover{background:var(--bluel)}
.b-n{background:var(--g100);color:var(--g800)}.b-n:hover{background:var(--g200)}
.b-dk{background:var(--g900);color:#fff}.b-dk:hover{background:var(--g700)}
.b-w{background:#fff;color:var(--g900)}.b-w:hover{background:var(--g100)}
.b-r{background:var(--redl);color:var(--red)}.b-r:hover{background:#fad0cb}
.b-wpp{background:#25D366;color:#fff}.b-wpp:hover{background:#20bc59}
.sm{font-size:12px;padding:6px 13px}
.lg{font-size:16px;padding:13px 26px}
.xl{font-size:16px;padding:15px 32px}
.sq{border-radius:11px}
.fw{width:100%}

/* INPUTS */
.lbl{display:block;font-size:11px;font-weight:600;color:var(--g500);letter-spacing:.2px;text-transform:uppercase;margin-bottom:6px}
.inp{width:100%;font-family:var(--f);font-size:15px;color:var(--g900);background:var(--w);
  border:1px solid var(--g200);border-radius:10px;padding:11px 14px;outline:none;
  transition:border-color .17s,box-shadow .17s;-webkit-appearance:none;appearance:none}
.inp:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(0,113,227,.1)}
.inp::placeholder{color:var(--g400)}
.inp.dk{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.13);color:#fff}
.inp.dk::placeholder{color:rgba(255,255,255,.3)}
.inp.dk:focus{border-color:rgba(255,255,255,.4);box-shadow:0 0 0 3px rgba(255,255,255,.06)}
.inp-sm{font-size:13px;padding:8px 11px;border-radius:8px}
select.inp{cursor:pointer}

/* CARDS */
.card{background:var(--w);border-radius:16px;border:1px solid var(--g200)}

/* PILLS */
.pill{display:inline-block;font-size:11px;font-weight:500;padding:3px 9px;border-radius:980px;background:var(--g100);color:var(--g600)}
.p-bl{background:var(--bluel);color:var(--blue)}
.p-gr{background:var(--greenl);color:var(--green)}
.p-re{background:var(--redl);color:var(--red)}
.p-pu{background:var(--purplel);color:var(--purple)}

/* TABLE ROWS */
.trow{display:grid;align-items:center;padding:10px 0;border-bottom:1px solid var(--g100);transition:background .12s}
.trow:last-child{border-bottom:none}
.trow:hover{background:var(--ow);margin:0 -14px;padding-left:14px;padding-right:14px;border-radius:8px}

/* SIDEBAR */
.sbi{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:7px;font-size:13px;
  font-weight:400;color:var(--g600);cursor:pointer;transition:all .13s;border:none;background:none;width:100%;text-align:left}
.sbi:hover{background:var(--g100);color:var(--g900)}
.sbi.on{background:var(--g100);color:var(--g900);font-weight:500}

/* STAT */
.stat{background:var(--ow);border-radius:14px;padding:18px 16px}

/* CALENDAR */
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:1px;background:var(--g200);border-radius:10px;overflow:hidden}
.cal-cell{background:var(--w);padding:6px 5px;min-height:66px;cursor:pointer;transition:background .11s}
.cal-cell:hover{background:var(--ow)}
.cal-cell.today{background:#f0f6ff}
.cal-cell.sel{outline:2px solid var(--blue);outline-offset:-1px;background:#e8f0fb}
.cal-cell.empty{background:var(--ow);cursor:default}
.cal-dot{width:5px;height:5px;border-radius:50%;display:inline-block;margin:1px}

/* BOOKING SELECTION */
.sel-opt{border:1px solid var(--g200);border-radius:12px;background:var(--w);padding:14px 16px;
  cursor:pointer;transition:all .15s ease}
.sel-opt:hover{border-color:var(--g400)}
.sel-opt.on{border-color:var(--blue);background:#f0f6ff;box-shadow:0 0 0 3px rgba(0,113,227,.08)}

/* TIME SLOTS */
.slot{border:1px solid var(--g200);border-radius:7px;background:var(--w);padding:8px 4px;
  cursor:pointer;font-size:12px;font-weight:500;color:var(--g700);text-align:center;transition:all .13s}
.slot:hover{border-color:var(--g400)}
.slot.on{border-color:var(--blue);background:#f0f6ff;color:var(--blue)}
.slot.taken{background:var(--g100);color:var(--g400);cursor:not-allowed;text-decoration:line-through}
.slot.blocked{background:var(--redl);color:var(--red);cursor:not-allowed;border-color:#fca99b}

/* DAY PILLS */
.dpill{display:flex;flex-direction:column;align-items:center;padding:8px 10px;border-radius:9px;
  border:1px solid var(--g200);cursor:pointer;transition:all .14s;min-width:46px}
.dpill:hover{border-color:var(--g400)}
.dpill.on{border-color:var(--blue);background:var(--blue);color:#fff}
.dpill.off{background:var(--g100);border-color:var(--g200);cursor:not-allowed;opacity:.45}

/* TOGGLE */
.toggle{width:36px;height:22px;border-radius:11px;border:none;cursor:pointer;position:relative;transition:background .17s;flex-shrink:0}
.toggle::after{content:'';position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .17s var(--out)}
.toggle.on{background:var(--blue)}.toggle.on::after{transform:translateX(14px)}
.toggle.off{background:var(--g300)}

/* MODAL */
.modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:500;display:flex;
  align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(4px)}
.modal{background:var(--w);border-radius:18px;width:100%;max-width:450px;padding:26px;
  box-shadow:0 20px 60px rgba(0,0,0,.18);animation:scaleIn .27s var(--out) both}

/* RADIO */
.radio{width:19px;height:19px;border-radius:50%;border:2px solid var(--g300);background:transparent;
  display:flex;align-items:center;justify-content:center;transition:all .15s;flex-shrink:0}
.radio.on{border-color:var(--blue);background:var(--blue)}

@media(max-width:680px){.hide-sm{display:none!important}}
`;

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function Styles() { return <style dangerouslySetInnerHTML={{ __html: CSS }} />; }

function Nav({ dark = false, right, onLogo }) {
  return (
    <nav className={`nav${dark ? " dk" : ""}`}>
      <Styles />
      <span className="nav-logo" onClick={onLogo}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M4 4l4-2 4 2 4-2 4 2v14l-4 2-4-2-4 2-4-2V4z"/>
        </svg>
        BarberOS
      </span>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>{right}</div>
    </nav>
  );
}

function Avt({ name = "?", size = 34, active = false }) {
  const ini = (name || "?").split(" ").filter(Boolean).map(w => w[0]).slice(0, 2).join("").toUpperCase() || "?";
  const bg  = active ? "rgba(0,113,227,.12)" : "#f0f0f5";
  const col = active ? "var(--blue)" : "var(--g600)";
  return (
    <div style={{ width: size, height: size, borderRadius: Math.round(size * .26), background: bg, color: col, display: "flex", alignItems: "center", justifyContent: "center", fontSize: Math.round(size * .32), fontWeight: 700, flexShrink: 0 }}>
      {ini}
    </div>
  );
}

function RadioDot({ on }) {
  return (
    <div className={`radio${on ? " on" : ""}`}>
      {on && <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#fff" }} />}
    </div>
  );
}

function Err({ msg }) {
  if (!msg) return null;
  return <p style={{ fontSize: 13, color: "var(--red)", marginTop: 4 }}>{msg}</p>;
}

function FInput({ label, value, onChange, type = "text", placeholder = "", onEnter, dark = false, style = {} }) {
  return (
    <div style={style}>
      {label && <label className="lbl" style={dark ? { color: "rgba(255,255,255,.3)" } : {}}>{label}</label>}
      <input
        className={`inp${dark ? " dk" : ""}`}
        type={type} placeholder={placeholder} value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={e => e.key === "Enter" && onEnter && onEnter()}
      />
    </div>
  );
}

function OR() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "4px 0" }}>
      <div style={{ flex: 1, height: 1, background: "var(--g200)" }} />
      <span style={{ fontSize: 12, color: "var(--g400)" }}>ou</span>
      <div style={{ flex: 1, height: 1, background: "var(--g200)" }} />
    </div>
  );
}

function GoogleBtn({ onClick }) {
  return (
    <button className="btn b-n fw sq" style={{ height: 44, gap: 10, fontSize: 14 }} onClick={onClick}>
      <svg width="17" height="17" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
      Continuar com Google
    </button>
  );
}

function DemoBox({ items, onPick, dark = false }) {
  const bg  = dark ? "rgba(255,255,255,.05)" : "var(--ow)";
  const sep = dark ? "rgba(255,255,255,.07)" : "var(--g200)";
  const lc  = dark ? "rgba(255,255,255,.5)"  : "var(--g700)";
  const rc  = dark ? "rgba(255,255,255,.3)"  : "var(--g400)";
  const tc  = dark ? "rgba(255,255,255,.22)" : "var(--g400)";
  return (
    <div style={{ marginTop: 8, padding: "10px 13px", background: bg, borderRadius: 10, border: dark ? "1px solid rgba(255,255,255,.07)" : "none" }}>
      <p style={{ fontSize: 10, fontWeight: 700, color: tc, textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 8 }}>Demo</p>
      {items.map(([a, b]) => (
        <div key={a} onClick={() => onPick(a, b)}
          style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: `1px solid ${sep}`, cursor: "pointer" }}>
          <span style={{ fontSize: 12, color: lc }}>{a}</span>
          <span style={{ fontSize: 11, fontFamily: "monospace", color: rc }}>{b}</span>
        </div>
      ))}
    </div>
  );
}

function AuthShell({ dark = false, onBack, children }) {
  return (
    <div style={{ minHeight: "100vh", background: dark ? "var(--g900)" : "var(--ow)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <Nav dark={dark} right={
        <button className="btn b-g sm" style={dark ? { color: "rgba(255,255,255,.5)" } : {}} onClick={onBack}>← Início</button>
      } />
      <div className="si" style={{ width: "100%", maxWidth: 400 }}>
        <div style={{ background: dark ? "rgba(255,255,255,.05)" : "var(--w)", borderRadius: 20, border: `1px solid ${dark ? "rgba(255,255,255,.1)" : "var(--g200)"}`, padding: "38px 34px", boxShadow: dark ? "none" : "0 8px 32px rgba(0,0,0,.07)" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

function AHead({ label, title, action }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 26 }}>
      <div>
        <p style={{ fontSize: 11, fontWeight: 700, color: "var(--g400)", textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 5 }}>{label}</p>
        <h1 style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-.8px" }}>{title}</h1>
      </div>
      {action && <div style={{ marginTop: 4 }}>{action}</div>}
    </div>
  );
}

function ACard({ children, style = {} }) {
  return <div className="card" style={{ padding: "16px 18px", ...style }}>{children}</div>;
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [db, setDb]    = useState(() => buildSeed());
  const [view, setV]   = useState("landing");
  const [cliente, setCl] = useState(null);
  const [bid, setBid]    = useState(null);
  const [bookBid, setBookBid] = useState(null);
  const [bookRes, setBookRes] = useState(null);

  const upDb = fn => setDb(prev => { const n = JSON.parse(JSON.stringify(prev)); fn(n); return n; });
  const getB = id  => db.barbearias.find(b => b.id === id);
  const minhasBarbearias = cliente
    ? db.barbearias.filter(b => b.ativo && b.clientes.includes(cliente.email))
    : [];

  if (view === "landing")       return <Landing  onClient={() => setV("c-login")} onAdmin={() => setV("a-login")} />;
  if (view === "c-login")       return <CLogin   db={db} onLogin={u => { setCl(u); setV("c-home"); }} onReg={() => setV("c-reg")} onBack={() => setV("landing")} />;
  if (view === "c-reg")         return <CReg     db={db} upDb={upDb} onDone={u => { setCl(u); setV("c-home"); }} onBack={() => setV("c-login")} />;
  if (view === "c-home")        return <CHome    barbearias={minhasBarbearias} user={cliente} db={db} onBook={id => { setBookBid(id); setV("booking"); }} onLogout={() => { setCl(null); setV("landing"); }} />;
  if (view === "a-login")       return <ALogin   db={db} onLogin={id => { setBid(id); setV("a-panel"); }} onMaster={() => setV("m-login")} onBack={() => setV("landing")} />;
  if (view === "m-login")       return <MLogin   db={db} onLogin={() => setV("m-panel")} onBack={() => setV("a-login")} />;
  if (view === "m-panel")       return <MPanel   db={db} upDb={upDb} onLogout={() => setV("landing")} />;
  if (view === "a-panel")       return <APanel   b={getB(bid)} upDb={upDb} onLogout={() => { setBid(null); setV("landing"); }} />;
  if (view === "booking")       return <Booking  b={getB(bookBid)} user={cliente} upDb={upDb} onBack={() => setV("c-home")} onDone={r => { setBookRes(r); setV("confirm"); }} />;
  if (view === "confirm")       return <Confirm  b={getB(bookBid)} res={bookRes} onBack={() => setV("c-home")} />;
  return null;
}

// ─── LANDING ──────────────────────────────────────────────────────────────────
function Landing({ onClient, onAdmin }) {
  return (
    <div style={{ minHeight: "100vh", background: "var(--w)" }}>
      <Nav right={
        <>
          <button className="btn b-g sm" onClick={onClient}>Área do Cliente</button>
          <button className="btn b-n sm" onClick={onAdmin}>Admin</button>
        </>
      } />
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "100px 24px 60px", textAlign: "center", background: "linear-gradient(160deg,#fafafa 0%,#fff 55%)" }}>
        <div className="fu"><span className="pill">Plataforma de Gestão</span></div>
        <h1 className="fu d1" style={{ fontSize: "clamp(42px,7vw,70px)", fontWeight: 700, letterSpacing: "-2px", lineHeight: 1, margin: "14px 0 16px", maxWidth: 660 }}>
          Seu próximo corte,<br /><span style={{ color: "var(--blue)" }}>agendado agora.</span>
        </h1>
        <p className="fu d2" style={{ fontSize: 17, color: "var(--g500)", maxWidth: 370, lineHeight: 1.65, marginBottom: 40 }}>
          Plataforma completa para gestão de barbearias e agendamentos.
        </p>
        <div className="fu d3" style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          <button className="btn b-dk xl" onClick={onClient}>Área do Cliente</button>
          <button className="btn b-g xl" onClick={onAdmin}>Painel Admin</button>
        </div>
      </div>
    </div>
  );
}

// ─── CLIENT LOGIN ─────────────────────────────────────────────────────────────
function CLogin({ db, onLogin, onReg, onBack }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro]   = useState("");

  const go = () => {
    const u = db.usuarios.find(u => u.email === email.trim() && u.senha === senha);
    if (u) onLogin(u); else setErro("E-mail ou senha incorretos.");
  };

  return (
    <AuthShell onBack={onBack}>
      <p style={{ fontSize: 11, fontWeight: 700, color: "var(--g400)", textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 6 }}>Área do Cliente</p>
      <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-.7px", marginBottom: 22 }}>Entrar</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <GoogleBtn onClick={() => onLogin(db.usuarios[0])} />
        <OR />
        <FInput label="E-mail" placeholder="seu@email.com" value={email} onChange={v => { setEmail(v); setErro(""); }} onEnter={go} />
        <FInput label="Senha" type="password" placeholder="••••••••" value={senha} onChange={v => { setSenha(v); setErro(""); }} onEnter={go} />
        <Err msg={erro} />
        <button className="btn b-p fw sq" style={{ height: 44, fontSize: 15 }} onClick={go} disabled={!email || !senha}>Entrar</button>
        <p style={{ textAlign: "center", fontSize: 13, color: "var(--g500)" }}>
          Não tem conta?{" "}
          <button className="btn b-g sm" style={{ padding: "2px 6px" }} onClick={onReg}>Criar conta</button>
        </p>
        <DemoBox items={[["joao@email.com","joao123"],["pedro@email.com","pedro123"]]} onPick={(e, s) => { setEmail(e); setSenha(s); setErro(""); }} />
      </div>
    </AuthShell>
  );
}

// ─── CLIENT REGISTER ──────────────────────────────────────────────────────────
function CReg({ db, upDb, onDone, onBack }) {
  const [f, setF] = useState({ nome: "", email: "", senha: "", conf: "" });
  const [erro, setErro] = useState("");
  const set = k => v => setF(p => ({ ...p, [k]: v }));

  const go = () => {
    if (!f.nome || !f.email || !f.senha) return setErro("Preencha todos os campos.");
    if (f.senha !== f.conf) return setErro("Senhas não conferem.");
    if (f.senha.length < 6) return setErro("Senha mínima: 6 caracteres.");
    if (db.usuarios.find(u => u.email === f.email.trim())) return setErro("E-mail já cadastrado.");
    const u = { id: uid(), nome: f.nome, email: f.email.trim(), senha: f.senha };
    upDb(d => d.usuarios.push(u));
    onDone(u);
  };

  return (
    <AuthShell onBack={onBack}>
      <p style={{ fontSize: 11, fontWeight: 700, color: "var(--g400)", textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 6 }}>Área do Cliente</p>
      <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-.7px", marginBottom: 22 }}>Criar conta</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <GoogleBtn onClick={() => { const u = { id: uid(), nome: "Usuário Google", email: `g${Date.now()}@gmail.com`, senha: "" }; upDb(d => d.usuarios.push(u)); onDone(u); }} />
        <OR />
        <FInput label="Nome" placeholder="Seu nome completo" value={f.nome} onChange={set("nome")} />
        <FInput label="E-mail" placeholder="seu@email.com" value={f.email} onChange={v => { set("email")(v); setErro(""); }} />
        <FInput label="Senha" type="password" placeholder="Mínimo 6 caracteres" value={f.senha} onChange={set("senha")} />
        <FInput label="Confirmar senha" type="password" placeholder="Repita a senha" value={f.conf} onChange={set("conf")} onEnter={go} />
        <Err msg={erro} />
        <button className="btn b-p fw sq" style={{ height: 44, fontSize: 15 }} onClick={go} disabled={!f.nome || !f.email || !f.senha || !f.conf}>Criar conta</button>
        <p style={{ textAlign: "center", fontSize: 13, color: "var(--g500)" }}>
          Já tem conta?{" "}
          <button className="btn b-g sm" style={{ padding: "2px 6px" }} onClick={onBack}>Entrar</button>
        </p>
      </div>
    </AuthShell>
  );
}

// ─── CLIENT HOME ──────────────────────────────────────────────────────────────
function CHome({ barbearias, user, db, onBook, onLogout }) {
  const today = getToday();
  const futuras = db.barbearias
    .flatMap(b => b.reservas.filter(r => r.email === user?.email && r.data >= today).map(r => ({ ...r, bNome: b.nome, bId: b.id })))
    .sort((a, c) => a.data.localeCompare(c.data) || a.hora.localeCompare(c.hora));

  return (
    <div style={{ minHeight: "100vh", background: "var(--ow)" }}>
      <Nav right={
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Avt name={user?.nome || "?"} size={28} />
          <button className="btn b-g sm" onClick={onLogout}>Sair</button>
        </div>
      } />
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "74px 20px 60px" }}>
        <div className="fu" style={{ marginBottom: 36 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--g400)", textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 6 }}>Bem-vindo de volta</p>
          <h1 style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-1px" }}>{user?.nome?.split(" ")[0]} 👋</h1>
        </div>

        <p style={{ fontSize: 13, fontWeight: 600, color: "var(--g700)", marginBottom: 14 }}>Suas barbearias</p>
        {barbearias.length === 0 ? (
          <div className="card" style={{ padding: "30px 24px", textAlign: "center", marginBottom: 30 }}>
            <p style={{ fontSize: 20, marginBottom: 10 }}>✂️</p>
            <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>Nenhuma barbearia ainda</p>
            <p style={{ fontSize: 13, color: "var(--g400)", lineHeight: 1.7 }}>
              Informe seu e-mail <strong style={{ color: "var(--g600)" }}>{user?.email}</strong> para a barbearia te adicionar.
            </p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 12, marginBottom: 36 }}>
            {barbearias.map((b, i) => (
              <div key={b.id} className={`card fu d${Math.min(i + 1, 5)}`} style={{ padding: 20 }}>
                <div style={{ display: "flex", gap: 11, alignItems: "center", marginBottom: 11 }}>
                  <Avt name={b.nome} size={40} />
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 600 }}>{b.nome}</p>
                    <p style={{ fontSize: 12, color: "var(--g400)", marginTop: 1 }}>{b.about}</p>
                  </div>
                </div>
                <p style={{ fontSize: 12, color: "var(--g500)", marginBottom: 12 }}>📍 {b.endereco}</p>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 14 }}>
                  {b.barbeiros.map(br => <span key={br.id} className="pill">{br.nome.split(" ")[0]}</span>)}
                </div>
                <button className="btn b-dk sm fw" onClick={() => onBook(b.id)}>Agendar →</button>
              </div>
            ))}
          </div>
        )}

        {futuras.length > 0 && (
          <>
            <p style={{ fontSize: 13, fontWeight: 600, color: "var(--g700)", marginBottom: 14 }}>Próximos agendamentos</p>
            <div className="card" style={{ padding: "4px 18px" }}>
              {futuras.slice(0, 5).map(r => {
                const b   = db.barbearias.find(x => x.id === r.bId);
                const bar = b?.barbeiros.find(x => x.id === r.bar);
                const svc = b?.servicos.find(x => x.id === r.svc);
                return (
                  <div key={r.id} className="trow" style={{ gridTemplateColumns: "1fr auto" }}>
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 500 }}>{r.bNome}</p>
                      <p style={{ fontSize: 12, color: "var(--g400)", marginTop: 2 }}>{svc?.nome} · {bar?.nome.split(" ")[0]}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ fontSize: 12, fontWeight: 500, color: "var(--g700)" }}>{dowLabel(r.data)}, {fmtDate(r.data)}</p>
                      <p style={{ fontSize: 14, fontWeight: 700, color: "var(--blue)", marginTop: 1 }}>{r.hora}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        <div style={{ marginTop: 22, padding: "12px 16px", background: "var(--bluel)", borderRadius: 11, display: "flex", gap: 10, alignItems: "center" }}>
          <span>ℹ️</span>
          <p style={{ fontSize: 13, color: "var(--blue)" }}>Seu e-mail de cadastro: <strong>{user?.email}</strong></p>
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN LOGIN ──────────────────────────────────────────────────────────────
function ALogin({ db, onLogin, onMaster, onBack }) {
  const [nome, setNome]   = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro]   = useState("");

  const go = () => {
    const b = db.barbearias.find(b => b.ativo && b.senha === senha && b.nome.toLowerCase().includes(nome.toLowerCase().trim()));
    if (b) onLogin(b.id); else setErro("Credenciais incorretas ou barbearia inativa.");
  };

  return (
    <AuthShell dark onBack={onBack}>
      <p style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,.3)", textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 6 }}>Acesso Exclusivo</p>
      <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-.7px", color: "#fff", marginBottom: 22 }}>Painel Admin</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
        <FInput label="Nome da Barbearia" placeholder="Ex: Atelier Dom" value={nome} onChange={v => { setNome(v); setErro(""); }} dark onEnter={go} />
        <FInput label="Senha" type="password" placeholder="••••••••" value={senha} onChange={v => { setSenha(v); setErro(""); }} dark onEnter={go} />
        {erro && <p style={{ fontSize: 13, color: "#ff6b6b" }}>{erro}</p>}
        <button className="btn b-w fw sq" style={{ height: 44, fontSize: 15 }} onClick={go} disabled={!nome || !senha}>Acessar Painel</button>
        <DemoBox items={[["Atelier Dom","dom123"],["Studio Nord","nord123"]]} onPick={(n, s) => { setNome(n); setSenha(s); setErro(""); }} dark />
        <div style={{ textAlign: "center", paddingTop: 4 }}>
          <button className="btn b-g sm" style={{ color: "rgba(255,255,255,.35)", fontSize: 12 }} onClick={onMaster}>Acesso Super Admin →</button>
        </div>
      </div>
    </AuthShell>
  );
}

// ─── MASTER LOGIN ─────────────────────────────────────────────────────────────
function MLogin({ db, onLogin, onBack }) {
  const [s, setS] = useState("");
  const [e, setE] = useState("");
  const go = () => { if (db.superAdmin.senha === s) onLogin(); else setE("Senha incorreta."); };

  return (
    <AuthShell dark onBack={onBack}>
      <div style={{ fontSize: 30, marginBottom: 14 }}>🛡️</div>
      <p style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,.3)", textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 6 }}>Nível Master</p>
      <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-.7px", color: "#fff", marginBottom: 22 }}>Super Admin</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <FInput label="Senha Master" type="password" placeholder="••••••••" value={s} onChange={v => { setS(v); setE(""); }} dark onEnter={go} />
        {e && <p style={{ fontSize: 13, color: "#ff6b6b" }}>{e}</p>}
        <button className="btn b-w fw sq" style={{ height: 44, fontSize: 15 }} onClick={go} disabled={!s}>Entrar</button>
        <p style={{ fontSize: 11, color: "rgba(255,255,255,.2)", textAlign: "center" }}>Demo: master2024</p>
      </div>
    </AuthShell>
  );
}

// ─── MASTER PANEL ─────────────────────────────────────────────────────────────
function MPanel({ db, upDb, onLogout }) {
  const [modal, setModal] = useState(false);
  const [f, setF] = useState({ nome: "", endereco: "", telefone: "", about: "", senha: "", conf: "" });
  const [erro, setErro] = useState("");
  const [ok, setOk]     = useState("");
  const set = k => v => setF(p => ({ ...p, [k]: v }));

  const cadastrar = () => {
    if (!f.nome || !f.senha) return setErro("Nome e senha obrigatórios.");
    if (f.senha !== f.conf) return setErro("Senhas não conferem.");
    if (db.barbearias.find(b => b.nome.toLowerCase() === f.nome.toLowerCase().trim())) return setErro("Nome já existe.");
    upDb(d => d.barbearias.push({ id: uid(), nome: f.nome.trim(), endereco: f.endereco, telefone: f.telefone, about: f.about || "Barbearia no BarberOS.", senha: f.senha, ativo: true, clientes: [], barbeiros: [], servicos: [], reservas: [] }));
    setModal(false); setF({ nome:"",endereco:"",telefone:"",about:"",senha:"",conf:"" }); setErro("");
    setOk("Cadastrada!"); setTimeout(() => setOk(""), 3000);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--ow)" }}>
      <Styles />
      <nav className="nav" style={{ background: "rgba(109,40,217,.92)", borderBottomColor: "rgba(255,255,255,.1)" }}>
        <span className="nav-logo" style={{ color: "#fff" }}>🛡️ BarberOS — Super Admin</span>
        <button className="btn sm" style={{ background: "rgba(255,255,255,.15)", color: "#fff" }} onClick={onLogout}>Sair</button>
      </nav>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "72px 20px 60px" }}>
        <div className="fu" style={{ marginBottom: 28 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--g400)", textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 5 }}>Painel Master</p>
          <h1 style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-.8px" }}>Gestão de Barbearias</h1>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 28 }}>
          {[
            { l: "Barbearias Ativas", v: db.barbearias.filter(b => b.ativo).length },
            { l: "Total de Clientes",  v: [...new Set(db.barbearias.flatMap(b => b.clientes))].length },
            { l: "Total de Reservas",  v: db.barbearias.reduce((a, b) => a + b.reservas.length, 0) },
          ].map(({ l, v }) => (
            <div key={l} className="stat">
              <p style={{ fontSize: 10, fontWeight: 700, color: "var(--g400)", textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 7 }}>{l}</p>
              <p style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-.8px" }}>{v}</p>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: "var(--g700)" }}>Barbearias</p>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            {ok && <span style={{ fontSize: 13, color: "var(--green)" }}>✓ {ok}</span>}
            <button className="btn b-p sm" onClick={() => setModal(true)}>+ Nova barbearia</button>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {db.barbearias.map(b => (
            <div key={b.id} className="card" style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 13 }}>
              <Avt name={b.nome} size={40} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 3 }}>
                  <p style={{ fontSize: 14, fontWeight: 600 }}>{b.nome}</p>
                  <span className={`pill ${b.ativo ? "p-gr" : "p-re"}`}>{b.ativo ? "Ativa" : "Inativa"}</span>
                </div>
                <p style={{ fontSize: 12, color: "var(--g400)" }}>{b.endereco} · {b.barbeiros.length} barbeiros · {b.clientes.length} clientes · {b.reservas.length} reservas</p>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <button className={`toggle ${b.ativo ? "on" : "off"}`} onClick={() => upDb(d => { const i = d.barbearias.findIndex(x => x.id === b.id); d.barbearias[i].ativo = !d.barbearias[i].ativo; })} />
                <button className="btn b-r sm" onClick={() => { if (window.confirm(`Remover "${b.nome}"?`)) upDb(d => { d.barbearias = d.barbearias.filter(x => x.id !== b.id); }); }}>Remover</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {modal && (
        <div className="modal-bg" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700 }}>Cadastrar Barbearia</h3>
              <button className="btn b-n sm" style={{ borderRadius: "50%", width: 30, height: 30, padding: 0 }} onClick={() => { setModal(false); setErro(""); }}>✕</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <FInput label="Nome *" placeholder="Ex: Barbearia Silva" value={f.nome} onChange={set("nome")} />
              <FInput label="Endereço" placeholder="Rua, número, cidade" value={f.endereco} onChange={set("endereco")} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <FInput label="Telefone" placeholder="(11) 9 xxxx-xxxx" value={f.telefone} onChange={set("telefone")} />
                <FInput label="Descrição" placeholder="Frase curta" value={f.about} onChange={set("about")} />
                <FInput label="Senha *" type="password" placeholder="Mínimo 6" value={f.senha} onChange={set("senha")} />
                <FInput label="Confirmar *" type="password" placeholder="Repita" value={f.conf} onChange={set("conf")} onEnter={cadastrar} />
              </div>
            </div>
            <Err msg={erro} />
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button className="btn b-p sq" style={{ flex: 1, height: 42 }} onClick={cadastrar} disabled={!f.nome || !f.senha || !f.conf}>Cadastrar</button>
              <button className="btn b-n sq" style={{ height: 42 }} onClick={() => { setModal(false); setErro(""); }}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── ADMIN PANEL SHELL ────────────────────────────────────────────────────────
function APanel({ b, upDb, onLogout }) {
  const [tab, setTab] = useState("dashboard");
  if (!b) return <div style={{ padding: 40, fontFamily: "sans-serif" }}>Barbearia não encontrada.</div>;

  const TABS = [
    { id: "dashboard",  icon: "📊", label: "Dashboard"     },
    { id: "calendario", icon: "📅", label: "Calendário"    },
    { id: "reservas",   icon: "📋", label: "Reservas"      },
    { id: "clientes",   icon: "👥", label: "Clientes"      },
    { id: "barbeiros",  icon: "✂️", label: "Barbeiros"     },
    { id: "servicos",   icon: "💈", label: "Serviços"      },
    { id: "config",     icon: "⚙️", label: "Configurações" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--ow)" }}>
      <Styles />
      <aside style={{ width: 206, background: "var(--w)", borderRight: "1px solid var(--g200)", display: "flex", flexDirection: "column", padding: "0 8px", position: "sticky", top: 0, height: "100vh", flexShrink: 0, overflowY: "auto" }}>
        <div style={{ padding: "14px 8px 11px", borderBottom: "1px solid var(--g100)", marginBottom: 7 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "var(--g400)", textTransform: "uppercase", letterSpacing: ".4px", marginBottom: 3 }}>BarberOS</div>
          <div style={{ fontSize: 13, fontWeight: 600 }}>{b.nome}</div>
          <span className="pill p-gr" style={{ marginTop: 5 }}>Admin</span>
        </div>
        <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 1, paddingTop: 3 }}>
          {TABS.map(t => (
            <button key={t.id} className={`sbi${tab === t.id ? " on" : ""}`} onClick={() => setTab(t.id)}>
              <span>{t.icon}</span>{t.label}
            </button>
          ))}
        </nav>
        <div style={{ padding: "6px 0 14px" }}>
          <div style={{ height: 1, background: "var(--g200)", marginBottom: 5 }} />
          <button className="sbi" style={{ color: "var(--g400)" }} onClick={onLogout}>🚪 Sair</button>
        </div>
      </aside>

      <main style={{ flex: 1, overflowY: "auto", padding: "34px 38px", minWidth: 0 }}>
        <Styles />
        {tab === "dashboard"  && <TabDash      b={b} />}
        {tab === "calendario" && <TabCalendario b={b} upDb={upDb} />}
        {tab === "reservas"   && <TabReservas   b={b} upDb={upDb} />}
        {tab === "clientes"   && <TabClientes   b={b} upDb={upDb} />}
        {tab === "barbeiros"  && <TabBarbeiros  b={b} upDb={upDb} />}
        {tab === "servicos"   && <TabServicos   b={b} upDb={upDb} />}
        {tab === "config"     && <TabConfig     b={b} upDb={upDb} />}
      </main>
    </div>
  );
}

// ─── TAB: DASHBOARD ───────────────────────────────────────────────────────────
function TabDash({ b }) {
  const [per, setPer] = useState("7d");
  const today = getToday();

  const fromDate = per === "7d" ? addDays(today, -7) : per === "30d" ? addDays(today, -30) : per === "90d" ? addDays(today, -90) : addDays(today, -365);
  const filtered  = b.reservas.filter(r => r.data >= fromDate && r.data <= today);
  const receita   = filtered.reduce((a, r) => a + (b.servicos.find(s => s.id === r.svc)?.preco || 0), 0);
  const hoje      = b.reservas.filter(r => r.data === today);
  const prox7     = b.reservas.filter(r => r.data >= today && r.data <= addDays(today, 7));

  const chartData = Array.from({ length: 7 }, (_, i) => {
    const d  = addDays(today, -(6 - i));
    const rs = b.reservas.filter(r => r.data === d);
    return { lbl: fmtShort(d), rev: rs.reduce((a, r) => a + (b.servicos.find(s => s.id === r.svc)?.preco || 0), 0) };
  });
  const maxRev = Math.max(...chartData.map(d => d.rev), 1);

  return (
    <div className="fi">
      <AHead label="Visão Geral" title="Dashboard" action={
        <div style={{ display: "flex", gap: 5 }}>
          {[["7d","7d"],["30d","30d"],["90d","3m"],["12m","1a"]].map(([k, l]) => (
            <button key={k} className={`btn sm ${per === k ? "b-dk" : "b-n"}`} style={{ borderRadius: 7 }} onClick={() => setPer(k)}>{l}</button>
          ))}
        </div>
      } />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 18 }}>
        {[
          { l: "Receita",  v: `R$ ${receita}`, u: "estimado" },
          { l: "Reservas", v: filtered.length,  u: "no período" },
          { l: "Hoje",     v: hoje.length,      u: "agendados" },
          { l: "Próx. 7d", v: prox7.length,     u: "agendados" },
        ].map(({ l, v, u }) => (
          <div key={l} className="stat">
            <p style={{ fontSize: 10, fontWeight: 700, color: "var(--g400)", textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 6 }}>{l}</p>
            <p style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-.6px", lineHeight: 1, marginBottom: 2 }}>{v}</p>
            <p style={{ fontSize: 11, color: "var(--g400)" }}>{u}</p>
          </div>
        ))}
      </div>

      <ACard style={{ marginBottom: 16 }}>
        <p style={{ fontSize: 13, fontWeight: 600, color: "var(--g700)", marginBottom: 14 }}>Receita — últimos 7 dias</p>
        <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 74 }}>
          {chartData.map(d => (
            <div key={d.lbl} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <span style={{ fontSize: 9, color: "var(--g400)" }}>R${d.rev}</span>
              <div style={{ width: "100%", background: d.rev > 0 ? "var(--blue)" : "var(--g200)", borderRadius: "3px 3px 0 0", height: `${Math.max((d.rev / maxRev) * 50, d.rev > 0 ? 5 : 3)}px`, transition: "height .4s var(--out)" }} />
              <span style={{ fontSize: 9, color: "var(--g500)" }}>{d.lbl}</span>
            </div>
          ))}
        </div>
      </ACard>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
        <ACard>
          <p style={{ fontSize: 13, fontWeight: 600, color: "var(--g700)", marginBottom: 11 }}>Por barbeiro</p>
          {b.barbeiros.length === 0 && <p style={{ fontSize: 12, color: "var(--g400)" }}>Nenhum barbeiro.</p>}
          {b.barbeiros.map(bar => {
            const rs  = filtered.filter(r => r.bar === bar.id);
            const rev = rs.reduce((a, r) => a + (b.servicos.find(s => s.id === r.svc)?.preco || 0), 0);
            return (
              <div key={bar.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: "1px solid var(--g100)" }}>
                <span style={{ fontSize: 13 }}>{bar.nome.split(" ")[0]}</span>
                <div style={{ display: "flex", gap: 5 }}>
                  <span className="pill p-bl">{rs.length} at.</span>
                  <span className="pill p-gr">R$ {rev}</span>
                </div>
              </div>
            );
          })}
        </ACard>
        <ACard>
          <p style={{ fontSize: 13, fontWeight: 600, color: "var(--g700)", marginBottom: 11 }}>Serviços populares</p>
          {b.servicos.filter(sv => filtered.some(r => r.svc === sv.id)).length === 0 && <p style={{ fontSize: 12, color: "var(--g400)" }}>Sem dados.</p>}
          {b.servicos.map(sv => {
            const cnt = filtered.filter(r => r.svc === sv.id).length;
            if (!cnt) return null;
            return (
              <div key={sv.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: "1px solid var(--g100)" }}>
                <span style={{ fontSize: 13 }}>{sv.nome}</span>
                <span className="pill p-pu">{cnt}×</span>
              </div>
            );
          })}
        </ACard>
      </div>

      <ACard>
        <p style={{ fontSize: 13, fontWeight: 600, color: "var(--g700)", marginBottom: 12 }}>Reservas de hoje</p>
        {hoje.length === 0 ? <p style={{ fontSize: 13, color: "var(--g400)" }}>Nenhuma reserva hoje.</p> :
          hoje.sort((a, c) => a.hora.localeCompare(c.hora)).map(r => {
            const bar = b.barbeiros.find(x => x.id === r.bar);
            const svc = b.servicos.find(x => x.id === r.svc);
            return (
              <div key={r.id} className="trow" style={{ gridTemplateColumns: "34px 1fr auto" }}>
                <Avt name={r.nome} size={34} />
                <div>
                  <p style={{ fontSize: 14, fontWeight: 500 }}>{r.nome}</p>
                  <p style={{ fontSize: 12, color: "var(--g400)", marginTop: 1 }}>{svc?.nome} · {bar?.nome.split(" ")[0]}</p>
                </div>
                <p style={{ fontSize: 15, fontWeight: 700, color: "var(--blue)" }}>{r.hora}</p>
              </div>
            );
          })
        }
      </ACard>
    </div>
  );
}

// ─── TAB: CALENDÁRIO ──────────────────────────────────────────────────────────
function TabCalendario({ b, upDb }) {
  const now = new Date();
  const [cal, setCal]     = useState({ y: now.getFullYear(), m: now.getMonth() });
  const [selDay, setSelDay] = useState(getToday());
  const [bBar, setBBar]   = useState(b.barbeiros[0]?.id || "");
  const [bHora, setBHora] = useState("");

  const first = new Date(cal.y, cal.m, 1).getDay();
  const last  = new Date(cal.y, cal.m + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: last }, (_, i) => i + 1)];
  while (cells.length % 7 !== 0) cells.push(null);

  const toIso = d => !d ? "" : `${cal.y}-${String(cal.m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  const selRes = b.reservas.filter(r => r.data === selDay).sort((a, c) => a.hora.localeCompare(c.hora));

  const addBlock = () => {
    if (!bHora || !bBar) return;
    upDb(d => {
      const bi  = d.barbearias.findIndex(x => x.id === b.id);
      const bri = d.barbearias[bi].barbeiros.findIndex(x => x.id === bBar);
      if (!d.barbearias[bi].barbeiros[bri].bloqueios) d.barbearias[bi].barbeiros[bri].bloqueios = [];
      d.barbearias[bi].barbeiros[bri].bloqueios.push({ id: uid(), data: selDay, hora: bHora });
    });
    setBHora("");
  };

  const remBlock = (barId, blId) => upDb(d => {
    const bi  = d.barbearias.findIndex(x => x.id === b.id);
    const bri = d.barbearias[bi].barbeiros.findIndex(x => x.id === barId);
    d.barbearias[bi].barbeiros[bri].bloqueios = d.barbearias[bi].barbeiros[bri].bloqueios.filter(x => x.id !== blId);
  });

  const today = getToday();

  return (
    <div className="fi">
      <AHead label="Agenda" title="Calendário" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 16 }}>
        <ACard>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <button className="btn b-n sm" onClick={() => setCal(p => { const d = new Date(p.y, p.m - 1, 1); return { y: d.getFullYear(), m: d.getMonth() }; })}>‹</button>
            <p style={{ fontSize: 14, fontWeight: 600 }}>{MESES[cal.m]} {cal.y}</p>
            <button className="btn b-n sm" onClick={() => setCal(p => { const d = new Date(p.y, p.m + 1, 1); return { y: d.getFullYear(), m: d.getMonth() }; })}>›</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", marginBottom: 5 }}>
            {["D","S","T","Q","Q","S","S"].map((d, i) => (
              <div key={i} style={{ textAlign: "center", fontSize: 11, fontWeight: 600, color: "var(--g400)", padding: "3px 0" }}>{d}</div>
            ))}
          </div>
          <div className="cal-grid">
            {cells.map((d, i) => {
              const iso = toIso(d);
              const rs  = d ? b.reservas.filter(r => r.data === iso) : [];
              return (
                <div key={i} className={`cal-cell${!d ? " empty" : ""}${iso === today ? " today" : ""}${iso === selDay && d ? " sel" : ""}`} onClick={() => d && setSelDay(iso)}>
                  {d && (
                    <>
                      <p style={{ fontSize: 11, fontWeight: iso === selDay ? 700 : 400, color: iso === selDay ? "var(--blue)" : "var(--g700)", marginBottom: 2 }}>{d}</p>
                      <div>
                        {rs.slice(0, 3).map((_, j) => <span key={j} className="cal-dot" style={{ background: "var(--blue)" }} />)}
                        {rs.length > 3 && <span style={{ fontSize: 9, color: "var(--blue)" }}>+{rs.length - 3}</span>}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </ACard>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <ACard>
            <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 3 }}>{dowLabel(selDay)}, {fmtDate(selDay)}</p>
            <p style={{ fontSize: 11, color: "var(--g400)", marginBottom: 12 }}>{selRes.length} reserva{selRes.length !== 1 ? "s" : ""}</p>
            {selRes.length === 0 ? <p style={{ fontSize: 12, color: "var(--g400)" }}>Nenhuma reserva.</p> :
              selRes.map(r => {
                const bar = b.barbeiros.find(x => x.id === r.bar);
                const svc = b.servicos.find(x => x.id === r.svc);
                return (
                  <div key={r.id} style={{ display: "flex", gap: 9, padding: "7px 0", borderBottom: "1px solid var(--g100)" }}>
                    <p style={{ fontSize: 13, fontWeight: 700, color: "var(--blue)", minWidth: 34 }}>{r.hora}</p>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 500 }}>{r.nome}</p>
                      <p style={{ fontSize: 11, color: "var(--g400)" }}>{svc?.nome} · {bar?.nome.split(" ")[0]}</p>
                    </div>
                  </div>
                );
              })
            }
          </ACard>

          <ACard>
            <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>🔒 Travar horário</p>
            {b.barbeiros.length > 0 ? (
              <>
                <div style={{ marginBottom: 8 }}>
                  <label className="lbl">Barbeiro</label>
                  <select className="inp inp-sm" value={bBar} onChange={e => setBBar(e.target.value)}>
                    {b.barbeiros.map(bar => <option key={bar.id} value={bar.id}>{bar.nome.split(" ")[0]}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: 10 }}>
                  <label className="lbl">Horário</label>
                  <select className="inp inp-sm" value={bHora} onChange={e => setBHora(e.target.value)}>
                    <option value="">Selecionar...</option>
                    {HORAS.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
                <button className="btn b-r sm fw sq" onClick={addBlock} disabled={!bHora}>+ Travar</button>
              </>
            ) : <p style={{ fontSize: 12, color: "var(--g400)" }}>Nenhum barbeiro cadastrado.</p>}

            {b.barbeiros.map(bar => {
              const bls = (bar.bloqueios || []).filter(bl => bl.data === selDay);
              if (!bls.length) return null;
              return (
                <div key={bar.id} style={{ marginTop: 11 }}>
                  <p style={{ fontSize: 11, fontWeight: 600, color: "var(--g500)", marginBottom: 5 }}>{bar.nome.split(" ")[0]}</p>
                  {bls.map(bl => (
                    <div key={bl.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 9px", background: "var(--redl)", borderRadius: 7, marginBottom: 4 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "var(--red)" }}>{bl.hora}</span>
                      <button className="btn sm" style={{ background: "transparent", color: "var(--red)", padding: "1px 5px" }} onClick={() => remBlock(bar.id, bl.id)}>✕</button>
                    </div>
                  ))}
                </div>
              );
            })}
          </ACard>
        </div>
      </div>
    </div>
  );
}

// ─── TAB: RESERVAS ────────────────────────────────────────────────────────────
function TabReservas({ b, upDb }) {
  const [fil, setFil] = useState("");
  const list = b.reservas.filter(r => !fil || r.data === fil).sort((a, c) => a.data.localeCompare(c.data) || a.hora.localeCompare(c.hora));
  const cancel = id => upDb(d => { const i = d.barbearias.findIndex(x => x.id === b.id); d.barbearias[i].reservas = d.barbearias[i].reservas.filter(r => r.id !== id); });

  return (
    <div className="fi">
      <AHead label="Agenda" title="Reservas" />
      <div style={{ display: "flex", gap: 10, marginBottom: 16, alignItems: "center" }}>
        <input type="date" className="inp inp-sm" style={{ maxWidth: 180 }} value={fil} onChange={e => setFil(e.target.value)} />
        {fil && <button className="btn b-g sm" onClick={() => setFil("")}>Limpar</button>}
        <span style={{ fontSize: 12, color: "var(--g400)" }}>{list.length} reserva{list.length !== 1 ? "s" : ""}</span>
      </div>
      <ACard style={{ padding: "4px 16px" }}>
        {list.length === 0 ? <p style={{ padding: "14px 0", fontSize: 13, color: "var(--g400)" }}>Nenhuma reserva.</p> :
          list.map(r => {
            const bar = b.barbeiros.find(x => x.id === r.bar);
            const svc = b.servicos.find(x => x.id === r.svc);
            return (
              <div key={r.id} className="trow" style={{ gridTemplateColumns: "32px 1fr auto", gap: 11 }}>
                <Avt name={r.nome} size={32} />
                <div>
                  <p style={{ fontSize: 13, fontWeight: 500 }}>{r.nome}</p>
                  <div style={{ display: "flex", gap: 5, marginTop: 3, flexWrap: "wrap", alignItems: "center" }}>
                    <span className="pill">{bar?.nome.split(" ")[0]}</span>
                    <span className="pill">{svc?.nome}</span>
                    <span className="pill p-bl">R$ {svc?.preco}</span>
                    <span style={{ fontSize: 11, color: "var(--g400)" }}>{r.email}</span>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontSize: 12, fontWeight: 500, color: "var(--g700)" }}>{dowLabel(r.data)}, {fmtDate(r.data)}</p>
                    <p style={{ fontSize: 14, fontWeight: 700, color: "var(--blue)", marginTop: 1 }}>{r.hora}</p>
                  </div>
                  <button className="btn b-r sm" onClick={() => cancel(r.id)}>Cancelar</button>
                </div>
              </div>
            );
          })
        }
      </ACard>
    </div>
  );
}

// ─── TAB: CLIENTES ────────────────────────────────────────────────────────────
function TabClientes({ b, upDb }) {
  const [email, setEmail] = useState("");
  const [erro, setErro]   = useState("");
  const [ok, setOk]       = useState("");

  const add = () => {
    const e = email.trim().toLowerCase();
    if (!e) return;
    if (b.clientes.includes(e)) return setErro("E-mail já cadastrado.");
    upDb(d => { const i = d.barbearias.findIndex(x => x.id === b.id); d.barbearias[i].clientes.push(e); });
    setEmail(""); setErro(""); setOk("Adicionado!"); setTimeout(() => setOk(""), 2500);
  };

  const rem = e => upDb(d => { const i = d.barbearias.findIndex(x => x.id === b.id); d.barbearias[i].clientes = d.barbearias[i].clientes.filter(c => c !== e); });

  return (
    <div className="fi">
      <AHead label="Gestão" title="Clientes" />
      <ACard style={{ marginBottom: 16 }}>
        <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Adicionar cliente</p>
        <p style={{ fontSize: 13, color: "var(--g500)", marginBottom: 13, lineHeight: 1.65 }}>O cliente precisa estar cadastrado na plataforma. Informe o e-mail dele para que visualize esta barbearia.</p>
        <div style={{ display: "flex", gap: 10 }}>
          <input className="inp" placeholder="cliente@email.com" value={email} onChange={e => { setEmail(e.target.value); setErro(""); }} onKeyDown={e => e.key === "Enter" && add()} style={{ flex: 1 }} />
          <button className="btn b-p sq" onClick={add} disabled={!email}>Adicionar</button>
        </div>
        <Err msg={erro} />
        {ok && <p style={{ fontSize: 13, color: "var(--green)", marginTop: 8 }}>✓ {ok}</p>}
      </ACard>
      <ACard style={{ padding: "4px 16px" }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: "var(--g500)", padding: "9px 0 4px" }}>{b.clientes.length} cliente{b.clientes.length !== 1 ? "s" : ""}</p>
        {b.clientes.length === 0 ? <p style={{ fontSize: 13, color: "var(--g400)", padding: "8px 0" }}>Nenhum cliente.</p> :
          b.clientes.map(e => {
            const cnt = b.reservas.filter(r => r.email === e).length;
            return (
              <div key={e} className="trow" style={{ gridTemplateColumns: "32px 1fr auto", gap: 11 }}>
                <Avt name={e} size={32} />
                <div>
                  <p style={{ fontSize: 13, fontWeight: 500 }}>{e}</p>
                  <p style={{ fontSize: 11, color: "var(--g400)", marginTop: 1 }}>{cnt} agendamento{cnt !== 1 ? "s" : ""}</p>
                </div>
                <button className="btn b-r sm" onClick={() => rem(e)}>Remover</button>
              </div>
            );
          })
        }
      </ACard>
    </div>
  );
}

// ─── TAB: BARBEIROS ───────────────────────────────────────────────────────────
function TabBarbeiros({ b, upDb }) {
  const [f, setF]   = useState({ nome: "", whatsapp: "", esps: "" });
  const [ed, setEd] = useState(null);
  const [hMod, setHMod] = useState(null);
  const [ok, setOk] = useState(false);
  const set = k => v => setF(p => ({ ...p, [k]: v }));

  const save = () => {
    if (!f.nome) return;
    const esps = f.esps.split(",").map(s => s.trim()).filter(Boolean);
    upDb(d => {
      const i = d.barbearias.findIndex(x => x.id === b.id);
      if (ed) {
        const j = d.barbearias[i].barbeiros.findIndex(x => x.id === ed);
        d.barbearias[i].barbeiros[j] = { ...d.barbearias[i].barbeiros[j], nome: f.nome, whatsapp: f.whatsapp, esps };
        setEd(null);
      } else {
        d.barbearias[i].barbeiros.push({ id: uid(), nome: f.nome, whatsapp: f.whatsapp, esps, horarios: defHorarios(), bloqueios: [] });
      }
    });
    setF({ nome: "", whatsapp: "", esps: "" }); setOk(true); setTimeout(() => setOk(false), 2000);
  };

  const saveHorarios = (barId, h) => {
    upDb(d => {
      const i = d.barbearias.findIndex(x => x.id === b.id);
      const j = d.barbearias[i].barbeiros.findIndex(x => x.id === barId);
      d.barbearias[i].barbeiros[j].horarios = h;
    });
    setHMod(null);
  };

  return (
    <div className="fi">
      <AHead label="Equipe" title="Barbeiros" />
      <ACard style={{ marginBottom: 16 }}>
        <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 13 }}>{ed ? "Editar barbeiro" : "Novo barbeiro"}</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <FInput label="Nome completo" placeholder="Carlos Mendes" value={f.nome} onChange={set("nome")} />
          <FInput label="WhatsApp (DDI)" placeholder="5511999990000" value={f.whatsapp} onChange={set("whatsapp")} />
          <div style={{ gridColumn: "span 2" }}>
            <FInput label="Especialidades (separadas por vírgula)" placeholder="Degradê, Barba, Skin Fade" value={f.esps} onChange={set("esps")} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 11, alignItems: "center" }}>
          <button className="btn b-p sm sq" onClick={save} disabled={!f.nome}>{ed ? "Salvar" : "Adicionar"}</button>
          {ed && <button className="btn b-g sm" onClick={() => { setEd(null); setF({ nome:"",whatsapp:"",esps:"" }); }}>Cancelar</button>}
          {ok && <span style={{ fontSize: 12, color: "var(--green)" }}>✓ Salvo</span>}
        </div>
      </ACard>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))", gap: 10 }}>
        {b.barbeiros.map(bar => (
          <div key={bar.id} className="card" style={{ padding: 18 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 11 }}>
              <Avt name={bar.nome} size={38} />
              <div>
                <p style={{ fontSize: 14, fontWeight: 600 }}>{bar.nome}</p>
                <p style={{ fontSize: 11, color: "var(--g400)", marginTop: 1 }}>{bar.whatsapp}</p>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 11 }}>
              {bar.esps.map(e => <span key={e} className="pill">{e}</span>)}
            </div>
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 13 }}>
              {Object.entries(bar.horarios || {}).map(([k, v]) => (
                <span key={k} className={`pill ${v.ativo ? "p-gr" : "p-re"}`} style={{ fontSize: 10 }}>{k.slice(0, 3)}</span>
              ))}
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="btn b-n sm" onClick={() => { setEd(bar.id); setF({ nome: bar.nome, whatsapp: bar.whatsapp, esps: bar.esps.join(", ") }); }}>Editar</button>
              <button className="btn b-p sm" onClick={() => setHMod(bar.id)}>🕐 Horários</button>
              <button className="btn b-r sm" onClick={() => upDb(d => { const i = d.barbearias.findIndex(x => x.id === b.id); d.barbearias[i].barbeiros = d.barbearias[i].barbeiros.filter(x => x.id !== bar.id); })}>✕</button>
            </div>
          </div>
        ))}
      </div>

      {hMod && <ModalHorarios bar={b.barbeiros.find(x => x.id === hMod)} onSave={h => saveHorarios(hMod, h)} onClose={() => setHMod(null)} />}
    </div>
  );
}

function ModalHorarios({ bar, onSave, onClose }) {
  const DIAS = [
    { k:"seg", l:"Segunda" },{ k:"ter", l:"Terça"   },{ k:"qua", l:"Quarta" },
    { k:"qui", l:"Quinta"  },{ k:"sex", l:"Sexta"   },{ k:"sab", l:"Sábado" },
    { k:"dom", l:"Domingo" },
  ];
  const [h, setH] = useState(() => JSON.parse(JSON.stringify(bar.horarios || defHorarios())));
  const set = (k, field, val) => setH(p => ({ ...p, [k]: { ...p[k], [field]: val } }));

  return (
    <div className="modal-bg" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ fontSize: 17, fontWeight: 700 }}>Horários — {bar.nome.split(" ")[0]}</h3>
          <button className="btn b-n sm" style={{ borderRadius: "50%", width: 28, height: 28, padding: 0 }} onClick={onClose}>✕</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {DIAS.map(({ k, l }) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 11px", background: "var(--ow)", borderRadius: 9 }}>
              <button className={`toggle ${h[k]?.ativo ? "on" : "off"}`} onClick={() => set(k, "ativo", !h[k]?.ativo)} />
              <span style={{ fontSize: 13, fontWeight: 500, width: 62, color: "var(--g700)" }}>{l}</span>
              {h[k]?.ativo ? (
                <div style={{ display: "flex", gap: 6, alignItems: "center", flex: 1 }}>
                  <select className="inp inp-sm" style={{ flex: 1 }} value={h[k]?.ini || "08:00"} onChange={e => set(k, "ini", e.target.value)}>
                    {HORAS.map(hr => <option key={hr} value={hr}>{hr}</option>)}
                  </select>
                  <span style={{ fontSize: 12, color: "var(--g400)" }}>–</span>
                  <select className="inp inp-sm" style={{ flex: 1 }} value={h[k]?.fim || "18:00"} onChange={e => set(k, "fim", e.target.value)}>
                    {HORAS.map(hr => <option key={hr} value={hr}>{hr}</option>)}
                  </select>
                </div>
              ) : <span style={{ fontSize: 12, color: "var(--g400)" }}>Não atende</span>}
            </div>
          ))}
        </div>
        <button className="btn b-p fw sq" style={{ height: 42, marginTop: 16 }} onClick={() => onSave(h)}>Salvar</button>
      </div>
    </div>
  );
}

// ─── TAB: SERVIÇOS ────────────────────────────────────────────────────────────
function TabServicos({ b, upDb }) {
  const [f, setF]   = useState({ nome: "", preco: "", dur: "" });
  const [ed, setEd] = useState(null);
  const [ok, setOk] = useState(false);
  const set = k => v => setF(p => ({ ...p, [k]: v }));

  const save = () => {
    if (!f.nome || !f.preco) return;
    upDb(d => {
      const i = d.barbearias.findIndex(x => x.id === b.id);
      if (ed) {
        const j = d.barbearias[i].servicos.findIndex(x => x.id === ed);
        d.barbearias[i].servicos[j] = { ...d.barbearias[i].servicos[j], nome: f.nome, preco: +f.preco, dur: +f.dur };
        setEd(null);
      } else {
        d.barbearias[i].servicos.push({ id: uid(), nome: f.nome, preco: +f.preco, dur: +f.dur });
      }
    });
    setF({ nome: "", preco: "", dur: "" }); setOk(true); setTimeout(() => setOk(false), 2000);
  };

  return (
    <div className="fi">
      <AHead label="Catálogo" title="Serviços & Preços" />
      <ACard style={{ marginBottom: 16 }}>
        <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 13 }}>{ed ? "Editar" : "Novo serviço"}</p>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 10 }}>
          <FInput label="Nome" placeholder="Corte + Barba" value={f.nome} onChange={set("nome")} />
          <FInput label="Preço (R$)" placeholder="60" type="number" value={f.preco} onChange={set("preco")} />
          <FInput label="Duração (min)" placeholder="45" type="number" value={f.dur} onChange={set("dur")} onEnter={save} />
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 11, alignItems: "center" }}>
          <button className="btn b-p sm sq" onClick={save} disabled={!f.nome || !f.preco}>{ed ? "Salvar" : "Adicionar"}</button>
          {ed && <button className="btn b-g sm" onClick={() => { setEd(null); setF({ nome:"",preco:"",dur:"" }); }}>Cancelar</button>}
          {ok && <span style={{ fontSize: 12, color: "var(--green)" }}>✓ Salvo</span>}
        </div>
      </ACard>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 10 }}>
        {b.servicos.map(s => (
          <div key={s.id} className="card" style={{ padding: 16 }}>
            <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 6 }}>{s.nome}</p>
            <p style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-.6px", lineHeight: 1, marginBottom: 3 }}>R$ {s.preco}</p>
            <p style={{ fontSize: 12, color: "var(--g400)", marginBottom: 13 }}>⏱ {s.dur} min</p>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="btn b-n sm" onClick={() => { setEd(s.id); setF({ nome: s.nome, preco: String(s.preco), dur: String(s.dur) }); }}>Editar</button>
              <button className="btn b-r sm" onClick={() => upDb(d => { const i = d.barbearias.findIndex(x => x.id === b.id); d.barbearias[i].servicos = d.barbearias[i].servicos.filter(x => x.id !== s.id); })}>✕</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── TAB: CONFIG ──────────────────────────────────────────────────────────────
function TabConfig({ b, upDb }) {
  const [f, setF] = useState({ nome: b.nome, endereco: b.endereco, telefone: b.telefone, about: b.about, senha: "" });
  const [ok, setOk] = useState(false);
  const set = k => v => setF(p => ({ ...p, [k]: v }));

  const save = () => {
    upDb(d => {
      const i = d.barbearias.findIndex(x => x.id === b.id);
      Object.assign(d.barbearias[i], { nome: f.nome, endereco: f.endereco, telefone: f.telefone, about: f.about, ...(f.senha ? { senha: f.senha } : {}) });
    });
    setOk(true); setTimeout(() => setOk(false), 2500);
  };

  return (
    <div className="fi">
      <AHead label="Configurações" title="Barbearia" />
      <ACard style={{ maxWidth: 480 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
          <FInput label="Nome" value={f.nome} onChange={set("nome")} />
          <FInput label="Endereço" value={f.endereco} onChange={set("endereco")} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <FInput label="Telefone" value={f.telefone} onChange={set("telefone")} />
            <FInput label="Descrição" value={f.about} onChange={set("about")} />
          </div>
          <FInput label="Nova Senha (vazio = manter)" type="password" placeholder="••••••••" value={f.senha} onChange={set("senha")} onEnter={save} />
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 16, alignItems: "center" }}>
          <button className="btn b-p sq" onClick={save}>Salvar</button>
          {ok && <span style={{ fontSize: 12, color: "var(--green)" }}>✓ Salvo</span>}
        </div>
      </ACard>
    </div>
  );
}

// ─── BOOKING ──────────────────────────────────────────────────────────────────
function Booking({ b, user, upDb, onBack, onDone }) {
  const [step, setStep] = useState(1);
  const [bar,  setBar]  = useState(null);
  const [svc,  setSvc]  = useState(null);
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");

  if (!b) return null;

  const key    = data ? dowKey(data) : "";
  const hBar   = bar?.horarios?.[key];
  const iniIdx = hBar?.ativo ? HORAS.indexOf(hBar.ini) : -1;
  const fimIdx = hBar?.ativo ? HORAS.indexOf(hBar.fim) : -1;
  const horasOK = HORAS.filter((_, i) => iniIdx >= 0 && i >= iniIdx && i <= fimIdx);
  const taken   = b.reservas.filter(r => r.data === data && r.bar === bar?.id).map(r => r.hora);
  const blocked = bar ? (bar.bloqueios || []).filter(bl => bl.data === data).map(bl => bl.hora) : [];

  const confirm = () => {
    const r = { id: uid(), email: user.email, nome: user.nome, bar: bar.id, svc: svc.id, data, hora, status: "confirmado" };
    upDb(d => { const i = d.barbearias.findIndex(x => x.id === b.id); d.barbearias[i].reservas.push(r); });
    onDone(r);
  };

  const STEPS = ["Barbeiro","Serviço","Data & Hora","Confirmar"];

  return (
    <div style={{ minHeight: "100vh", background: "var(--ow)" }}>
      <Styles />
      <Nav right={<button className="btn b-g sm" onClick={onBack}>← Voltar</button>} />
      <div style={{ maxWidth: 540, margin: "0 auto", padding: "70px 20px 60px" }}>

        {/* Step indicator */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: 32 }}>
          {STEPS.map((l, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", border: `2px solid ${i + 1 <= step ? "var(--blue)" : "var(--g300)"}`, background: i + 1 < step ? "var(--blue)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: i + 1 < step ? "#fff" : i + 1 === step ? "var(--blue)" : "var(--g400)", transition: "all .22s" }}>
                  {i + 1 < step ? "✓" : i + 1}
                </div>
                <span className="hide-sm" style={{ fontSize: 12, fontWeight: i + 1 === step ? 600 : 400, color: i + 1 === step ? "var(--g900)" : "var(--g400)" }}>{l}</span>
              </div>
              {i < STEPS.length - 1 && <div className="hide-sm" style={{ width: 18, height: 1, background: i + 1 < step ? "var(--blue)" : "var(--g300)", margin: "0 6px" }} />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="fu">
            <p style={{ fontSize: 11, fontWeight: 700, color: "var(--g400)", textTransform: "uppercase", letterSpacing: ".3px", marginBottom: 5 }}>{b.nome}</p>
            <h2 style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-.8px", marginBottom: 22 }}>Escolha o barbeiro</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 22 }}>
              {b.barbeiros.map(x => (
                <div key={x.id} className={`sel-opt${bar?.id === x.id ? " on" : ""}`} onClick={() => setBar(x)} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Avt name={x.nome} size={40} active={bar?.id === x.id} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 14, fontWeight: 500 }}>{x.nome}</p>
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 4 }}>
                      {x.esps.map(e => <span key={e} className="pill" style={{ fontSize: 10 }}>{e}</span>)}
                    </div>
                  </div>
                  <RadioDot on={bar?.id === x.id} />
                </div>
              ))}
            </div>
            <button className="btn b-p lg" disabled={!bar} onClick={() => setStep(2)}>Continuar →</button>
          </div>
        )}

        {step === 2 && (
          <div className="fu">
            <h2 style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-.8px", marginBottom: 22 }}>Escolha o serviço</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 22 }}>
              {b.servicos.map(x => (
                <div key={x.id} className={`sel-opt${svc?.id === x.id ? " on" : ""}`} onClick={() => setSvc(x)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 500 }}>{x.nome}</p>
                    <p style={{ fontSize: 12, color: "var(--g400)", marginTop: 3 }}>⏱ {x.dur} min</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                    <p style={{ fontSize: 18, fontWeight: 700 }}>R$ {x.preco}</p>
                    <RadioDot on={svc?.id === x.id} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn b-n lg" onClick={() => setStep(1)}>← Voltar</button>
              <button className="btn b-p lg" disabled={!svc} onClick={() => setStep(3)}>Continuar →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="fu">
            <h2 style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-.8px", marginBottom: 22 }}>Data e horário</h2>
            <label className="lbl" style={{ marginBottom: 9 }}>Dia</label>
            <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4, marginBottom: 22, scrollbarWidth: "none" }}>
              {nextDays(14).map(d => {
                const k  = dowKey(d);
                const ok = bar?.horarios?.[k]?.ativo;
                return (
                  <div key={d} className={`dpill${data === d ? " on" : ""}${!ok ? " off" : ""}`} onClick={() => ok && (setData(d), setHora(""))}>
                    <span style={{ fontSize: 10, fontWeight: 600, opacity: .7, marginBottom: 1 }}>{dowLabel(d).slice(0, 3)}</span>
                    <span style={{ fontSize: 12, fontWeight: 700 }}>{fmtShort(d)}</span>
                  </div>
                );
              })}
            </div>

            {data && (
              <>
                <label className="lbl" style={{ marginBottom: 9 }}>Horário {hBar?.ativo ? `(${hBar.ini} – ${hBar.fim})` : ""}</label>
                {horasOK.length === 0
                  ? <p style={{ fontSize: 13, color: "var(--g400)", marginBottom: 18 }}>Barbeiro não atende neste dia.</p>
                  : (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(62px,1fr))", gap: 6, marginBottom: 22 }}>
                      {horasOK.map(h => {
                        const isTaken   = taken.includes(h);
                        const isBlocked = blocked.includes(h);
                        return (
                          <div key={h} className={`slot${hora === h ? " on" : ""}${isTaken ? " taken" : ""}${isBlocked ? " blocked" : ""}`}
                            onClick={() => !isTaken && !isBlocked && setHora(h)}>
                            {h}
                          </div>
                        );
                      })}
                    </div>
                  )
                }
              </>
            )}

            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn b-n lg" onClick={() => setStep(2)}>← Voltar</button>
              <button className="btn b-p lg" disabled={!data || !hora} onClick={() => setStep(4)}>Continuar →</button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="fu">
            <h2 style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-.8px", marginBottom: 22 }}>Confirmar</h2>
            <div style={{ background: "var(--g900)", borderRadius: 14, padding: "16px 20px", marginBottom: 20 }}>
              {[
                { l:"Cliente",  v: user?.nome },
                { l:"Barbeiro", v: bar?.nome },
                { l:"Serviço",  v: `${svc?.nome} — R$ ${svc?.preco}` },
                { l:"Data",     v: `${dowLabel(data)}, ${fmtDate(data)}` },
                { l:"Horário",  v: hora },
              ].map(({ l, v }, i, arr) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: i < arr.length - 1 ? "1px solid rgba(255,255,255,.07)" : "none" }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,.32)", textTransform: "uppercase", letterSpacing: ".2px" }}>{l}</span>
                  <span style={{ fontSize: 14, color: "rgba(255,255,255,.82)", fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn b-n lg" onClick={() => setStep(3)}>← Voltar</button>
              <button className="btn b-p lg" onClick={confirm}>✓ Confirmar</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── CONFIRM ──────────────────────────────────────────────────────────────────
function Confirm({ b, res: r, onBack }) {
  if (!b || !r) return null;
  const bar = b.barbeiros.find(x => x.id === r.bar);
  const svc = b.servicos.find(x => x.id === r.svc);
  const msg = `🗓 *Nova Reserva — ${b.nome}*\n\n👤 ${r.nome}\n✂️ ${svc?.nome}\n💰 R$ ${svc?.preco}\n📅 ${dowLabel(r.data)}, ${fmtDate(r.data)}\n⏰ ${r.hora}\n\nAté lá! 👊`;

  return (
    <div style={{ minHeight: "100vh", background: "var(--ow)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <Styles />
      <Nav right={<button className="btn b-g sm" onClick={onBack}>Minha Área</button>} />
      <div className="si" style={{ width: "100%", maxWidth: 400 }}>
        <div className="card" style={{ padding: "38px 32px", boxShadow: "0 8px 32px rgba(0,0,0,.07)", textAlign: "center" }}>
          <div style={{ width: 54, height: 54, borderRadius: "50%", background: "var(--greenl)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-.5px", marginBottom: 5 }}>Reserva confirmada!</h2>
          <p style={{ fontSize: 14, color: "var(--g500)", marginBottom: 22, lineHeight: 1.65 }}>
            Agendado em <strong style={{ color: "var(--g700)" }}>{b.nome}</strong>.
          </p>
          <div style={{ background: "var(--ow)", borderRadius: 11, padding: "13px 15px", marginBottom: 20, textAlign: "left" }}>
            {[
              { l:"Barbeiro", v: bar?.nome },
              { l:"Serviço",  v: svc?.nome },
              { l:"Valor",    v: `R$ ${svc?.preco}` },
              { l:"Data",     v: `${dowLabel(r.data)}, ${fmtDate(r.data)}` },
              { l:"Horário",  v: r.hora },
            ].map(({ l, v }, i, arr) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--g200)" : "none" }}>
                <span style={{ fontSize: 11, color: "var(--g400)", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".2px" }}>{l}</span>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>
          <a href={wppLink(bar?.whatsapp, msg)} target="_blank" rel="noopener noreferrer"
            className="btn b-wpp fw sq" style={{ height: 42, fontSize: 14, textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 7, marginBottom: 8 }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.541 5.875L.057 23.882a.75.75 0 00.917.914l6.187-1.482A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.7-.499-5.25-1.373l-.376-.214-3.893.932.949-3.791-.235-.388A9.945 9.945 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
            </svg>
            Notificar Barbeiro (WhatsApp)
          </a>
          <button className="btn b-g fw" style={{ fontSize: 14 }} onClick={onBack}>Voltar à minha área</button>
        </div>
      </div>
    </div>
  );
}
