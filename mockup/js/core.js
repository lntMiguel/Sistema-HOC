/* ==========================================================
   House of Cards — dados de demonstração + utilitários
   Tudo roda no navegador (localStorage). Nada é enviado.
   ========================================================== */
(function () {
  const KEY = 'hoc_demo_v1';
  const ROOT = document.currentScript.src.replace(/js\/core\.js.*$/, '');
  const IMG = ROOT + 'assets/produtos/';

  const TIPOS = ['Booster Box', 'Elite Trainer Box', 'Coleção Especial', 'Blister Triplo', 'Booster Avulso', 'Lata (Tin)', 'Deck Pré-montado'];
  const COLECOES = ['Celebração 30 Anos', 'Mega Evolução', 'Fogo Fantasmagórico', 'Rivais Predestinados', 'Evoluções Prismáticas'];

  const seed = () => {
    const hoje = new Date();
    const d = (n) => { const x = new Date(hoje); x.setDate(x.getDate() - n); return x.toISOString(); };
    const f = (n) => { const x = new Date(hoje); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
    return {
      config: { loja: 'House of Cards', pixChave: 'exemplo@loja-demo.invalid', cidade: 'CIDADE' },
      produtos: [
        { id: 1, nome: 'Coleção Treinador Avançado — Celebração 30 Anos', tipo: 'Elite Trainer Box', colecao: 'Celebração 30 Anos', idioma: 'PT', custo: 390, preco: 549.9, estoque: 4, minimo: 2, img: IMG + 'treinador-avancado.webp', destaque: true, descricao: '9 boosters, 65 protetores de carta, 45 cartas de energia, dados, marcadores e caixa colecionável dourada.' },
        { id: 2, nome: 'Coleção com Pôster — Lendárias de Kanto', tipo: 'Coleção Especial', colecao: 'Celebração 30 Anos', idioma: 'PT', custo: 135, preco: 199.9, estoque: 7, minimo: 3, img: IMG + 'colecao-poster.png', destaque: true, descricao: '3 cartas promocionais (Zapdos, Articuno e Moltres), pôster exclusivo e boosters da coleção.' },
        { id: 3, nome: 'Blister Triplo 30 Anos — Eevee', tipo: 'Blister Triplo', colecao: 'Celebração 30 Anos', idioma: 'PT', custo: 62, preco: 99.9, estoque: 12, minimo: 5, img: IMG + 'blister-eevee.png', destaque: true, descricao: '2 boosters, 1 carta promocional de Eevee e moeda comemorativa. Contém 13 cartas.' },
        { id: 4, nome: 'Blister Triplo 30 Anos — Exeggutor de Alola', tipo: 'Blister Triplo', colecao: 'Celebração 30 Anos', idioma: 'PT', custo: 62, preco: 99.9, estoque: 2, minimo: 5, img: IMG + 'blister-exeggutor.webp', destaque: false, descricao: '3 boosters, carta promocional de Exeggutor de Alola e cartela de adesivos. Contém 19 cartas.' },
        { id: 5, nome: 'Booster Box Mega Evolução (36 boosters)', tipo: 'Booster Box', colecao: 'Mega Evolução', idioma: 'PT', custo: 640, preco: 899.9, estoque: 3, minimo: 1, img: '', destaque: true, descricao: 'Display lacrado com 36 boosters de 10 cartas.' },
        { id: 6, nome: 'Booster Avulso — Celebração 30 Anos', tipo: 'Booster Avulso', colecao: 'Celebração 30 Anos', idioma: 'PT', custo: 18, preco: 29.9, estoque: 48, minimo: 20, img: '', destaque: false, descricao: 'Booster com 6 cartas da coleção comemorativa.' },
        { id: 7, nome: 'Treinador Avançado — Fogo Fantasmagórico', tipo: 'Elite Trainer Box', colecao: 'Fogo Fantasmagórico', idioma: 'PT', custo: 280, preco: 389.9, estoque: 0, minimo: 2, img: '', destaque: false, descricao: '9 boosters, protetores, dados e acessórios.' },
        { id: 8, nome: 'Lata Pikachu — Celebração 30 Anos', tipo: 'Lata (Tin)', colecao: 'Celebração 30 Anos', idioma: 'PT', custo: 95, preco: 149.9, estoque: 6, minimo: 2, img: '', destaque: false, descricao: 'Lata colecionável com 4 boosters e carta promocional.' }
      ],
      clientes: [
        { id: 1, nome: 'Lucas Andrade', whats: '5511987654321', cidade: 'São Paulo/SP', obs: 'Prefere retirada' },
        { id: 2, nome: 'Mariana Costa', whats: '5511976543210', cidade: 'Guarulhos/SP', obs: '' },
        { id: 3, nome: 'Rafael Lima', whats: '5521998877665', cidade: 'Rio de Janeiro/RJ', obs: 'Sempre pede envio por SEDEX' },
        { id: 4, nome: 'Beatriz Souza', whats: '5511965432109', cidade: 'Osasco/SP', obs: '' },
        { id: 5, nome: 'Pedro Henrique', whats: '5531991122334', cidade: 'Belo Horizonte/MG', obs: 'Coleciona Eevee' },
        { id: 6, nome: 'Juliana Martins', whats: '5511954321098', cidade: 'São Paulo/SP', obs: '' },
        { id: 7, nome: 'Gabriel Rocha', whats: '5541993344556', cidade: 'Curitiba/PR', obs: '' }
      ],
      vendas: [
        { id: 1041, clienteId: 1, itens: [{ pid: 1, qtd: 1, preco: 549.9 }], data: d(0), pago: 549.9, envio: 'retirada', rastreio: '', canal: 'whatsapp' },
        { id: 1040, clienteId: 3, itens: [{ pid: 2, qtd: 1, preco: 199.9 }, { pid: 3, qtd: 2, preco: 99.9 }], data: d(1), pago: 0, envio: 'separar', rastreio: '', canal: 'whatsapp' },
        { id: 1039, clienteId: 5, itens: [{ pid: 3, qtd: 3, preco: 99.9 }], data: d(2), pago: 150, envio: 'separar', rastreio: '', canal: 'enquete' },
        { id: 1038, clienteId: 2, itens: [{ pid: 5, qtd: 1, preco: 899.9 }], data: d(3), pago: 899.9, envio: 'enviado', rastreio: 'QB123456789BR', canal: 'whatsapp' },
        { id: 1037, clienteId: 7, itens: [{ pid: 6, qtd: 10, preco: 27.9 }], data: d(5), pago: 279, envio: 'entregue', rastreio: 'QB987654321BR', canal: 'enquete' },
        { id: 1036, clienteId: 4, itens: [{ pid: 8, qtd: 1, preco: 149.9 }], data: d(8), pago: 149.9, envio: 'entregue', rastreio: '', canal: 'whatsapp' },
        { id: 1035, clienteId: 6, itens: [{ pid: 2, qtd: 2, preco: 199.9 }], data: d(12), pago: 399.8, envio: 'entregue', rastreio: 'QB555444333BR', canal: 'enquete' },
        { id: 1034, clienteId: 1, itens: [{ pid: 4, qtd: 2, preco: 99.9 }], data: d(16), pago: 199.8, envio: 'retirada', rastreio: '', canal: 'whatsapp' }
      ],
      prevendas: [
        { id: 1, titulo: 'Booster Box Mega Evolução — Heróis Excelsos', tipo: 'Booster Box', preco: 949.9, limite: 2, vagas: 10, previsao: f(18), status: 'aberta',
          reservas: [{ clienteId: 3, qtd: 1, pago: true }, { clienteId: 5, qtd: 2, pago: true }, { clienteId: 7, qtd: 1, pago: false }, { clienteId: 2, qtd: 1, pago: true }] },
        { id: 2, titulo: 'Coleção Premium Pikachu 30 Anos', tipo: 'Coleção Especial', preco: 699.9, limite: 1, vagas: 6, previsao: f(6), status: 'aberta',
          reservas: [{ clienteId: 1, qtd: 1, pago: true }, { clienteId: 4, qtd: 1, pago: false }, { clienteId: 6, qtd: 1, pago: true }] },
        { id: 3, titulo: 'Blister Triplo 30 Anos — Eevee (reposição)', tipo: 'Blister Triplo', preco: 99.9, limite: 3, vagas: 12, previsao: f(-1), status: 'chegou', produtoId: 3,
          reservas: [{ clienteId: 5, qtd: 3, pago: true }, { clienteId: 2, qtd: 2, pago: false }] }
      ],
      pedidos: [
        { id: 'HOC-2311', nome: 'Thiago Ferreira', email: 'thiago@exemplo.com', whats: '5511912345678', itens: [{ pid: 2, qtd: 1, preco: 199.9 }], frete: 25, entrega: 'Envio — tabela Sudeste', data: d(0), status: 'comprovante', pagamento: 'pix-manual' },
        { id: 'HOC-2310', nome: 'Camila Nunes', email: 'camila@exemplo.com', whats: '5511923456789', itens: [{ pid: 3, qtd: 2, preco: 99.9 }], frete: 0, entrega: 'Retirada na loja', data: d(0), status: 'aguardando', pagamento: 'pix-manual' },
        { id: 'HOC-2309', nome: 'André Dias', email: 'andre@exemplo.com', whats: '5521934567890', itens: [{ pid: 1, qtd: 1, preco: 549.9 }], frete: 38.4, entrega: 'SEDEX', data: d(1), status: 'pago', pagamento: 'cartao' },
        { id: 'HOC-2308', nome: 'Larissa Prado', email: 'larissa@exemplo.com', whats: '5531945678901', itens: [{ pid: 8, qtd: 1, preco: 149.9 }], frete: 22.9, entrega: 'PAC', data: d(2), status: 'enviado', pagamento: 'pix-auto', rastreio: 'QB246813579BR' }
      ],
      seq: { produto: 9, cliente: 8, venda: 1042, prevenda: 4 }
    };
  };

  /* Ajusta dados já salvos no navegador por versões anteriores da demo */
  const migrate = (s) => {
    s.config = seed().config;
    s.prevendas.forEach((p) => {
      p.titulo = p.titulo.replace('Ascensão Heroica', 'Heróis Excelsos'); delete p.sinal;
      p.reservas.forEach((r) => { if ('sinalPago' in r) { r.pago = r.sinalPago; delete r.sinalPago; } });
    });
    s.produtos.forEach((p) => { p.nome = p.nome.replace('Ascensão Heroica', 'Heróis Excelsos'); });
    return s;
  };

  const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.produtos) return migrate(s); } catch (e) {} return seed(); };
  let state = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

  /* ---------- Formatação ---------- */
  const money = (v) => (Number(v) || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const date = (iso) => new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
  const dateLong = (iso) => new Date(iso.length === 10 ? iso + 'T12:00' : iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const phone = (w) => { const n = String(w).replace(/\D/g, '').replace(/^55/, ''); return n.length === 11 ? `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}` : n; };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const initials = (n) => n.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();

  /* ---------- Regras ---------- */
  const produto = (id) => state.produtos.find((p) => p.id === +id);
  const cliente = (id) => state.clientes.find((c) => c.id === +id);
  const totalItens = (itens) => itens.reduce((s, i) => s + i.qtd * i.preco, 0);
  const statusPg = (v) => { const t = totalItens(v.itens); return v.pago >= t - 0.001 ? 'pago' : v.pago > 0 ? 'parcial' : 'pendente'; };

  /* ---------- Pix copia e cola (BR Code estático, padrão do Banco Central) ---------- */
  const tlv = (id, v) => id + String(v.length).padStart(2, '0') + v;
  const crc16 = (str) => {
    let crc = 0xffff;
    for (let i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
    return crc.toString(16).toUpperCase().padStart(4, '0');
  };
  const pix = (valor, txid = '***') => {
    const c = state.config;
    const norm = (s, n) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().slice(0, n);
    let p = tlv('00', '01') + tlv('26', tlv('00', 'br.gov.bcb.pix') + tlv('01', c.pixChave)) + tlv('52', '0000') + tlv('53', '986');
    if (valor) p += tlv('54', Number(valor).toFixed(2));
    p += tlv('58', 'BR') + tlv('59', norm(c.loja, 25)) + tlv('60', norm(c.cidade, 15)) + tlv('62', tlv('05', String(txid).replace(/[^A-Za-z0-9*]/g, '').slice(0, 25) || '***')) + '6304';
    return p + crc16(p);
  };

  /* ---------- WhatsApp ---------- */
  const wa = (numero, texto) => `https://wa.me/${String(numero).replace(/\D/g, '')}?text=${encodeURIComponent(texto)}`;

  /* ---------- UI: toast, modal, cópia ---------- */
  const toast = (msg) => {
    let w = document.querySelector('.toast-wrap');
    if (!w) { w = document.createElement('div'); w.className = 'toast-wrap'; document.body.appendChild(w); }
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; w.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  };
  const modal = ({ title, body, foot = '', wide = false, onOpen }) => {
    const bd = document.createElement('div'); bd.className = 'modal-backdrop open';
    bd.innerHTML = `<div class="modal" role="dialog" aria-modal="true" style="${wide ? 'max-width:860px' : ''}">
      <div class="modal-head"><h3>${title}</h3><button class="btn btn-ghost btn-icon" data-close aria-label="Fechar">${icon('x')}</button></div>
      <div class="modal-body">${body}</div>${foot ? `<div class="modal-foot">${foot}</div>` : ''}</div>`;
    const close = () => { bd.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    bd.addEventListener('click', (e) => { if (e.target === bd || e.target.closest('[data-close]')) close(); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(bd);
    if (onOpen) onOpen(bd.querySelector('.modal'), close);
    return { el: bd.querySelector('.modal'), close };
  };
  const copy = async (text, msg = 'Copiado!') => {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    toast(msg);
  };

  /* ---------- Imagem de produto (com fallback ilustrado) ---------- */
  const productImg = (p, cls = '') => p.img
    ? `<img class="${cls}" src="${p.img}" alt="${esc(p.nome)}" loading="lazy">`
    : `<div class="ph-img ${cls}" aria-label="${esc(p.nome)}"><img src="${ROOT}assets/logo-mark-white.png" alt=""><span>${esc(p.tipo)}</span></div>`;

  /* ---------- Tier da demonstração ---------- */
  const getTier = () => { try { return localStorage.getItem('hoc_tier') || '2'; } catch (e) { return '2'; } };
  const setTier = (t) => { try { localStorage.setItem('hoc_tier', t); } catch (e) {} document.body.dataset.tier = t;
    document.querySelectorAll('.tier-switch button').forEach((b) => b.classList.toggle('active', b.dataset.t === t));
    document.dispatchEvent(new CustomEvent('tierchange', { detail: t })); };
  const tierSwitch = () => `<div class="tier-switch" title="Simular o que cada plano inclui">${['1', '2', '3'].map((t) => `<button data-t="${t}">Tier ${t}</button>`).join('')}</div>`;
  document.addEventListener('click', (e) => { const b = e.target.closest('.tier-switch button'); if (b) { setTier(b.dataset.t); toast(`Mostrando o que o Tier ${b.dataset.t} inclui`); } });

  /* ---------- Ícones (traço) ---------- */
  const P = {
    home: 'M3 11l9-8 9 8M5 10v10h14V10',
    box: 'M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8',
    cart: 'M3 4h2l2.4 11.2a1 1 0 001 .8h9.7a1 1 0 001-.8L21 8H6M9 20a1 1 0 100-2 1 1 0 000 2zM18 20a1 1 0 100-2 1 1 0 000 2z',
    users: 'M16 20v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 10a4 4 0 100-8 4 4 0 000 8zM22 20v-2a4 4 0 00-3-3.9M16 2.1a4 4 0 010 7.8',
    clock: 'M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2',
    image: 'M4 4h16v16H4zM4 16l5-5 4 4 3-3 4 4M15 9a1 1 0 100-2 1 1 0 000 2z',
    msg: 'M21 12a8 8 0 01-11.6 7.1L3 21l1.9-6.4A8 8 0 1121 12z',
    bag: 'M6 7h12l1 14H5L6 7zM9 7a3 3 0 016 0',
    upload: 'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4',
    plus: 'M12 5v14M5 12h14',
    x: 'M6 6l12 12M18 6L6 18',
    search: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3',
    edit: 'M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4',
    trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
    truck: 'M3 6h11v10H3zM14 9h4l3 3v4h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z',
    check: 'M5 12l5 5L20 7',
    copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
    download: 'M12 4v12M7 11l5 5 5-5M4 20h16',
    pix: 'M12 2l4 4-4 4-4-4 4-4zM12 14l4 4-4 4-4-4 4-4zM2 12l4-4 4 4-4 4-4-4zM14 12l4-4 4 4-4 4-4-4z',
    wa: 'M3 21l1.7-5A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1L3 21zM9 8.5c0 3 2.5 6.5 6.5 6.5l1-1.5-2-1-1 1c-1-.4-2.6-2-3-3l1-1-1-2L9 8.5z',
    chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    alert: 'M12 9v4M12 17h.01M10.3 3.9L2 18a2 2 0 001.7 3h16.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
    heart: 'M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l8.8 8.8 8.8-8.8a5.5 5.5 0 000-7.8z',
    user: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z',
    bell: 'M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0',
    menu: 'M3 6h18M3 12h18M3 18h18',
    file: 'M14 3H6v18h12V7l-4-4zM14 3v4h4M9 13h6M9 17h6',
    tag: 'M20 12l-8 8-9-9V3h8l9 9zM7.5 7.5h.01',
    store: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    card: 'M2 6h20v12H2zM2 10h20',
    settings: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z'
  };
  function icon(n, cls = 'ico') { return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n] || ''}"/></svg>`; }

  window.HOC = {
    get state() { return state; }, save, reset: () => { state = seed(); save(); location.reload(); },
    ROOT, TIPOS, COLECOES, money, date, dateLong, phone, esc, initials,
    produto, cliente, totalItens, statusPg, pix, wa, toast, modal, copy, icon, productImg,
    getTier, setTier, tierSwitch
  };
  document.addEventListener('DOMContentLoaded', () => setTier(getTier()));
})();
