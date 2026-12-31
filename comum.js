// Código comum do painel TeamTrack PRO.
export const LOGO = "data:image/png;base64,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";
const FB = 'https://www.gstatic.com/firebasejs/12.0.0/';
export const VERSAO = 12;

/* ---------- utilidades ---------- */
export const $ = s => document.querySelector(s);
// Monta elementos só com texto puro: nada vindo de planilha ou digitado vira código na página.
export function h(tag, props, ...filhos) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k in el && k !== 'list' && k !== 'form') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...filhos.flat(3).filter(f => f !== null && f !== undefined && f !== false && f !== ''));
  return el;
}
let fila = Promise.resolve();
export function aviso(titulo, texto, botoes = [['OK', true]]) {
  fila = fila.then(() => new Promise(res => {
    let resposta = null;
    const d = h('dialog', { class: 'aviso' }, h('h3', {}, titulo), h('p', {}, texto),
      h('div', { class: 'linha' }, botoes.map(([r, v], i) => h('button', { class: i ? 'btn2' : 'btn', type: 'button', onclick: () => { resposta = v; d.close(); } }, r))));
    d.addEventListener('close', () => { d.remove(); res(resposta); });
    document.body.append(d); d.showModal();
  }));
  return fila;
}
export function toast(t) { document.querySelectorAll('.toast').forEach(x => x.remove()); const el = h('div', { class: 'toast', role: 'status' }, t); document.body.append(el); setTimeout(() => el.remove(), 3500); }
export const semAcento = t => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const chave = t => semAcento(t).toUpperCase().replace(/\s+/g, ' ').trim();
export const dois = n => String(n).padStart(2, '0');
export const isoLocal = (d = new Date()) => `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
export const br = iso => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : ''; };
export const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export const SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
export const diasNoMes = mes => { const [a, m] = mes.split('-').map(Number); return new Date(a, m, 0).getDate(); };
export const diaSemana = (mes, d) => { const [a, m] = mes.split('-').map(Number); return new Date(a, m - 1, d).getDay(); };
export const nomeMes = mes => { const [a, m] = mes.split('-').map(Number); return `${MESES[m - 1]} de ${a}`; };
export const mesDe = (d = new Date()) => `${d.getFullYear()}-${dois(d.getMonth() + 1)}`;
export const somaMes = (mes, n) => { const [a, m] = mes.split('-').map(Number); return mesDe(new Date(a, m - 1 + n, 1)); };
export const curto = nome => { const p = String(nome || '').trim().split(/\s+/); return p.length > 1 ? `${p[0]} ${p[p.length - 1][0]}.` : p[0] || ''; };
export const primeiro = nome => { const p = String(nome || '').trim().split(/\s+/)[0] || ''; return p.charAt(0) + p.slice(1).toLowerCase(); };
export const hora = iso => iso ? new Date(iso).toTimeString().slice(0, 5) : '';
export async function esperar(btn, fn) { const t = btn.textContent; btn.disabled = true; try { await fn(); } finally { btn.disabled = false; if (btn.textContent === '...') btn.textContent = t; } }

/* ---------- regras da escala ---------- */
export const CIDADES = ['ARARAQUARA', 'ARAÇATUBA', 'BAURU', 'MARÍLIA', 'PRESIDENTE PRUDENTE', 'RIBEIRÃO PRETO', 'SÃO CARLOS'];
export const MODO_PADRAO = { 'ARARAQUARA': 'rev', 'ARAÇATUBA': 'rev', 'RIBEIRÃO PRETO': 'rev', 'SÃO CARLOS': 'rev', 'BAURU': 'fixo', 'MARÍLIA': 'fixo', 'PRESIDENTE PRUDENTE': 'fixo' };
export const FUNCOES = { tecnico: 'Técnico (revezamento)', fixo: 'Técnico fixo', folguista: 'Folguista', soldador: 'Soldador', ajudante: 'Ajudante', coordenador: 'Coordenador', outro: 'Outro' };
// Horário em que a localização é enviada. No dia de plantão (p) vale o dia todo. Início igual ao fim quer dizer 24 horas.
// O aplicativo Android segue a mesma regra: quem mudar aqui precisa mudar em Nucleo.java.
export const HORARIO = { i: '07:00', f: '18:00', p: true };
export function noHorario(hor, dePlantao, d = new Date()) {
  const x = { ...HORARIO, ...(hor || {}) }, min = t => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5)), a = min(x.i), b = min(x.f), m = d.getHours() * 60 + d.getMinutes();
  return (dePlantao && x.p) || a === b || (m >= a && m < b);
}
// O plantão troca na sexta às 16h: até lá vale o dia anterior.
export const diaDoPlantao = (d = new Date()) => { const v = new Date(d); if (v.getDay() === 5 && v.getHours() < 16) v.setDate(v.getDate() - 1); return v; };
export const ORDEM_FUNCAO = ['tecnico', 'fixo', 'folguista', 'soldador', 'ajudante', 'coordenador', 'outro'];
// Códigos de cada dia: F folga, FC folga concedida pelo coordenador, FE férias, AF afastamento.
export const CODIGOS = { F: { nome: 'Folga', cor: '#2563EB', txt: '#fff' }, FC: { nome: 'Folga concedida', cor: '#FDE047', txt: '#111827' }, FE: { nome: 'Férias', cor: '#F59E0B', txt: '#111827' }, AF: { nome: 'Afastamento', cor: '#6B7280', txt: '#fff' } };
export const fora = c => !!CODIGOS[c];

/* ---------- Firebase ---------- */
export let A, U, F, auth, db, config;
const ERROS = {
  'auth/invalid-credential': 'E-mail ou senha incorretos.', 'auth/wrong-password': 'E-mail ou senha incorretos.', 'auth/user-not-found': 'E-mail ou senha incorretos.', 'auth/invalid-email': 'E-mail inválido.',
  'auth/email-already-in-use': 'Este e-mail já está cadastrado.', 'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.', 'auth/too-many-requests': 'Muitas tentativas. Aguarde alguns minutos.',
  'auth/network-request-failed': 'Sem conexão com a internet.', 'auth/operation-not-allowed': 'Ative "E-mail/senha" no Firebase, em Authentication > Método de login.', 'auth/configuration-not-found': 'Ative "E-mail/senha" no Firebase, em Authentication > Método de login.',
  'permission-denied': 'O Firebase não autorizou. Confira se as regras do TeamTrack foram publicadas no Firestore.', 'unavailable': 'Sem conexão com a internet.', 'not-found': 'Banco de dados não encontrado. Crie o Firestore Database no Firebase.'
};
export const msgErro = e => ERROS[e?.code] || `Não foi possível concluir. ${e?.code || e?.message || ''}`.trim();
export async function iniciarFirebase() {
  const r = await fetch('firebase.js').catch(() => null);
  if (!r?.ok) throw new Error('Não encontrei o arquivo firebase.js. Envie-o para o GitHub, junto com os outros arquivos.');
  const texto = await r.text(), faltam = []; config = {};
  for (const c of ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId']) {
    const m = texto.match(new RegExp('\\b' + c + '["\']?\\s*:\\s*["\']\\s*([^"\'\\n]*?)\\s*["\']'));
    if (!m || !m[1]) faltam.push(c); else config[c] = m[1];
  }
  if (faltam.length) throw new Error('No firebase.js faltam: ' + faltam.join(', '));
  [A, U, F] = await Promise.all(['app', 'auth', 'firestore'].map(n => import(`${FB}firebase-${n}.js`)));
  const fb = A.initializeApp(config);
  auth = U.getAuth(fb); auth.languageCode = 'pt-BR';
  db = F.initializeFirestore(fb, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) });
}
// Cria um login numa segunda conexão, sem desconectar quem está usando. Devolve o código do usuário.
export async function criarLogin(email, senha) {
  const temp = A.initializeApp(config, 'novo-' + Date.now() + Math.random());
  try { const { user } = await U.createUserWithEmailAndPassword(U.initializeAuth(temp, { persistence: U.inMemoryPersistence }), email, senha); return user.uid; }
  finally { await A.deleteApp(temp); }
}

/* ---------- cópia de segurança ---------- */
// Baixa tudo o que está no banco num arquivo só. O aviso aparece uma vez por semana, no computador de quem administra.
const DIAS_COPIA = 7, marcaCopia = (k, v) => { try { if (v === undefined) return Number(localStorage.getItem('copia-' + k)) || 0; localStorage.setItem('copia-' + k, String(v)); } catch { return 0; } };
export async function baixarCopia(app, colecoes) {
  if (!navigator.onLine) return aviso('Sem internet', 'Conecte o computador à internet para baixar a cópia.');
  const dados = {}, fora = []; let n = 0;
  for (const c of colecoes) {
    try { const s = await F.getDocsFromServer(F.collection(db, c)); dados[c] = Object.fromEntries(s.docs.map(d => [d.id, d.data()])); n += s.docs.length; }
    catch (e) { console.error(e); fora.push(c); }
  }
  if (!n) return aviso('A cópia não foi feita', 'O Firebase não liberou a leitura. Confira a internet e as regras.');
  const u = URL.createObjectURL(new Blob([JSON.stringify({ programa: app, projeto: config.projectId, feita_em: new Date().toISOString(), faltou: fora, dados })], { type: 'application/json' }));
  h('a', { href: u, download: `Copia_${app}_${isoLocal()}.json` }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000);
  if (!fora.length) marcaCopia(app, Date.now());
  return aviso(fora.length ? 'Cópia incompleta' : 'Cópia baixada', `${n.toLocaleString('pt-BR')} registros foram para a pasta Downloads.${fora.length ? `\nNão consegui ler: ${fora.join(', ')}.` : ''}\n\nGuarde o arquivo em outro lugar, como um pendrive ou o Drive da empresa.`);
}
export async function lembrarCopia(app, colecoes) {
  const ult = marcaCopia(app), adiada = marcaCopia(app + '-depois');
  if (Date.now() - ult < DIAS_COPIA * 864e5 || Date.now() - adiada < 864e5) return;
  const quer = await aviso('Cópia de segurança', `${ult ? `A última cópia neste computador foi em ${new Date(ult).toLocaleDateString('pt-BR')}.` : 'Ainda não há cópia feita neste computador.'}\n\nQuer baixar agora?`, [['Baixar agora', true], ['Depois', false]]);
  if (quer) await baixarCopia(app, colecoes); else marcaCopia(app + '-depois', Date.now());
}
// Engrenagem de configurações, desenhada aqui para não depender de fonte.
function engrenagem() {
  const el = (t, a) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const s = el('svg', { viewBox: '0 0 24 24', width: 20, height: 20, 'aria-hidden': 'true', fill: 'none', stroke: 'currentColor' });
  s.append(el('circle', { cx: 12, cy: 12, r: 5.4, 'stroke-width': 3.4 }), ...Array.from({ length: 8 }, (_, i) => el('path', { d: 'M12 5.5V1.6', 'stroke-width': 3.6, transform: `rotate(${i * 45} 12 12)` })));
  return s;
}
// Botão que abre uma lista com as funções de administração. Some quando todas estão escondidas.
export function menu(rotulo, ...itens) {
  const d = h('details', { class: 'menu' }, h('summary', { class: 'btn2 cfg', title: rotulo, 'aria-label': rotulo }, engrenagem()), h('div', {}, itens));
  d.addEventListener('click', e => { if (e.target.closest('div button')) d.open = false; });
  addEventListener('pointerdown', e => { if (!d.contains(e.target)) d.open = false; }); addEventListener('keydown', e => { if (e.key === 'Escape') d.open = false; });
  return d;
}

/* ---------- nome e login ---------- */
export const sair = () => U.signOut(auth);
const centro = (...c) => $('#app').replaceChildren(h('div', { class: 'centro' }, c), rodape());
const btnSair = () => h('button', { class: 'btn2', type: 'button', onclick: sair }, 'Sair');
// Letras no mesmo traço do logo da Engemont, como no OS Control e no StockFlow.
const LETRAS = {
  O: [37, 'M8.6 3.8H28.4A4.8 4.8 0 0 1 33.2 8.6V18.4A4.8 4.8 0 0 1 28.4 23.2H8.6A4.8 4.8 0 0 1 3.8 18.4V8.6A4.8 4.8 0 0 1 8.6 3.8Z'],
  C: [35, 'M35 3.8H8.6A4.8 4.8 0 0 0 3.8 8.6V18.4A4.8 4.8 0 0 0 8.6 23.2H35'],
  T: [36, 'M0 3.8H36M18 3.8V27'],
  R: [36, 'M3.8 27V3.8H27.4A4.8 4.8 0 0 1 32.2 8.6V11.2A4.8 4.8 0 0 1 27.4 16H11M21 16L32 27.5'],
  P: [36, 'M3.8 27V3.8H27.4A4.8 4.8 0 0 1 32.2 8.6V11.9A4.8 4.8 0 0 1 27.4 16.7H3.8'],
  K: [34, 'M3.8 0V27M3.8 14.6H14.5L31 0M14.5 14.6L32 27.5'],
  E: [35, 'M35 3.8H8.6A4.8 4.8 0 0 0 3.8 8.6V18.4A4.8 4.8 0 0 0 8.6 23.2H35M3.8 13.5H28'],
  A: [37, 'M3.8 27V8.6A4.8 4.8 0 0 1 8.6 3.8H28.4A4.8 4.8 0 0 1 33.2 8.6V27M3.8 15.5H33.2'],
  M: [44, 'M3.8 27V8.6A4.8 4.8 0 0 1 8.6 3.8H17.2A4.8 4.8 0 0 1 22 8.6V20M22 8.6A4.8 4.8 0 0 1 26.8 3.8H35.4A4.8 4.8 0 0 1 40.2 8.6V27']
};
function nomeDesenhado() {
  const ns = 'http://www.w3.org/2000/svg', el = (t, a) => { const e = document.createElementNS(ns, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const svg = el('svg', { role: 'img', 'aria-label': 'TeamTrack PRO' }); let x = 0;
  const palavra = (p, cor) => { const g = el('g', { fill: 'none', stroke: cor, 'stroke-width': 7.6 }); for (const l of p) { g.append(el('path', { d: LETRAS[l][1], transform: `translate(${x} 0)` })); x += LETRAS[l][0] + 4; } svg.append(g); x += 12; };
  palavra('TEAM', 'var(--texto)'); palavra('TRACK', 'var(--primaria)');
  const ini = x; x += 9 / .68;
  const g = el('g', { fill: 'none', stroke: '#fff', 'stroke-width': 7.6, transform: `translate(${ini + 9} 4.3) scale(.68)` }); let y = 0;
  for (const l of 'PRO') { g.append(el('path', { d: LETRAS[l][1], transform: `translate(${y} 0)` })); y += LETRAS[l][0] + 4; }
  const larg = (y - 4) * .68 + 18;
  svg.append(el('rect', { x: ini, y: 0, width: larg, height: 27, rx: 5, fill: 'var(--primaria)' }), g);
  svg.setAttribute('viewBox', `0 0 ${ini + larg} 27`);
  return svg;
}
// O mesmo desenho do nome, para as imagens. Devolve a largura usada.
export function desenharMarca(g, x, y, alt) {
  const larg = p => [...p].reduce((s, l) => s + LETRAS[l][0] + 4, 0), ini = larg('TEAM') + larg('TRACK') + 24, lp = (larg('PRO') - 4) * .68 + 18;
  g.save(); g.translate(x, y); g.scale(alt / 27, alt / 27); g.lineWidth = 7.6; g.setLineDash([]);
  const palavra = (p, cor) => { g.strokeStyle = cor; for (const l of p) { g.stroke(new Path2D(LETRAS[l][1])); g.translate(LETRAS[l][0] + 4, 0); } };
  g.save(); palavra('TEAM', '#1F2937'); g.translate(12, 0); palavra('TRACK', '#B91C1C'); g.restore();
  g.fillStyle = '#B91C1C'; g.beginPath(); g.roundRect(ini, 0, lp, 27, 5); g.fill(); g.translate(ini + 9, 4.3); g.scale(.68, .68); palavra('PRO', '#fff'); g.restore();
  return (ini + lp) * alt / 27;
}
export const marca = () => h('div', { class: 'marca' }, nomeDesenhado());
export const engemont = () => h('img', { class: 'eng', src: LOGO, alt: 'Engemont' });
export const rodape = () => h('footer', {}, h('span', {}, `Versão ${VERSAO} | Desenvolvido por `, h('b', {}, 'GOP')), h('img', { src: LOGO, alt: 'Engemont' }));
function telaLogin() {
  const email = h('input', { type: 'email', required: true, autocomplete: 'username' }), senha = h('input', { type: 'password', required: true, autocomplete: 'current-password' });
  const btn = h('button', { class: 'btn' }, 'Entrar');
  centro(h('form', { class: 'box login', onsubmit: async e => {
    e.preventDefault(); btn.disabled = true;
    try { await U.signInWithEmailAndPassword(auth, email.value.trim(), senha.value); } catch (er) { aviso('Não foi possível entrar', msgErro(er)); btn.disabled = false; }
  } }, marca(), h('label', {}, 'E-mail', email), h('label', {}, 'Senha', senha), btn,
  h('button', { class: 'esq', type: 'button', onclick: async () => {
    if (!email.value.trim()) return aviso('Aviso', 'Digite seu e-mail primeiro.');
    try { await U.sendPasswordResetEmail(auth, email.value.trim()); aviso('Verifique seu e-mail', 'Se o e-mail estiver cadastrado, você vai receber um link para criar uma nova senha.'); } catch (er) { aviso('Erro', msgErro(er)); }
  } }, 'Esqueci a senha')));
}
// Só a coordenação usa o painel. O dono é definido nas regras do Firebase; os demais são liberados em "Acessos".
export function comecar({ aoEntrar }) {
  iniciarFirebase().then(() => {
    let parar = null;
    U.onAuthStateChanged(auth, async user => {
      parar?.(); parar = null;
      if (!user) return telaLogin();
      centro('Carregando...');
      try {
        await F.getDoc(F.doc(db, 'tt_config', 'geral'));
        let nome = user.email;
        try { const u = await F.getDoc(F.doc(db, 'tt_usuarios', user.uid)); if (u.exists()) nome = u.data().nome || nome; } catch { /* dono sem cadastro */ }
        parar = aoEntrar({ id: user.uid, email: user.email, nome }) || null;
      } catch (e) {
        if (e?.code === 'permission-denied') return centro(h('b', {}, 'Este acesso não está liberado no TeamTrack.'), 'Fale com a coordenação. Se você é o dono, confira se as regras do Firebase foram publicadas com o seu e-mail.', h('small', {}, user.email), btnSair());
        centro(h('b', {}, 'Não foi possível abrir.'), msgErro(e), btnSair());
      }
    });
  }).catch(e => { console.error(e); centro(h('b', {}, 'O sistema não conseguiu iniciar.'), navigator.onLine ? String(e.message || e) : 'Sem internet.', h('button', { class: 'btn', onclick: () => location.reload() }, 'Tentar de novo')); });
}

/* ---------- imagens ---------- */
export function botoesImagem(c, nome, extra) {
  const blob = () => new Promise(ok => c.toBlob(ok, 'image/png'));
  const pode = (() => { try { return !!navigator.canShare && navigator.canShare({ files: [new File([new Blob([''], { type: 'image/png' })], 'x.png', { type: 'image/png' })] }); } catch { return false; } })();
  const env = h('button', { class: 'btn', type: 'button', onclick: () => esperar(env, async () => { try { await navigator.share({ files: [new File([await blob()], nome, { type: 'image/png' })], title: 'Escala' }); } catch (e) { if (e?.name !== 'AbortError') aviso('Não foi possível enviar', 'Use Baixar imagem e anexe no WhatsApp.'); } }) }, 'Enviar imagem');
  const cp = h('button', { class: 'btn2', type: 'button', onclick: () => esperar(cp, async () => { try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob() })]); toast('Imagem copiada. Cole no WhatsApp com Ctrl + V.'); } catch { aviso('Não foi possível copiar', 'Use Baixar imagem e anexe no WhatsApp.'); } }) }, 'Copiar imagem');
  const bx = h('button', { class: 'btn2', type: 'button', onclick: async () => { const u = URL.createObjectURL(await blob()); h('a', { href: u, download: nome }).click(); setTimeout(() => URL.revokeObjectURL(u), 2000); } }, 'Baixar imagem');
  return h('div', { class: 'linha' }, pode ? env : null, navigator.clipboard && window.ClipboardItem && matchMedia('(pointer:fine)').matches ? cp : null, bx, extra);
}
