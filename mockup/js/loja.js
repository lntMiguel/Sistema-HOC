/* Estrutura da loja (cabeçalho, rodapé, carrinho) */
(function () {
  const H = HOC, { icon, money, esc, ROOT } = H;
  const page = document.body.dataset.page;
  const CK = 'hoc_cart';

  /* ---------- carrinho ---------- */
  const cart = {
    get() { try { return JSON.parse(localStorage.getItem(CK)) || []; } catch (e) { return []; } },
    set(c) { try { localStorage.setItem(CK, JSON.stringify(c)); } catch (e) {} cart.badge(); },
    add(pid, qtd = 1) { const c = cart.get(); const it = c.find((i) => i.pid === +pid); const p = H.produto(pid);
      const atual = it ? it.qtd : 0; const q = Math.min(p.estoque, atual + qtd);
      if (q <= atual) { H.toast('Quantidade máxima em estoque'); return; }
      if (it) it.qtd = q; else c.push({ pid: +pid, qtd: q }); cart.set(c); H.toast('Adicionado ao carrinho 🛒'); },
    count() { return cart.get().reduce((t, i) => t + i.qtd, 0); },
    items() { return cart.get().map((i) => ({ ...i, p: H.produto(i.pid) })).filter((i) => i.p); },
    subtotal() { return cart.items().reduce((t, i) => t + i.p.preco * i.qtd, 0); },
    badge() { document.querySelectorAll('.cart-count').forEach((b) => b.textContent = cart.count() || ''); }
  };
  H.cart = cart;

  /* ---------- card de produto ---------- */
  H.pcard = (p) => {
    const out = p.estoque <= 0;
    return `<article class="pcard ${out ? 'out' : ''}">
      <a class="media" href="produto.html?id=${p.id}">${H.productImg(p)}
        <div class="tags">${out ? '<span class="badge badge-gray">Esgotado</span>' : p.estoque <= 3 ? '<span class="badge badge-amber">Últimas unidades</span>' : ''}${p.destaque && !out ? '<span class="badge badge-rose">Novidade</span>' : ''}</div></a>
      <button class="fav" aria-label="Favoritar" onclick="this.style.background='var(--rose-100)';HOC.toast('Salvo nos favoritos')">${icon('heart')}</button>
      <div class="body"><span class="type">${esc(p.tipo)}</span><h3><a href="produto.html?id=${p.id}">${esc(p.nome)}</a></h3>
        <div class="pr"><span class="price">${money(p.preco)}</span><span class="pix">no Pix</span></div>
        ${out ? `<button class="btn btn-outline btn-sm btn-block" data-avise="${p.id}">${icon('bell')}Avise-me</button>` : `<button class="btn btn-primary btn-sm btn-block" data-add="${p.id}">${icon('cart')}Adicionar</button>`}
      </div></article>`;
  };

  H.aviseMe = (p) => H.modal({
    title: 'Avise-me quando chegar',
    body: `<div class="flex mb">${H.productImg(p, 'thumb')}<strong>${esc(p.nome)}</strong></div><p class="small muted">Você recebe um e-mail assim que o produto voltar ao estoque ou abrir pré-venda.</p><div class="field"><label>Seu e-mail</label><input class="input" type="email" placeholder="voce@email.com"></div>`,
    foot: `<button class="btn btn-ghost" data-close>Cancelar</button><button class="btn btn-primary" data-close onclick="HOC.toast('Pronto! Avisaremos você 💗')">Quero ser avisado</button>`
  });

  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-add]'); if (a) cart.add(a.dataset.add);
    const v = e.target.closest('[data-avise]'); if (v) H.aviseMe(H.produto(v.dataset.avise));
  });

  /* ---------- cabeçalho ---------- */
  const nav = [['index', 'index.html', 'Início'], ['catalogo', 'catalogo.html', 'Produtos'], ['prevenda', 'catalogo.html?f=prevenda', 'Pré-vendas'], ['sobre', 'index.html#sobre', 'Sobre']];
  const head = `
    <div class="demo-bar"><div class="container"><span>🧪 Demo · <a href="../admin/dashboard.html">painel</a> · <a href="../index.html">proposta</a></span>${H.tierSwitch()}</div></div>
    <div class="tier-lock" data-only-tier="1">No Tier 1 não existe loja online, a venda continua pelo WhatsApp. Toque em "Tier 2" acima para ver a loja.</div>
    <div class="announce">✨ Produtos selados de TCG ✨</div>
    <header class="l-head"><div class="container">
      <button class="btn btn-ghost btn-icon" id="menuBtn" aria-label="Menu">${icon('menu')}</button>
      <a class="l-logo" href="index.html"><img src="${ROOT}assets/logo-mark.png" alt="House of Cards"></a>
      <nav class="l-nav">${nav.map(([id, h, t]) => `<a href="${h}" class="${id === page ? 'active' : ''}">${t}</a>`).join('')}</nav>
      <div class="l-icons">
        <a href="catalogo.html" aria-label="Buscar">${icon('search')}</a>
        <a href="conta.html" aria-label="Minha conta">${icon('user')}</a>
        <a href="carrinho.html" aria-label="Carrinho">${icon('bag')}<span class="cart-count"></span></a>
      </div></div></header>
    <nav class="m-nav" id="mnav">${nav.map(([, h, t]) => `<a href="${h}">${t}</a>`).join('')}<a href="conta.html">Minha conta</a></nav>`;

  const foot = `<footer class="l-foot"><div class="container">
    <div class="cols">
      <div><img src="${ROOT}assets/logo-mark-white.png" alt="House of Cards" style="height:80px;margin-bottom:12px"><p style="max-width:300px">Produtos selados de TCG.</p>
        <div class="flex"><a href="https://www.instagram.com/hoc.oficial" target="_blank" rel="noopener">Instagram @hoc.oficial</a></div></div>
      <div><h4>Loja</h4><a href="catalogo.html">Todos os produtos</a><a href="catalogo.html?f=prevenda">Pré-vendas</a><a href="catalogo.html?tipo=Booster%20Box">Booster Box</a><a href="catalogo.html?tipo=Elite%20Trainer%20Box">Elite Trainer Box</a></div>
      <div><h4>Ajuda</h4><a href="conta.html">Meus pedidos</a><a href="#">Envio e prazos</a><a href="#">Trocas e devoluções</a><a href="#">Termos e privacidade (LGPD)</a></div>
      <div><h4>Pagamento</h4><div class="pay-icons"><span>PIX</span><span data-min-tier="3">VISA</span><span data-min-tier="3">MASTER</span><span data-min-tier="3">ELO</span></div>
        <h4 style="margin-top:16px">Envio</h4><div class="pay-icons"><span>Correios</span><span data-min-tier="3">Jadlog</span><span>Retirada</span></div></div>
    </div>
    <div class="copy"><span>© ${new Date().getFullYear()} House of Cards · Mockup demonstrativo</span><span>Marcas e personagens pertencem aos seus respectivos donos.</span></div>
  </div></footer>`;

  document.body.classList.add('loja');
  document.body.insertAdjacentHTML('afterbegin', head);
  document.body.insertAdjacentHTML('beforeend', foot);
  document.getElementById('menuBtn').onclick = () => document.getElementById('mnav').classList.toggle('open');
  cart.badge();
})();
