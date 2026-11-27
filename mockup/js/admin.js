/* Estrutura do painel (menu lateral, topo, navegação mobile) */
(function () {
  const { icon, ROOT, state } = HOC;
  const page = document.body.dataset.page;
  const pvAbertas = state.prevendas.filter((p) => p.status !== 'encerrada').length;
  const pedNovos = state.pedidos.filter((p) => p.status === 'comprovante' || p.status === 'aguardando').length;

  const items = [
    { sep: 'Loja' },
    { id: 'dashboard', href: 'dashboard.html', ic: 'home', t: 'Início' },
    { id: 'produtos', href: 'produtos.html', ic: 'box', t: 'Produtos e estoque' },
    { id: 'prevendas', href: 'prevendas.html', ic: 'clock', t: 'Pré-vendas', count: pvAbertas },
    { id: 'vendas', href: 'vendas.html', ic: 'cart', t: 'Vendas' },
    { id: 'clientes', href: 'clientes.html', ic: 'users', t: 'Clientes' },
    { id: 'pedidos', href: 'pedidos.html', ic: 'bag', t: 'Pedidos do site', count: pedNovos, tier: 2 },
    { sep: 'Divulgação' },
    { id: 'divulgacao', href: 'divulgacao.html', ic: 'image', t: 'Arte e mensagem' },
    { sep: 'Ferramentas' },
    { id: 'importar', href: 'importar.html', ic: 'upload', t: 'Importar planilha' },
    { id: 'loja', href: '../loja/index.html', ic: 'store', t: 'Ver loja online', tier: 2 },
    { id: 'proposta', href: '../index.html', ic: 'arrow', t: 'Voltar à proposta' }
  ];
  const link = (i) => i.sep ? `<div class="sep">${i.sep}</div>` :
    `<a href="${i.href}" class="${i.id === page ? 'active' : ''}" ${i.tier ? `data-min-tier="${i.tier}"` : ''}>${icon(i.ic)}<span>${i.t}</span>${i.tier ? `<span class="tier-tag" style="margin-left:${i.count ? '0' : 'auto'}">T${i.tier}</span>` : ''}${i.count ? `<span class="count">${i.count}</span>` : ''}</a>`;
  const nav = `<nav class="a-nav">${items.map(link).join('')}</nav>`;

  const side = `<aside class="a-side"><a class="brand" href="dashboard.html"><img src="${ROOT}assets/logo-mark.png" alt="House of Cards">Painel HOC</a>${nav}
    <div style="margin-top:auto;padding:14px 8px 4px">
      <div class="small muted bold" style="margin-bottom:6px">Simular plano</div>${HOC.tierSwitch()}
      <button class="btn btn-ghost btn-sm" style="margin-top:10px" id="resetDemo">Restaurar dados de exemplo</button>
    </div></aside>`;

  const top = `<header class="a-top"><a class="brand" href="dashboard.html"><img src="${ROOT}assets/logo-mark.png" alt=""><span>House of Cards<small>Painel</small></span></a>
    <div class="spacer"></div>${HOC.tierSwitch()}<div class="avatar" title="Dono da loja">HC</div></header>`;

  const bottom = `<nav class="a-bottom">
    ${[['dashboard', 'dashboard.html', 'home', 'Início'], ['produtos', 'produtos.html', 'box', 'Estoque'], ['prevendas', 'prevendas.html', 'clock', 'Pré-venda'], ['vendas', 'vendas.html', 'cart', 'Vendas']]
      .map(([id, h, ic, t]) => `<a href="${h}" class="${id === page ? 'active' : ''}">${icon(ic)}${t}</a>`).join('')}
    <button id="moreBtn">${icon('menu')}Mais</button></nav>
    <div class="a-drawer" id="drawer"><div class="bg"></div><div class="panel">
      <div class="flex between" style="padding:0 8px 10px"><strong style="font-family:var(--font-head);font-size:20px">Menu</strong>${HOC.tierSwitch()}</div>${nav}
      <button class="btn btn-ghost btn-sm" id="resetDemo2" style="margin:10px 8px 0">Restaurar dados de exemplo</button></div></div>`;

  document.body.classList.add('admin');
  document.body.insertAdjacentHTML('afterbegin', side + top);
  document.body.insertAdjacentHTML('beforeend', bottom);

  const dr = document.getElementById('drawer');
  document.getElementById('moreBtn').onclick = () => dr.classList.add('open');
  dr.querySelector('.bg').onclick = () => dr.classList.remove('open');
  const reset = () => { if (confirm('Restaurar os dados de exemplo? As alterações feitas na demo serão perdidas.')) HOC.reset(); };
  document.getElementById('resetDemo').onclick = reset;
  document.getElementById('resetDemo2').onclick = reset;
})();
