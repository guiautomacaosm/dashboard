
// =============================================================
// ENDORFINA CLUB – Assessoria de Corrida
// Aplicação React completa em arquivo único
// =============================================================

const { useState, useEffect, useMemo, useCallback, useRef } = React;
const {
  LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend
} = Recharts;

// ─── PALETA DE CORES ──────────────────────────────────────────
const C = {
  black: '#000000',
  green: '#00A859',
  greenDark: '#007A40',
  greenLight: '#00C96A',
  white: '#FFFFFF',
  card: '#111111',
  card2: '#1a1a1a',
  border: '#222222',
  muted: '#666666',
  danger: '#EF4444',
  warn: '#F59E0B',
  text2: '#AAAAAA',
};

// ─── ESTILOS BASE ─────────────────────────────────────────────
const S = {
  sidebar: {
    width: 260,
    minHeight: '100vh',
    background: '#0a0a0a',
    borderRight: `1px solid ${C.border}`,
    display: 'flex',
    flexDirection: 'column',
    position: 'fixed',
    top: 0, left: 0,
    zIndex: 100,
    overflowY: 'auto',
  },
  main: {
    marginLeft: 260,
    minHeight: '100vh',
    background: C.black,
    display: 'flex',
    flexDirection: 'column',
  },
  card: {
    background: C.card,
    border: `1px solid ${C.border}`,
    borderRadius: 12,
    padding: 20,
  },
  input: {
    background: '#111',
    border: `1px solid ${C.border}`,
    borderRadius: 8,
    color: C.white,
    padding: '8px 12px',
    fontSize: 14,
    outline: 'none',
    width: '100%',
    transition: 'border-color 0.2s',
  },
  btn: {
    background: C.green,
    color: C.white,
    border: 'none',
    borderRadius: 8,
    padding: '8px 16px',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    transition: 'all 0.2s',
    fontFamily: 'Inter, sans-serif',
  },
  btnGhost: {
    background: 'transparent',
    color: C.text2,
    border: `1px solid ${C.border}`,
    borderRadius: 8,
    padding: '8px 16px',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    transition: 'all 0.2s',
    fontFamily: 'Inter, sans-serif',
  },
  btnDanger: {
    background: 'transparent',
    color: C.danger,
    border: `1px solid ${C.danger}22`,
    borderRadius: 8,
    padding: '6px 12px',
    fontSize: 12,
    fontWeight: 500,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    transition: 'all 0.2s',
    fontFamily: 'Inter, sans-serif',
  },
  modal: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.85)',
    zIndex: 999,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backdropFilter: 'blur(4px)',
  },
  modalBox: {
    background: C.card,
    border: `1px solid ${C.border}`,
    borderRadius: 16,
    padding: 28,
    width: '100%',
    maxWidth: 520,
    maxHeight: '90vh',
    overflowY: 'auto',
  },
  label: {
    display: 'block',
    fontSize: 12,
    fontWeight: 600,
    color: C.text2,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  th: {
    padding: '10px 12px',
    textAlign: 'left',
    fontSize: 11,
    fontWeight: 600,
    color: C.muted,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    borderBottom: `1px solid ${C.border}`,
    whiteSpace: 'nowrap',
  },
  td: {
    padding: '10px 12px',
    fontSize: 13,
    color: C.white,
    borderBottom: `1px solid #1a1a1a`,
  },
};

// ─── DADOS DE EXEMPLO ─────────────────────────────────────────
const SAMPLE_ALUNOS = [
  {
    id: 'a1', nome: 'Ana Beatriz Lima', idade: 32, cidade: 'São Paulo', telefone: '(11) 98765-4321',
    email: 'ana.lima@email.com', plano: 'Elite', dataInicio: '2024-01-15', status: 'ativo',
    foto: 'https://i.pravatar.cc/150?img=47', mensalidade: 350,
  },
  {
    id: 'a2', nome: 'Carlos Mendes', idade: 28, cidade: 'Campinas', telefone: '(19) 91234-5678',
    email: 'carlos.mendes@email.com', plano: 'Performance', dataInicio: '2024-03-01', status: 'ativo',
    foto: 'https://i.pravatar.cc/150?img=68', mensalidade: 250,
  },
  {
    id: 'a3', nome: 'Fernanda Rocha', idade: 41, cidade: 'Santos', telefone: '(13) 97654-3210',
    email: 'fernanda.rocha@email.com', plano: 'Básico', dataInicio: '2023-08-10', status: 'ativo',
    foto: 'https://i.pravatar.cc/150?img=45', mensalidade: 180,
  },
];

const SAMPLE_PROVAS_PASSADAS = {
  a1: [
    { id: 'p1', data: '2025-10-12', nome: 'Maratona SP', distancia: 42.195, tempo: '03:58:22', pace: '5:38' },
    { id: 'p2', data: '2025-07-06', nome: 'Meia SP', distancia: 21.097, tempo: '01:52:10', pace: '5:19' },
    { id: 'p3', data: '2025-04-20', nome: '10k Night Run', distancia: 10, tempo: '00:49:30', pace: '4:57' },
    { id: 'p4', data: '2025-01-05', nome: 'Corrida de Reis 5k', distancia: 5, tempo: '00:23:15', pace: '4:39' },
  ],
  a2: [
    { id: 'p5', data: '2025-11-02', nome: 'Maratona Poa', distancia: 42.195, tempo: '03:22:14', pace: '4:47' },
    { id: 'p6', data: '2025-08-17', nome: 'Meia Campinas', distancia: 21.097, tempo: '01:37:45', pace: '4:38' },
    { id: 'p7', data: '2025-05-11', nome: '10k Corre Campinas', distancia: 10, tempo: '00:41:50', pace: '4:11' },
  ],
  a3: [
    { id: 'p8', data: '2025-09-28', nome: '21k Santos', distancia: 21.097, tempo: '02:15:00', pace: '6:24' },
    { id: 'p9', data: '2025-06-01', nome: '10k Praia Grande', distancia: 10, tempo: '00:58:20', pace: '5:50' },
  ],
};

const SAMPLE_PROVAS_FUTURAS = {
  a1: [
    { id: 'f1', data: '2026-06-07', nome: 'Maratona do Rio', distancia: 42.195, objTempo: '03:50:00', objPace: '5:27' },
    { id: 'f2', data: '2026-08-23', nome: 'Buenos Aires 21k', distancia: 21.097, objTempo: '01:48:00', objPace: '5:06' },
  ],
  a2: [
    { id: 'f3', data: '2026-07-12', nome: 'Ultramarathon 50k', distancia: 50, objTempo: '05:30:00', objPace: '6:36' },
  ],
  a3: [
    { id: 'f4', data: '2026-06-20', nome: '21k Santos 2026', distancia: 21.097, objTempo: '02:05:00', objPace: '5:56' },
  ],
};

const MESES = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const DIAS_SEMANA = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];

// ─── UTILITÁRIOS ──────────────────────────────────────────────
function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function paceToSecs(pace) {
  // "4:57" -> segundos/km
  const [m, s] = (pace || '').split(':').map(Number);
  return (m || 0) * 60 + (s || 0);
}

function secsToTime(totalSecs) {
  const h = Math.floor(totalSecs / 3600);
  const m = Math.floor((totalSecs % 3600) / 60);
  const s = Math.floor(totalSecs % 60);
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function timeToPaceSecs(time, distKm) {
  if (!time || !distKm) return 0;
  const parts = time.split(':').map(Number);
  let totalSecs = 0;
  if (parts.length === 3) totalSecs = parts[0]*3600 + parts[1]*60 + parts[2];
  else if (parts.length === 2) totalSecs = parts[0]*60 + parts[1];
  return totalSecs / distKm;
}

function secsToPace(secs) {
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${String(s).padStart(2,'0')}`;
}

function getInitials(nome) {
  return nome.split(' ').slice(0,2).map(n => n[0]).join('').toUpperCase();
}

function fmtDate(iso) {
  if (!iso) return '';
  const [y,m,d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

function isoToday() {
  return new Date().toISOString().slice(0,10);
}

// ─── COMPONENTE: TOAST ────────────────────────────────────────
function Toast({ toasts, removeToast }) {
  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {toasts.map(t => (
        <div key={t.id} onClick={() => removeToast(t.id)}
          style={{
            background: t.type === 'error' ? '#1a0000' : '#001a0e',
            border: `1px solid ${t.type === 'error' ? C.danger : C.green}`,
            borderRadius: 10, padding: '12px 18px',
            display: 'flex', alignItems: 'center', gap: 10,
            color: C.white, fontSize: 13, cursor: 'pointer',
            boxShadow: `0 4px 20px ${t.type === 'error' ? C.danger : C.green}33`,
            animation: 'slideIn 0.3s ease',
            minWidth: 260, maxWidth: 360,
          }}>
          <span style={{ fontSize: 16 }}>{t.type === 'error' ? '⚠️' : '✓'}</span>
          {t.msg}
        </div>
      ))}
      <style>{`@keyframes slideIn { from { transform: translateX(100px); opacity:0 } to { transform: translateX(0); opacity:1 } }`}</style>
    </div>
  );
}

// ─── COMPONENTE: AVATAR ───────────────────────────────────────
function Avatar({ aluno, size = 36 }) {
  const [err, setErr] = useState(false);
  if (aluno.foto && !err) {
    return <img src={aluno.foto} alt={aluno.nome} onError={() => setErr(true)}
      style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />;
  }
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', background: `${C.green}22`,
      border: `1px solid ${C.green}55`, display: 'flex', alignItems: 'center',
      justifyContent: 'center', fontSize: size * 0.35, fontWeight: 700,
      color: C.green, flexShrink: 0,
    }}>{getInitials(aluno.nome)}</div>
  );
}

// ─── COMPONENTE: BADGE STATUS ─────────────────────────────────
function StatusBadge({ status }) {
  const isAtivo = status === 'ativo';
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20,
      background: isAtivo ? `${C.green}20` : `${C.danger}20`,
      color: isAtivo ? C.green : C.danger, textTransform: 'uppercase', letterSpacing: '0.06em',
    }}>{isAtivo ? 'Ativo' : 'Inativo'}</span>
  );
}

// ─── COMPONENTE: SIDEBAR ──────────────────────────────────────
function Sidebar({ abaAtiva, setAba, alunos, alunoSelecionado, setAlunoSelecionado }) {
  const navItems = [
    { id: 'alunos', label: 'Alunos', icon: '👥' },
    { id: 'calendario', label: 'Calendário', icon: '📅' },
    { id: 'financeiro', label: 'Financeiro', icon: '💰' },
    { id: 'pace', label: 'Calculadora de Pace', icon: '⏱️' },
    { id: 'treinos', label: 'Planilha de Treinos', icon: '📋' },
    { id: 'relatorios', label: 'Relatórios', icon: '📊' },
  ];

  return (
    <nav style={S.sidebar}>
      {/* Logo */}
      <div style={{ padding: '24px 20px 20px', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: `linear-gradient(135deg, ${C.green}, ${C.greenDark})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0,
          }}>⚡</div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.1 }}>
              <span style={{ color: C.white }}>Endorfina</span>{' '}
              <span style={{ color: C.green }}>Club</span>
            </div>
            <div style={{ fontSize: 10, color: C.muted, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Assessoria de Corrida
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ padding: '12px 12px', flex: 1 }}>
        {navItems.map(item => (
          <button key={item.id}
            onClick={() => { setAba(item.id); if (item.id !== 'alunos') setAlunoSelecionado(null); }}
            style={{
              width: '100%', textAlign: 'left', background: abaAtiva === item.id ? `${C.green}18` : 'transparent',
              border: 'none', borderRadius: 9, padding: '10px 14px', color: abaAtiva === item.id ? C.green : C.text2,
              fontSize: 13, fontWeight: abaAtiva === item.id ? 600 : 400,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
              marginBottom: 2, transition: 'all 0.2s',
              fontFamily: 'Inter, sans-serif',
              borderLeft: abaAtiva === item.id ? `3px solid ${C.green}` : '3px solid transparent',
            }}
            onMouseEnter={e => { if (abaAtiva !== item.id) { e.currentTarget.style.background = '#ffffff08'; e.currentTarget.style.color = C.white; }}}
            onMouseLeave={e => { if (abaAtiva !== item.id) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = C.text2; }}}
          >
            <span style={{ fontSize: 15 }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>

      {/* Lista de Alunos (visível sempre na sidebar) */}
      {abaAtiva === 'alunos' && (
        <div style={{ borderTop: `1px solid ${C.border}`, padding: '12px' }}>
          <div style={{ fontSize: 10, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8, paddingLeft: 6 }}>
            Alunos ({alunos.length})
          </div>
          {alunos.map(a => (
            <button key={a.id} onClick={() => setAlunoSelecionado(a.id)}
              style={{
                width: '100%', textAlign: 'left', background: alunoSelecionado === a.id ? `${C.green}15` : 'transparent',
                border: 'none', borderRadius: 9, padding: '8px 10px', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 10, marginBottom: 2,
                transition: 'all 0.2s',
                borderLeft: alunoSelecionado === a.id ? `3px solid ${C.green}` : '3px solid transparent',
                fontFamily: 'Inter, sans-serif',
              }}
              onMouseEnter={e => { if (alunoSelecionado !== a.id) e.currentTarget.style.background = '#ffffff08'; }}
              onMouseLeave={e => { if (alunoSelecionado !== a.id) e.currentTarget.style.background = 'transparent'; }}
            >
              <Avatar aluno={a} size={28} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: C.white, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.nome.split(' ')[0]}</div>
                <StatusBadge status={a.status} />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Footer */}
      <div style={{ padding: '12px 20px', borderTop: `1px solid ${C.border}`, fontSize: 11, color: C.muted }}>
        © 2026 Endorfina Club
      </div>
    </nav>
  );
}

// ─── COMPONENTE: MODAL WRAPPER ────────────────────────────────
function Modal({ open, onClose, title, children, maxWidth = 520 }) {
  if (!open) return null;
  return (
    <div style={S.modal} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{ ...S.modalBox, maxWidth }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700 }}>{title}</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: C.text2, fontSize: 20, cursor: 'pointer', padding: 4 }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── COMPONENTE: INPUT ────────────────────────────────────────
function Input({ label, style, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 14, ...style }}>
      {label && <label style={S.label}>{label}</label>}
      <input
        {...props}
        onFocus={e => { setFocused(true); props.onFocus && props.onFocus(e); }}
        onBlur={e => { setFocused(false); props.onBlur && props.onBlur(e); }}
        style={{ ...S.input, borderColor: focused ? C.green : C.border, ...(props.inputStyle || {}) }}
      />
    </div>
  );
}

function Select({ label, style, children, ...props }) {
  return (
    <div style={{ marginBottom: 14, ...style }}>
      {label && <label style={S.label}>{label}</label>}
      <select {...props} style={{ ...S.input, cursor: 'pointer', ...( props.selectStyle || {}) }}>
        {children}
      </select>
    </div>
  );
}

// ─── ABA: ALUNOS ─────────────────────────────────────────────
function AbaAlunos({ alunos, setAlunos, provasPassadas, setProvasPassadas, provasFuturas, setProvasFuturas, alunoSelecionado, setAlunoSelecionado, toast }) {
  const [modalAdd, setModalAdd] = useState(false);
  const [form, setForm] = useState({ nome:'', idade:'', cidade:'', telefone:'', email:'', plano:'Básico', dataInicio: isoToday(), foto:'', mensalidade:'180' });

  const aluno = alunos.find(a => a.id === alunoSelecionado);

  function addAluno() {
    if (!form.nome.trim()) return toast('Nome é obrigatório', 'error');
    const novo = { ...form, id: uid(), status: 'ativo', mensalidade: Number(form.mensalidade) || 0 };
    setAlunos(prev => [...prev, novo]);
    setProvasPassadas(prev => ({ ...prev, [novo.id]: [] }));
    setProvasFuturas(prev => ({ ...prev, [novo.id]: [] }));
    setModalAdd(false);
    setForm({ nome:'', idade:'', cidade:'', telefone:'', email:'', plano:'Básico', dataInicio: isoToday(), foto:'', mensalidade:'180' });
    toast('Aluno adicionado com sucesso!');
  }

  function excluirAluno(id) {
    if (!confirm('Excluir este aluno? Todos os dados relacionados serão removidos.')) return;
    setAlunos(prev => prev.filter(a => a.id !== id));
    setProvasPassadas(prev => { const n = {...prev}; delete n[id]; return n; });
    setProvasFuturas(prev => { const n = {...prev}; delete n[id]; return n; });
    if (alunoSelecionado === id) setAlunoSelecionado(null);
    toast('Aluno excluído.');
  }

  if (!aluno) {
    // Lista de alunos
    return (
      <div style={{ padding: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 800 }}>Alunos</h1>
            <p style={{ color: C.text2, fontSize: 14, marginTop: 2 }}>{alunos.filter(a=>a.status==='ativo').length} ativos · {alunos.length} total</p>
          </div>
          <button style={S.btn} onClick={() => setModalAdd(true)}>
            <span>＋</span> Novo Aluno
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {alunos.map(a => (
            <div key={a.id} style={{
              ...S.card, cursor: 'pointer', transition: 'all 0.2s',
              '&:hover': { borderColor: C.green },
            }}
              onClick={() => setAlunoSelecionado(a.id)}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.green; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                <Avatar aluno={a} size={52} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{a.nome}</div>
                  <StatusBadge status={a.status} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {[
                  ['🏙️', a.cidade],
                  ['🎂', `${a.idade} anos`],
                  ['📋', a.plano],
                  ['📅', fmtDate(a.dataInicio)],
                ].map(([ic, val], i) => (
                  <div key={i} style={{ background: '#0a0a0a', borderRadius: 7, padding: '6px 10px', fontSize: 12, color: C.text2, display: 'flex', gap: 6 }}>
                    <span>{ic}</span><span>{val || '—'}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button style={{ ...S.btnGhost, flex: 1, justifyContent: 'center', fontSize: 12 }}
                  onClick={e => { e.stopPropagation(); setAlunoSelecionado(a.id); }}>
                  Ver Dashboard
                </button>
                <button style={{ ...S.btnDanger, padding: '6px 10px' }}
                  onClick={e => { e.stopPropagation(); excluirAluno(a.id); }}>
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Adicionar Aluno */}
        <Modal open={modalAdd} onClose={() => setModalAdd(false)} title="Novo Aluno">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 14px' }}>
            <Input label="Nome Completo *" value={form.nome} onChange={e => setForm(f => ({...f, nome: e.target.value}))} style={{ gridColumn: '1/-1' }} placeholder="Ex: João Silva" />
            <Input label="Idade" type="number" value={form.idade} onChange={e => setForm(f => ({...f, idade: e.target.value}))} placeholder="Ex: 28" />
            <Input label="Cidade" value={form.cidade} onChange={e => setForm(f => ({...f, cidade: e.target.value}))} placeholder="Ex: São Paulo" />
            <Input label="Telefone" value={form.telefone} onChange={e => setForm(f => ({...f, telefone: e.target.value}))} placeholder="(11) 99999-9999" />
            <Input label="E-mail" type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} placeholder="email@exemplo.com" />
            <Select label="Plano" value={form.plano} onChange={e => setForm(f => ({...f, plano: e.target.value}))}>
              {['Básico','Performance','Elite'].map(p => <option key={p} value={p}>{p}</option>)}
            </Select>
            <Input label="Mensalidade (R$)" type="number" value={form.mensalidade} onChange={e => setForm(f => ({...f, mensalidade: e.target.value}))} placeholder="180" />
            <Input label="Data de Início" type="date" value={form.dataInicio} onChange={e => setForm(f => ({...f, dataInicio: e.target.value}))} />
            <Input label="URL da Foto" value={form.foto} onChange={e => setForm(f => ({...f, foto: e.target.value}))} style={{ gridColumn: '1/-1' }} placeholder="https://..." />
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
            <button style={S.btnGhost} onClick={() => setModalAdd(false)}>Cancelar</button>
            <button style={S.btn} onClick={addAluno}>Adicionar Aluno</button>
          </div>
        </Modal>
      </div>
    );
  }

  // Dashboard individual do aluno
  return (
    <DashboardAluno
      aluno={aluno}
      alunos={alunos}
      setAlunos={setAlunos}
      provasPassadas={provasPassadas[aluno.id] || []}
      setProvasPassadas={rows => setProvasPassadas(prev => ({ ...prev, [aluno.id]: rows }))}
      provasFuturas={provasFuturas[aluno.id] || []}
      setProvasFuturas={rows => setProvasFuturas(prev => ({ ...prev, [aluno.id]: rows }))}
      onBack={() => setAlunoSelecionado(null)}
      excluirAluno={excluirAluno}
      toast={toast}
    />
  );
}

// ─── DASHBOARD DO ALUNO ───────────────────────────────────────
function DashboardAluno({ aluno, alunos, setAlunos, provasPassadas, setProvasPassadas, provasFuturas, setProvasFuturas, onBack, excluirAluno, toast }) {
  const [editando, setEditando] = useState(false);
  const [formAluno, setFormAluno] = useState({ ...aluno });

  function salvarAluno() {
    setAlunos(prev => prev.map(a => a.id === aluno.id ? { ...formAluno, mensalidade: Number(formAluno.mensalidade) || 0 } : a));
    setEditando(false);
    toast('Dados do aluno salvos!');
  }

  // Calcular resumo
  const resumo = useMemo(() => {
    const total = provasPassadas.length;
    const distTotal = provasPassadas.reduce((s, p) => s + (parseFloat(p.distancia) || 0), 0);
    const paces = provasPassadas.map(p => paceToSecs(p.pace)).filter(Boolean);
    const melhorPace = paces.length ? secsToPace(Math.min(...paces)) : '—';
    return { total, distTotal: distTotal.toFixed(1), melhorPace };
  }, [provasPassadas]);

  // Dados para gráfico
  const chartData = useMemo(() => {
    return [...provasPassadas]
      .filter(p => p.pace)
      .sort((a, b) => a.data.localeCompare(b.data))
      .map(p => ({
        name: fmtDate(p.data).slice(0, 5),
        pace: paceToSecs(p.pace),
        paceLabel: p.pace,
        dist: p.distancia,
      }));
  }, [provasPassadas]);

  function addProvaPassada() {
    setProvasPassadas([...provasPassadas, { id: uid(), data: isoToday(), nome: '', distancia: '', tempo: '', pace: '' }]);
  }
  function removeProvaPassada(id) {
    setProvasPassadas(provasPassadas.filter(p => p.id !== id));
  }
  function updateProvaPassada(id, field, val) {
    setProvasPassadas(provasPassadas.map(p => p.id === id ? { ...p, [field]: val } : p));
  }

  function addProvaFutura() {
    setProvasFuturas([...provasFuturas, { id: uid(), data: isoToday(), nome: '', distancia: '', objTempo: '', objPace: '' }]);
  }
  function removeProvaFutura(id) {
    setProvasFuturas(provasFuturas.filter(p => p.id !== id));
  }
  function updateProvaFutura(id, field, val) {
    setProvasFuturas(provasFuturas.map(p => p.id === id ? { ...p, [field]: val } : p));
  }

  const tdInput = (val, onChange) => (
    <input value={val} onChange={e => onChange(e.target.value)}
      style={{ background: 'transparent', border: 'none', color: C.white, fontSize: 13, width: '100%', outline: 'none', fontFamily: 'Inter, sans-serif' }} />
  );

  return (
    <div style={{ padding: 28 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <button style={{ ...S.btnGhost, padding: '6px 12px' }} onClick={onBack}>← Voltar</button>
        <h1 style={{ fontSize: 22, fontWeight: 800 }}>{aluno.nome}</h1>
        <StatusBadge status={aluno.status} />
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          {editando
            ? <><button style={S.btn} onClick={salvarAluno}>💾 Salvar</button>
                <button style={S.btnGhost} onClick={() => setEditando(false)}>Cancelar</button></>
            : <button style={S.btnGhost} onClick={() => { setFormAluno({ ...aluno }); setEditando(true); }}>✏️ Editar</button>
          }
        </div>
      </div>

      {/* Perfil */}
      <div style={{ ...S.card, marginBottom: 20, display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <Avatar aluno={aluno} size={80} />
        {editando ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0 14px', flex: 1 }}>
            <Input label="Nome" value={formAluno.nome} onChange={e => setFormAluno(f => ({...f, nome: e.target.value}))} style={{ gridColumn: '1/-1' }} />
            <Input label="Idade" type="number" value={formAluno.idade} onChange={e => setFormAluno(f => ({...f, idade: e.target.value}))} />
            <Input label="Cidade" value={formAluno.cidade} onChange={e => setFormAluno(f => ({...f, cidade: e.target.value}))} />
            <Input label="Telefone" value={formAluno.telefone} onChange={e => setFormAluno(f => ({...f, telefone: e.target.value}))} />
            <Input label="E-mail" value={formAluno.email} onChange={e => setFormAluno(f => ({...f, email: e.target.value}))} />
            <Select label="Plano" value={formAluno.plano} onChange={e => setFormAluno(f => ({...f, plano: e.target.value}))}>
              {['Básico','Performance','Elite'].map(p => <option key={p} value={p}>{p}</option>)}
            </Select>
            <Input label="Data Início" type="date" value={formAluno.dataInicio} onChange={e => setFormAluno(f => ({...f, dataInicio: e.target.value}))} />
            <Select label="Status" value={formAluno.status} onChange={e => setFormAluno(f => ({...f, status: e.target.value}))}>
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
            </Select>
            <Input label="Mensalidade (R$)" type="number" value={formAluno.mensalidade} onChange={e => setFormAluno(f => ({...f, mensalidade: e.target.value}))} />
            <Input label="URL da Foto" value={formAluno.foto} onChange={e => setFormAluno(f => ({...f, foto: e.target.value}))} style={{ gridColumn: '1/-1' }} />
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12, flex: 1 }}>
            {[
              ['🎂 Idade', `${aluno.idade} anos`],
              ['🏙️ Cidade', aluno.cidade],
              ['📱 Telefone', aluno.telefone],
              ['📧 E-mail', aluno.email],
              ['📋 Plano', aluno.plano],
              ['💰 Mensalidade', `R$ ${aluno.mensalidade || 0}`],
              ['📅 Início', fmtDate(aluno.dataInicio)],
            ].map(([k, v]) => (
              <div key={k} style={{ background: '#0a0a0a', borderRadius: 8, padding: '10px 14px' }}>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 3 }}>{k}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.white }}>{v || '—'}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cards de Resumo */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 20 }}>
        {[
          ['🏆 Total de Provas', resumo.total],
          ['⚡ Melhor Pace', resumo.melhorPace],
          ['📏 Distância Total', `${resumo.distTotal} km`],
        ].map(([label, val]) => (
          <div key={label} style={{ ...S.card, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: C.green }}>{val}</div>
          </div>
        ))}
      </div>

      {/* Gráfico de Pace */}
      {chartData.length > 0 && (
        <div style={{ ...S.card, marginBottom: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: C.white }}>📈 Evolução do Pace</div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#222" />
              <XAxis dataKey="name" tick={{ fill: C.muted, fontSize: 11 }} />
              <YAxis reversed tickFormatter={s => secsToPace(s)} tick={{ fill: C.muted, fontSize: 11 }} />
              <Tooltip
                contentStyle={{ background: C.card2, border: `1px solid ${C.border}`, borderRadius: 8 }}
                labelStyle={{ color: C.white }}
                formatter={val => [secsToPace(val) + ' /km', 'Pace']}
              />
              <Line type="monotone" dataKey="pace" stroke={C.green} strokeWidth={2.5} dot={{ fill: C.green, r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Tabela Provas Passadas */}
      <div style={{ ...S.card, marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>🏅 Provas Realizadas</div>
          <button style={{ ...S.btn, padding: '6px 12px', fontSize: 12 }} onClick={addProvaPassada}>＋ Adicionar</button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Data','Nome da Prova','Dist. (km)','Tempo','Pace',''].map(h => (
                  <th key={h} style={S.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {provasPassadas.length === 0 ? (
                <tr><td colSpan={6} style={{ ...S.td, color: C.muted, textAlign: 'center', padding: 24 }}>Nenhuma prova registrada</td></tr>
              ) : provasPassadas.map(p => (
                <tr key={p.id}>
                  <td style={S.td}>{tdInput(p.data, v => updateProvaPassada(p.id,'data',v))}</td>
                  <td style={S.td}>{tdInput(p.nome, v => updateProvaPassada(p.id,'nome',v))}</td>
                  <td style={S.td}>{tdInput(String(p.distancia), v => updateProvaPassada(p.id,'distancia',v))}</td>
                  <td style={S.td}>{tdInput(p.tempo, v => updateProvaPassada(p.id,'tempo',v))}</td>
                  <td style={S.td}>{tdInput(p.pace, v => updateProvaPassada(p.id,'pace',v))}</td>
                  <td style={S.td}>
                    <button style={S.btnDanger} onClick={() => removeProvaPassada(p.id)}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tabela Provas Futuras */}
      <div style={{ ...S.card, marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>🎯 Provas Futuras</div>
          <button style={{ ...S.btn, padding: '6px 12px', fontSize: 12 }} onClick={addProvaFutura}>＋ Adicionar</button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Data','Nome da Prova','Dist. (km)','Obj. Tempo','Obj. Pace',''].map(h => (
                  <th key={h} style={S.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {provasFuturas.length === 0 ? (
                <tr><td colSpan={6} style={{ ...S.td, color: C.muted, textAlign: 'center', padding: 24 }}>Nenhuma prova planejada</td></tr>
              ) : provasFuturas.map(p => (
                <tr key={p.id}>
                  <td style={S.td}>{tdInput(p.data, v => updateProvaFutura(p.id,'data',v))}</td>
                  <td style={S.td}>{tdInput(p.nome, v => updateProvaFutura(p.id,'nome',v))}</td>
                  <td style={S.td}>{tdInput(String(p.distancia), v => updateProvaFutura(p.id,'distancia',v))}</td>
                  <td style={S.td}>{tdInput(p.objTempo, v => updateProvaFutura(p.id,'objTempo',v))}</td>
                  <td style={S.td}>{tdInput(p.objPace, v => updateProvaFutura(p.id,'objPace',v))}</td>
                  <td style={S.td}>
                    <button style={S.btnDanger} onClick={() => removeProvaFutura(p.id)}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── ABA: CALENDÁRIO ──────────────────────────────────────────
function AbaCalendario({ alunos, eventos, setEventos, toast }) {
  const hoje = new Date();
  const [ano, setAno] = useState(hoje.getFullYear());
  const [mes, setMes] = useState(hoje.getMonth());
  const [diaModal, setDiaModal] = useState(null);
  const [eventoEdit, setEventoEdit] = useState(null);
  const [form, setForm] = useState({ alunoId:'', nome:'', distancia:'', tipo:'competição' });

  const diasNoMes = new Date(ano, mes + 1, 0).getDate();
  const primeiroDia = new Date(ano, mes, 1).getDay();

  const eventosPorDia = useMemo(() => {
    const map = {};
    (eventos || []).forEach(ev => {
      if (ev.data && ev.data.startsWith(`${ano}-${String(mes+1).padStart(2,'0')}`)) {
        const d = parseInt(ev.data.split('-')[2]);
        if (!map[d]) map[d] = [];
        map[d].push(ev);
      }
    });
    return map;
  }, [eventos, ano, mes]);

  const proxProvas = useMemo(() => {
    const hoje = isoToday();
    return [...(eventos || [])].filter(e => e.data >= hoje).sort((a,b) => a.data.localeCompare(b.data)).slice(0, 10);
  }, [eventos]);

  function abrirDia(dia) {
    setDiaModal(dia);
    setForm({ alunoId: alunos[0]?.id || '', nome:'', distancia:'', tipo:'competição' });
    setEventoEdit(null);
  }

  function salvarEvento() {
    if (!form.nome) return toast('Nome da prova é obrigatório', 'error');
    const data = `${ano}-${String(mes+1).padStart(2,'0')}-${String(diaModal).padStart(2,'0')}`;
    if (eventoEdit) {
      setEventos(prev => prev.map(e => e.id === eventoEdit.id ? { ...form, id: e.id, data } : e));
      toast('Evento atualizado!');
    } else {
      setEventos(prev => [...prev, { ...form, id: uid(), data }]);
      toast('Evento adicionado!');
    }
    setDiaModal(null);
  }

  function excluirEvento(id) {
    setEventos(prev => prev.filter(e => e.id !== id));
    toast('Evento excluído.');
  }

  function editarEvento(ev) {
    setEventoEdit(ev);
    setForm({ alunoId: ev.alunoId, nome: ev.nome, distancia: ev.distancia, tipo: ev.tipo });
  }

  const tipoColor = { competição: C.green, treino: '#3B82F6', outro: C.warn };

  return (
    <div style={{ padding: 28 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 24 }}>Calendário</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}>
        {/* Calendário */}
        <div style={S.card}>
          {/* Navegação */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <button style={S.btnGhost} onClick={() => { if (mes === 0) { setMes(11); setAno(a => a-1); } else setMes(m => m-1); }}>← Anterior</button>
            <span style={{ fontWeight: 700, fontSize: 16 }}>{MESES[mes]} {ano}</span>
            <button style={S.btnGhost} onClick={() => { if (mes === 11) { setMes(0); setAno(a => a+1); } else setMes(m => m+1); }}>Próximo →</button>
          </div>
          {/* Dias da semana */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 4 }}>
            {DIAS_SEMANA.map(d => (
              <div key={d} style={{ textAlign: 'center', fontSize: 11, fontWeight: 700, color: C.muted, padding: '4px 0', textTransform: 'uppercase' }}>{d}</div>
            ))}
          </div>
          {/* Grade de dias */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
            {Array.from({ length: primeiroDia }).map((_, i) => <div key={`e${i}`} />)}
            {Array.from({ length: diasNoMes }).map((_, i) => {
              const dia = i + 1;
              const isHoje = dia === hoje.getDate() && mes === hoje.getMonth() && ano === hoje.getFullYear();
              const evs = eventosPorDia[dia] || [];
              return (
                <div key={dia} onClick={() => abrirDia(dia)}
                  style={{
                    minHeight: 70, borderRadius: 8, padding: '6px 6px 4px',
                    background: isHoje ? `${C.green}15` : '#0a0a0a',
                    border: `1px solid ${isHoje ? C.green + '44' : C.border}`,
                    cursor: 'pointer', transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = C.green + '66'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = isHoje ? C.green + '44' : C.border}
                >
                  <div style={{ fontSize: 12, fontWeight: isHoje ? 700 : 500, color: isHoje ? C.green : C.text2, marginBottom: 3 }}>{dia}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {evs.slice(0,3).map(ev => {
                      const al = alunos.find(a => a.id === ev.alunoId);
                      return (
                        <div key={ev.id} title={ev.nome}
                          style={{
                            fontSize: 9, padding: '2px 5px', borderRadius: 4, fontWeight: 600,
                            background: (tipoColor[ev.tipo] || C.green) + '25',
                            color: tipoColor[ev.tipo] || C.green,
                            overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
                          }}>
                          {al ? al.nome.split(' ')[0] : '?'}: {ev.nome}
                        </div>
                      );
                    })}
                    {evs.length > 3 && <div style={{ fontSize: 9, color: C.muted }}>+{evs.length - 3}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Próximas provas */}
        <div style={S.card}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14 }}>📌 Próximas Provas</div>
          {proxProvas.length === 0
            ? <div style={{ color: C.muted, fontSize: 13 }}>Nenhuma prova agendada</div>
            : proxProvas.map(ev => {
              const al = alunos.find(a => a.id === ev.alunoId);
              return (
                <div key={ev.id} style={{ background: '#0a0a0a', borderRadius: 8, padding: '10px 12px', marginBottom: 8 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 2 }}>{ev.nome}</div>
                  <div style={{ fontSize: 11, color: C.text2 }}>{fmtDate(ev.data)} · {ev.distancia}km</div>
                  {al && <div style={{ fontSize: 11, color: C.green, marginTop: 2 }}>{al.nome}</div>}
                  <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                    <button style={{ ...S.btnGhost, padding: '4px 8px', fontSize: 11 }} onClick={() => { abrirDia(parseInt(ev.data.split('-')[2])); editarEvento(ev); setMes(parseInt(ev.data.split('-')[1])-1); setAno(parseInt(ev.data.split('-')[0])); }}>✏️ Editar</button>
                    <button style={{ ...S.btnDanger, padding: '4px 8px', fontSize: 11 }} onClick={() => excluirEvento(ev.id)}>🗑️</button>
                  </div>
                </div>
              );
            })
          }
        </div>
      </div>

      {/* Modal Adicionar/Editar Evento */}
      <Modal open={diaModal !== null} onClose={() => setDiaModal(null)}
        title={`${eventoEdit ? 'Editar' : 'Adicionar'} Evento — ${diaModal}/${mes+1}/${ano}`}>
        {/* Eventos existentes neste dia */}
        {(eventosPorDia[diaModal] || []).length > 0 && !eventoEdit && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>Eventos neste dia:</div>
            {(eventosPorDia[diaModal] || []).map(ev => {
              const al = alunos.find(a => a.id === ev.alunoId);
              return (
                <div key={ev.id} style={{ background: '#0a0a0a', borderRadius: 8, padding: '8px 12px', marginBottom: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{ev.nome}</div>
                    <div style={{ fontSize: 11, color: C.text2 }}>{al?.nome} · {ev.distancia}km · {ev.tipo}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button style={{ ...S.btnGhost, padding: '4px 8px', fontSize: 11 }} onClick={() => editarEvento(ev)}>✏️</button>
                    <button style={{ ...S.btnDanger, padding: '4px 8px', fontSize: 11 }} onClick={() => { excluirEvento(ev.id); }}>🗑️</button>
                  </div>
                </div>
              );
            })}
            <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 14, marginTop: 14, fontSize: 12, fontWeight: 700, color: C.green }}>+ Novo Evento neste Dia</div>
          </div>
        )}
        <Select label="Aluno" value={form.alunoId} onChange={e => setForm(f => ({...f, alunoId: e.target.value}))}>
          {alunos.map(a => <option key={a.id} value={a.id}>{a.nome}</option>)}
        </Select>
        <Input label="Nome da Prova" value={form.nome} onChange={e => setForm(f => ({...f, nome: e.target.value}))} placeholder="Ex: Maratona de SP" />
        <Input label="Distância (km)" type="number" value={form.distancia} onChange={e => setForm(f => ({...f, distancia: e.target.value}))} placeholder="42.195" />
        <Select label="Tipo" value={form.tipo} onChange={e => setForm(f => ({...f, tipo: e.target.value}))}>
          <option value="competição">Competição</option>
          <option value="treino">Treino</option>
          <option value="outro">Outro</option>
        </Select>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <button style={S.btnGhost} onClick={() => { setDiaModal(null); setEventoEdit(null); }}>Cancelar</button>
          <button style={S.btn} onClick={salvarEvento}>{eventoEdit ? 'Atualizar' : 'Adicionar'}</button>
        </div>
      </Modal>
    </div>
  );
}

// ─── ABA: FINANCEIRO ──────────────────────────────────────────
function AbaFinanceiro({ alunos, setAlunos, pagamentos, setPagamentos, toast }) {
  const hoje = new Date();
  const [ano, setAno] = useState(hoje.getFullYear());
  const [mes, setMes] = useState(hoje.getMonth());
  const [filtro, setFiltro] = useState('todos');

  const chave = `${ano}-${String(mes+1).padStart(2,'0')}`;

  function getPag(alunoId) {
    return pagamentos[`${chave}:${alunoId}`] || { status: 'pendente', data: '', obs: '' };
  }

  function setPag(alunoId, dados) {
    setPagamentos(prev => ({ ...prev, [`${chave}:${alunoId}`]: { ...getPag(alunoId), ...dados } }));
  }

  function togglePago(alunoId) {
    const atual = getPag(alunoId).status;
    setPag(alunoId, {
      status: atual === 'pago' ? 'pendente' : 'pago',
      data: atual === 'pago' ? '' : isoToday(),
    });
    toast(atual === 'pago' ? 'Marcado como pendente' : 'Marcado como pago!');
  }

  function setIsento(alunoId) {
    const atual = getPag(alunoId).status;
    setPag(alunoId, { status: atual === 'isento' ? 'pendente' : 'isento', data: '' });
  }

  const alunosFiltrados = alunos.filter(a => {
    if (filtro === 'todos') return true;
    if (filtro === 'pagos') return getPag(a.id).status === 'pago';
    if (filtro === 'pendentes') return getPag(a.id).status === 'pendente';
    return true;
  });

  const resumo = useMemo(() => {
    const ativos = alunos.filter(a => a.status === 'ativo');
    const totalReceber = ativos.reduce((s, a) => {
      const p = getPag(a.id);
      return s + (p.status === 'isento' ? 0 : (a.mensalidade || 0));
    }, 0);
    const recebido = ativos.reduce((s, a) => {
      const p = getPag(a.id);
      return s + (p.status === 'pago' ? (a.mensalidade || 0) : 0);
    }, 0);
    const pendente = ativos.reduce((s, a) => {
      const p = getPag(a.id);
      return s + (p.status === 'pendente' ? (a.mensalidade || 0) : 0);
    }, 0);
    const adimplentes = ativos.filter(a => getPag(a.id).status === 'pago').length;
    const pct = ativos.length ? Math.round(adimplentes / ativos.length * 100) : 0;
    return { totalReceber, recebido, pendente, pct };
  }, [alunos, pagamentos, chave]);

  const statusColor = { pago: C.green, pendente: C.warn, isento: C.muted };
  const statusLabel = { pago: 'Pago', pendente: 'Pendente', isento: 'Isento' };

  return (
    <div style={{ padding: 28 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800 }}>Financeiro</h1>
        {/* Navegação de mês */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button style={S.btnGhost} onClick={() => { if (mes === 0) { setMes(11); setAno(a => a-1); } else setMes(m => m-1); }}>←</button>
          <span style={{ fontWeight: 700, fontSize: 15, minWidth: 150, textAlign: 'center' }}>{MESES[mes]} {ano}</span>
          <button style={S.btnGhost} onClick={() => { if (mes === 11) { setMes(0); setAno(a => a+1); } else setMes(m => m+1); }}>→</button>
        </div>
      </div>

      {/* Cards de Resumo */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          ['💵 Total a Receber', `R$ ${resumo.totalReceber.toFixed(2)}`, C.white],
          ['✅ Recebido', `R$ ${resumo.recebido.toFixed(2)}`, C.green],
          ['⏳ Pendente', `R$ ${resumo.pendente.toFixed(2)}`, C.warn],
          ['📊 Adimplência', `${resumo.pct}%`, resumo.pct >= 80 ? C.green : C.danger],
        ].map(([label, val, cor]) => (
          <div key={label} style={S.card}>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: cor }}>{val}</div>
          </div>
        ))}
      </div>

      {/* Filtros */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['todos','pagos','pendentes'].map(f => (
          <button key={f} style={{ ...S.btnGhost, ...(filtro === f ? { borderColor: C.green, color: C.green, background: `${C.green}15` } : {}), textTransform: 'capitalize' }}
            onClick={() => setFiltro(f)}>{f}</button>
        ))}
      </div>

      {/* Tabela */}
      <div style={S.card}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Aluno','Plano','Mensalidade','Status','Data Pgto','Observações','Ações'].map(h => (
                  <th key={h} style={S.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {alunosFiltrados.map(a => {
                const pag = getPag(a.id);
                return (
                  <tr key={a.id} style={{ transition: 'background 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#ffffff05'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={S.td}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Avatar aluno={a} size={30} />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13 }}>{a.nome}</div>
                          <div style={{ fontSize: 11, color: C.muted }}>{a.cidade}</div>
                        </div>
                      </div>
                    </td>
                    <td style={S.td}><span style={{ background: `${C.green}20`, color: C.green, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 600 }}>{a.plano}</span></td>
                    <td style={S.td}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <span style={{ color: C.muted, fontSize: 12 }}>R$</span>
                        <input value={a.mensalidade || 0} type="number"
                          onChange={e => setAlunos(prev => prev.map(al => al.id === a.id ? { ...al, mensalidade: Number(e.target.value) } : al))}
                          style={{ background: 'transparent', border: 'none', color: C.white, fontSize: 14, fontWeight: 700, width: 70, outline: 'none', fontFamily: 'Inter, sans-serif' }} />
                      </div>
                    </td>
                    <td style={S.td}>
                      <span style={{
                        fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 20,
                        background: (statusColor[pag.status] || C.muted) + '20',
                        color: statusColor[pag.status] || C.muted,
                      }}>{statusLabel[pag.status] || pag.status}</span>
                    </td>
                    <td style={S.td}>
                      <input type="date" value={pag.data || ''} onChange={e => setPag(a.id, { data: e.target.value })}
                        style={{ background: 'transparent', border: 'none', color: C.text2, fontSize: 12, outline: 'none', fontFamily: 'Inter, sans-serif' }} />
                    </td>
                    <td style={S.td}>
                      <input value={pag.obs || ''} onChange={e => setPag(a.id, { obs: e.target.value })}
                        placeholder="Obs..."
                        style={{ background: 'transparent', border: 'none', color: C.text2, fontSize: 12, outline: 'none', fontFamily: 'Inter, sans-serif', width: 120 }} />
                    </td>
                    <td style={S.td}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button onClick={() => togglePago(a.id)}
                          style={{ ...S.btn, padding: '5px 10px', fontSize: 11, background: pag.status === 'pago' ? C.danger + '22' : C.green, color: pag.status === 'pago' ? C.danger : C.white, border: pag.status === 'pago' ? `1px solid ${C.danger}44` : 'none' }}>
                          {pag.status === 'pago' ? '✕ Desfazer' : '✓ Pago'}
                        </button>
                        <button onClick={() => setIsento(a.id)}
                          style={{ ...S.btnGhost, padding: '5px 8px', fontSize: 11, ...(pag.status === 'isento' ? { borderColor: C.green, color: C.green } : {}) }}>
                          {pag.status === 'isento' ? 'Isento ✓' : 'Isentar'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── ABA: CALCULADORA DE PACE ─────────────────────────────────
function AbaPace() {
  const [modo, setModo] = useState('tempo'); // tempo | pace | velocidade
  const [dist, setDist] = useState('');
  const [pace, setPace] = useState('');
  const [tempo, setTempo] = useState('');
  const [veloc, setVeloc] = useState('');
  const [resultado, setResultado] = useState(null);

  function calcular() {
    if (modo === 'tempo') {
      // distância + pace = tempo
      const d = parseFloat(dist);
      const ps = paceToSecs(pace);
      if (!d || !ps) return setResultado({ erro: 'Informe distância e pace' });
      const totalSecs = ps * d;
      setResultado({ label: 'Tempo Total', valor: secsToTime(totalSecs), sub: `${(d / (ps/60)).toFixed(2)} km/h` });
    } else if (modo === 'pace') {
      // distância + tempo = pace
      const d = parseFloat(dist);
      if (!d || !tempo) return setResultado({ erro: 'Informe distância e tempo' });
      const ps = timeToPaceSecs(tempo, d);
      const kmh = d / (ps * d / 3600 / d) / (ps / 3600);
      // simpler:
      const parts = tempo.split(':').map(Number);
      let totalSecs = 0;
      if (parts.length === 3) totalSecs = parts[0]*3600 + parts[1]*60 + parts[2];
      else if (parts.length === 2) totalSecs = parts[0]*60 + parts[1];
      const paceS = totalSecs / d;
      const velocKmh = (d / (totalSecs / 3600)).toFixed(2);
      setResultado({ label: 'Pace Médio', valor: secsToPace(paceS) + ' /km', sub: `${velocKmh} km/h` });
    } else {
      // velocidade = pace
      const v = parseFloat(veloc);
      if (!v) return setResultado({ erro: 'Informe a velocidade' });
      const paceS = 3600 / v;
      setResultado({ label: 'Pace Equivalente', valor: secsToPace(paceS) + ' /km', sub: `${v} km/h` });
    }
  }

  // Tabela de referência (precisa de pace)
  const paceRef = useMemo(() => {
    if (modo === 'velocidade' && veloc) {
      const paceS = 3600 / parseFloat(veloc);
      return [1,5,10,21.097,42.195].map(d => ({ d, tempo: secsToTime(paceS * d) }));
    }
    if (modo === 'tempo' && pace) {
      const paceS = paceToSecs(pace);
      if (paceS) return [1,5,10,21.097,42.195].map(d => ({ d, tempo: secsToTime(paceS * d) }));
    }
    if (modo === 'pace' && resultado && !resultado.erro) {
      const paceStr = resultado.valor.replace(' /km','');
      const paceS = paceToSecs(paceStr);
      if (paceS) return [1,5,10,21.097,42.195].map(d => ({ d, tempo: secsToTime(paceS * d) }));
    }
    return null;
  }, [modo, pace, veloc, resultado]);

  const modos = [
    { id:'tempo', label:'Pace → Tempo' },
    { id:'pace', label:'Tempo → Pace' },
    { id:'velocidade', label:'Velocidade → Pace' },
  ];

  return (
    <div style={{ padding: 28 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 24 }}>⏱️ Calculadora de Pace</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div style={S.card}>
          {/* Abas de modo */}
          <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: '#0a0a0a', borderRadius: 10, padding: 4 }}>
            {modos.map(m => (
              <button key={m.id} onClick={() => { setModo(m.id); setResultado(null); }}
                style={{
                  flex: 1, padding: '8px 4px', border: 'none', borderRadius: 7, fontSize: 11, fontWeight: 700,
                  cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Inter, sans-serif',
                  background: modo === m.id ? C.green : 'transparent',
                  color: modo === m.id ? C.white : C.muted,
                }}>
                {m.label}
              </button>
            ))}
          </div>

          {/* Campos */}
          {(modo === 'tempo' || modo === 'pace') && (
            <Input label="Distância (km)" type="number" value={dist} onChange={e => setDist(e.target.value)} placeholder="Ex: 42.195" />
          )}
          {modo === 'tempo' && (
            <Input label="Pace (min:seg /km)" value={pace} onChange={e => setPace(e.target.value)} placeholder="Ex: 5:30" />
          )}
          {modo === 'pace' && (
            <Input label="Tempo Total (hh:mm:ss)" value={tempo} onChange={e => setTempo(e.target.value)} placeholder="Ex: 03:58:22" />
          )}
          {modo === 'velocidade' && (
            <Input label="Velocidade (km/h)" type="number" value={veloc} onChange={e => setVeloc(e.target.value)} placeholder="Ex: 12.5" />
          )}

          <button style={{ ...S.btn, width: '100%', justifyContent: 'center', padding: '12px', fontSize: 15, marginTop: 8 }} onClick={calcular}>
            Calcular
          </button>

          {resultado && (
            <div style={{
              marginTop: 20, borderRadius: 12, padding: 20, textAlign: 'center',
              background: resultado.erro ? `${C.danger}15` : `${C.green}15`,
              border: `1px solid ${resultado.erro ? C.danger : C.green}33`,
            }}>
              {resultado.erro
                ? <div style={{ color: C.danger, fontSize: 14 }}>⚠️ {resultado.erro}</div>
                : <>
                  <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>{resultado.label}</div>
                  <div style={{ fontSize: 36, fontWeight: 900, color: C.green }}>{resultado.valor}</div>
                  {resultado.sub && <div style={{ fontSize: 14, color: C.text2, marginTop: 4 }}>{resultado.sub}</div>}
                </>}
            </div>
          )}
        </div>

        {/* Tabela de referência */}
        <div style={S.card}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>📊 Referência por Distância</div>
          {paceRef ? (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={S.th}>Distância</th>
                  <th style={S.th}>Tempo Estimado</th>
                </tr>
              </thead>
              <tbody>
                {paceRef.map(r => (
                  <tr key={r.d}>
                    <td style={S.td}>{r.d === 21.097 ? 'Meia (21km)' : r.d === 42.195 ? 'Maratona (42km)' : `${r.d}km`}</td>
                    <td style={{ ...S.td, fontWeight: 700, color: C.green }}>{r.tempo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div style={{ color: C.muted, fontSize: 13, textAlign: 'center', paddingTop: 40 }}>
              Faça um cálculo para ver a tabela de referência
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── ABA: PLANILHA DE TREINOS ─────────────────────────────────
const TIPOS_TREINO = {
  leve:     { label: 'Leve',     color: '#3B82F6', bg: '#3B82F610' },
  moderado: { label: 'Moderado', color: '#F59E0B', bg: '#F59E0B10' },
  forte:    { label: 'Forte',    color: '#EF4444', bg: '#EF444410' },
  descanso: { label: 'Descanso', color: C.muted,   bg: '#66666610' },
  prova:    { label: 'Prova',    color: C.green,    bg: `${C.green}10` },
};

function AbaTreinos({ alunos, treinos, setTreinos, toast }) {
  const hoje = new Date();
  const [alunoId, setAlunoId] = useState(alunos[0]?.id || '');
  const [ano, setAno] = useState(hoje.getFullYear());
  const [mes, setMes] = useState(hoje.getMonth());

  // Semanas do mês
  const semanas = useMemo(() => {
    const semList = [];
    const primeiroDia = new Date(ano, mes, 1);
    const inicioDaSemana = new Date(primeiroDia);
    inicioDaSemana.setDate(primeiroDia.getDate() - primeiroDia.getDay());
    for (let s = 0; s < 6; s++) {
      const dias = [];
      for (let d = 0; d < 7; d++) {
        const data = new Date(inicioDaSemana);
        data.setDate(inicioDaSemana.getDate() + s*7 + d);
        dias.push(data);
      }
      if (dias[0].getMonth() <= mes && dias[6].getMonth() >= mes) semList.push(dias);
    }
    return semList;
  }, [ano, mes]);

  function getKey(data) {
    return `${alunoId}:${data.toISOString().slice(0,10)}`;
  }

  function getTreino(data) {
    return treinos[getKey(data)] || { tipo:'', km:'', obs:'' };
  }

  function setTreino(data, campo, val) {
    const k = getKey(data);
    setTreinos(prev => ({ ...prev, [k]: { ...getTreino(data), [campo]: val } }));
  }

  function exportar() {
    let txt = `PLANILHA DE TREINOS — ${alunos.find(a=>a.id===alunoId)?.nome}\n`;
    txt += `${MESES[mes]} ${ano}\n\n`;
    semanas.forEach((sem, i) => {
      txt += `=== SEMANA ${i+1} ===\n`;
      sem.forEach(dia => {
        const t = getTreino(dia);
        const isDoMes = dia.getMonth() === mes;
        if (isDoMes && t.tipo) {
          txt += `${DIAS_SEMANA[dia.getDay()]} ${dia.getDate()}: ${TIPOS_TREINO[t.tipo]?.label || t.tipo}${t.km ? ` - ${t.km}km` : ''}${t.obs ? ` (${t.obs})` : ''}\n`;
        }
      });
      txt += '\n';
    });
    navigator.clipboard.writeText(txt).then(() => toast('Planilha copiada para a área de transferência!'));
  }

  return (
    <div style={{ padding: 28 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800 }}>📋 Planilha de Treinos</h1>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <select value={alunoId} onChange={e => setAlunoId(e.target.value)}
            style={{ ...S.input, width: 200 }}>
            {alunos.map(a => <option key={a.id} value={a.id}>{a.nome}</option>)}
          </select>
          <button style={S.btnGhost} onClick={() => { if (mes === 0) { setMes(11); setAno(a => a-1); } else setMes(m => m-1); }}>←</button>
          <span style={{ fontWeight: 700, fontSize: 14, minWidth: 130, textAlign: 'center' }}>{MESES[mes]} {ano}</span>
          <button style={S.btnGhost} onClick={() => { if (mes === 11) { setMes(0); setAno(a => a+1); } else setMes(m => m+1); }}>→</button>
          <button style={S.btn} onClick={exportar}>📋 Copiar</button>
        </div>
      </div>

      {/* Legenda */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        {Object.entries(TIPOS_TREINO).map(([k, v]) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11 }}>
            <div style={{ width: 10, height: 10, borderRadius: 3, background: v.color }} />
            <span style={{ color: C.text2 }}>{v.label}</span>
          </div>
        ))}
      </div>

      {/* Grade */}
      <div style={{ ...S.card, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 700 }}>
          <thead>
            <tr>
              <th style={{ ...S.th, width: 80 }}>Semana</th>
              {DIAS_SEMANA.map(d => <th key={d} style={S.th}>{d}</th>)}
            </tr>
          </thead>
          <tbody>
            {semanas.map((sem, si) => (
              <tr key={si}>
                <td style={{ ...S.td, color: C.muted, fontWeight: 700, fontSize: 11 }}>Sem {si+1}</td>
                {sem.map((dia, di) => {
                  const t = getTreino(dia);
                  const noMes = dia.getMonth() === mes;
                  const isHoje = dia.toISOString().slice(0,10) === isoToday();
                  const tipoInfo = TIPOS_TREINO[t.tipo] || null;
                  return (
                    <td key={di} style={{
                      ...S.td, padding: 0, verticalAlign: 'top',
                      background: noMes ? (tipoInfo?.bg || 'transparent') : '#0a0a0a',
                      border: `1px solid ${isHoje ? C.green + '66' : C.border}`,
                      opacity: noMes ? 1 : 0.3,
                    }}>
                      <div style={{ padding: '6px 8px', minHeight: 80 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: isHoje ? C.green : C.muted, marginBottom: 4 }}>
                          {dia.getDate()}
                        </div>
                        {noMes && (
                          <>
                            <select value={t.tipo} onChange={e => setTreino(dia, 'tipo', e.target.value)}
                              style={{ ...S.input, padding: '2px 4px', fontSize: 10, marginBottom: 3, color: tipoInfo?.color || C.muted }}>
                              <option value="">—</option>
                              {Object.entries(TIPOS_TREINO).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
                            </select>
                            <input value={t.km} onChange={e => setTreino(dia, 'km', e.target.value)} placeholder="km"
                              style={{ ...S.input, padding: '2px 4px', fontSize: 10, marginBottom: 3 }} />
                            <input value={t.obs} onChange={e => setTreino(dia, 'obs', e.target.value)} placeholder="obs..."
                              style={{ ...S.input, padding: '2px 4px', fontSize: 10 }} />
                          </>
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── ABA: RELATÓRIOS ──────────────────────────────────────────
function AbaRelatorios({ alunos, provasPassadas, pagamentos }) {
  const hoje = new Date();

  // Últimos 6 meses de receita
  const receitaMensal = useMemo(() => {
    const meses = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1);
      const chave = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
      const receita = alunos.reduce((s, a) => {
        const p = pagamentos[`${chave}:${a.id}`];
        return s + (p?.status === 'pago' ? (a.mensalidade || 0) : 0);
      }, 0);
      meses.push({ mes: `${MESES[d.getMonth()].slice(0,3)}/${d.getFullYear().toString().slice(2)}`, receita });
    }
    return meses;
  }, [alunos, pagamentos]);

  // Ranking por pace médio
  const rankingPace = useMemo(() => {
    return alunos.map(a => {
      const provas = provasPassadas[a.id] || [];
      const paces = provas.map(p => paceToSecs(p.pace)).filter(Boolean);
      const mediaPace = paces.length ? paces.reduce((s,p) => s+p, 0) / paces.length : Infinity;
      return { ...a, mediaPace, mediaPaceStr: paces.length ? secsToPace(mediaPace) : '—', totalProvas: provas.length };
    }).sort((a,b) => a.mediaPace - b.mediaPace);
  }, [alunos, provasPassadas]);

  // Ranking por volume
  const rankingVol = useMemo(() => {
    return alunos.map(a => {
      const provas = provasPassadas[a.id] || [];
      const vol = provas.reduce((s,p) => s + (parseFloat(p.distancia)||0), 0);
      return { ...a, vol: vol.toFixed(1), provas: provas.length };
    }).sort((a,b) => parseFloat(b.vol) - parseFloat(a.vol));
  }, [alunos, provasPassadas]);

  const chaveAtual = `${hoje.getFullYear()}-${String(hoje.getMonth()+1).padStart(2,'0')}`;
  const ativos = alunos.filter(a => a.status === 'ativo').length;
  const emDebito = alunos.filter(a => {
    const p = pagamentos[`${chaveAtual}:${a.id}`];
    return a.status === 'ativo' && (!p || p.status === 'pendente');
  }).length;
  const receitaAtual = receitaMensal[receitaMensal.length-1]?.receita || 0;
  const provasNoMes = Object.values(provasPassadas).flat().filter(p =>
    p.data && p.data.startsWith(chaveAtual)
  ).length;

  return (
    <div style={{ padding: 28 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 24 }}>📊 Relatórios</h1>

      {/* Resumo geral */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          ['👥 Alunos Ativos', ativos, C.green],
          ['🏅 Provas este Mês', provasNoMes, '#3B82F6'],
          ['💵 Receita do Mês', `R$ ${receitaAtual}`, C.green],
          ['⚠️ Em Débito', emDebito, emDebito > 0 ? C.danger : C.green],
        ].map(([label, val, cor]) => (
          <div key={label} style={S.card}>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: cor }}>{val}</div>
          </div>
        ))}
      </div>

      {/* Gráfico de receita */}
      <div style={{ ...S.card, marginBottom: 20 }}>
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>💰 Receita Mensal (últimos 6 meses)</div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={receitaMensal}>
            <CartesianGrid strokeDasharray="3 3" stroke="#222" />
            <XAxis dataKey="mes" tick={{ fill: C.muted, fontSize: 11 }} />
            <YAxis tick={{ fill: C.muted, fontSize: 11 }} tickFormatter={v => `R$${v}`} />
            <Tooltip
              contentStyle={{ background: C.card2, border: `1px solid ${C.border}`, borderRadius: 8 }}
              labelStyle={{ color: C.white }}
              formatter={v => [`R$ ${v}`, 'Receita']}
            />
            <Bar dataKey="receita" fill={C.green} radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Ranking por pace */}
        <div style={S.card}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>⚡ Ranking por Pace Médio</div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr>
              <th style={S.th}>#</th>
              <th style={S.th}>Aluno</th>
              <th style={S.th}>Pace Médio</th>
              <th style={S.th}>Provas</th>
            </tr></thead>
            <tbody>
              {rankingPace.map((a, i) => (
                <tr key={a.id}>
                  <td style={{ ...S.td, fontWeight: 800, color: i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : i === 2 ? '#CD7F32' : C.muted }}>
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i+1}º`}
                  </td>
                  <td style={S.td}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Avatar aluno={a} size={26} />
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{a.nome.split(' ')[0]}</span>
                    </div>
                  </td>
                  <td style={{ ...S.td, color: C.green, fontWeight: 700 }}>{a.mediaPaceStr}</td>
                  <td style={{ ...S.td, color: C.muted }}>{a.totalProvas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Ranking por volume */}
        <div style={S.card}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>🏃 Ranking por Volume (km)</div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr>
              <th style={S.th}>#</th>
              <th style={S.th}>Aluno</th>
              <th style={S.th}>Total km</th>
              <th style={S.th}>Provas</th>
            </tr></thead>
            <tbody>
              {rankingVol.map((a, i) => (
                <tr key={a.id}>
                  <td style={{ ...S.td, fontWeight: 800, color: i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : i === 2 ? '#CD7F32' : C.muted }}>
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i+1}º`}
                  </td>
                  <td style={S.td}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Avatar aluno={a} size={26} />
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{a.nome.split(' ')[0]}</span>
                    </div>
                  </td>
                  <td style={{ ...S.td, color: C.green, fontWeight: 700 }}>{a.vol} km</td>
                  <td style={{ ...S.td, color: C.muted }}>{a.provas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── COMPONENTE RAIZ ──────────────────────────────────────────
function App() {
  // Estado global
  const [alunos, setAlunos] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ec_alunos')) || SAMPLE_ALUNOS; } catch { return SAMPLE_ALUNOS; }
  });
  const [provasPassadas, setProvasPassadas] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ec_pp')) || SAMPLE_PROVAS_PASSADAS; } catch { return SAMPLE_PROVAS_PASSADAS; }
  });
  const [provasFuturas, setProvasFuturas] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ec_pf')) || SAMPLE_PROVAS_FUTURAS; } catch { return SAMPLE_PROVAS_FUTURAS; }
  });
  const [eventos, setEventos] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ec_eventos')) || []; } catch { return []; }
  });
  const [pagamentos, setPagamentos] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ec_pag')) || {}; } catch { return {}; }
  });
  const [treinos, setTreinos] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ec_treinos')) || {}; } catch { return {}; }
  });

  const [aba, setAba] = useState('alunos');
  const [alunoSelecionado, setAlunoSelecionado] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Persistência automática
  useEffect(() => { localStorage.setItem('ec_alunos', JSON.stringify(alunos)); }, [alunos]);
  useEffect(() => { localStorage.setItem('ec_pp', JSON.stringify(provasPassadas)); }, [provasPassadas]);
  useEffect(() => { localStorage.setItem('ec_pf', JSON.stringify(provasFuturas)); }, [provasFuturas]);
  useEffect(() => { localStorage.setItem('ec_eventos', JSON.stringify(eventos)); }, [eventos]);
  useEffect(() => { localStorage.setItem('ec_pag', JSON.stringify(pagamentos)); }, [pagamentos]);
  useEffect(() => { localStorage.setItem('ec_treinos', JSON.stringify(treinos)); }, [treinos]);

  // Toast
  function addToast(msg, type = 'success') {
    const id = uid();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  }
  function removeToast(id) { setToasts(prev => prev.filter(t => t.id !== id)); }

  // Renderizar aba
  function renderAba() {
    const props = { alunos, setAlunos, provasPassadas, setProvasPassadas, provasFuturas, setProvasFuturas, pagamentos, setPagamentos, eventos, setEventos, treinos, setTreinos, alunoSelecionado, setAlunoSelecionado, toast: addToast };
    switch (aba) {
      case 'alunos':     return <AbaAlunos {...props} />;
      case 'calendario': return <AbaCalendario {...props} />;
      case 'financeiro': return <AbaFinanceiro {...props} />;
      case 'pace':       return <AbaPace />;
      case 'treinos':    return <AbaTreinos {...props} />;
      case 'relatorios': return <AbaRelatorios {...props} />;
      default:           return null;
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
      <Sidebar abaAtiva={aba} setAba={setAba} alunos={alunos} alunoSelecionado={alunoSelecionado} setAlunoSelecionado={setAlunoSelecionado} />
      <main style={S.main}>
        {renderAba()}
      </main>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

// ─── ENTRY POINT ──────────────────────────────────────────────
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
