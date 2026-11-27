/* Ações reutilizadas em várias telas do painel: nova venda, cobrança, aviso de envio */
(function () {
  const H = HOC;
  const { icon, money, esc } = H;

  const resumoItens = (itens) => itens.map((i) => `• ${i.qtd}x ${H.produto(i.pid)?.nome || 'Produto'} — ${money(i.preco * i.qtd)}`).join('\n');
  const primeiroNome = (n) => n.split(' ')[0];

  /* ---------- Cobrança via WhatsApp com Pix copia e cola ---------- */
  H.cobrar = (v) => {
    const c = H.cliente(v.clienteId);
    const total = H.totalItens(v.itens);
    const falta = +(total - v.pago).toFixed(2);
    const code = H.pix(falta, 'HOC' + v.id);
    const txt = `Oi, ${primeiroNome(c.nome)}! Tudo bem? 😊\nAqui é da *House of Cards* 🏠🃏\n\nSegue o resumo do seu pedido #${v.id}:\n${resumoItens(v.itens)}\n\nTotal: *${money(total)}*${v.pago > 0 ? `\nJá recebido: ${money(v.pago)}` : ''}\n*Valor a pagar: ${money(falta)}*\n\nPix copia e cola (valor já preenchido):\n${code}\n\nAssim que pagar, é só me mandar o comprovante por aqui. Obrigado! 💗`;
    H.modal({
      title: `Cobrar ${esc(primeiroNome(c.nome))}`,
      body: `<p class="small muted">Mensagem pronta com o <strong>Pix copia e cola já com o valor</strong>. Gerado no próprio sistema, sem API e sem taxa.</p>
        <div class="wa-preview" style="min-height:0"><div class="wa-bubble">${esc(txt)}<span class="t">agora ✓✓</span></div></div>
        <div class="field mt"><label>Pix copia e cola</label><div class="flex"><input class="input" readonly value="${code}" style="font-size:12px"><button class="btn btn-soft btn-sm" id="cpPix">${icon('copy')}Copiar</button></div></div>`,
      foot: `<button class="btn btn-ghost" id="cpMsg">${icon('copy')}Copiar texto</button><a class="btn btn-wa" target="_blank" rel="noopener" href="${H.wa(c.whats, txt)}">${icon('wa')}Abrir no WhatsApp</a>`,
      onOpen: (m) => { m.querySelector('#cpPix').onclick = () => H.copy(code, 'Pix copiado'); m.querySelector('#cpMsg').onclick = () => H.copy(txt, 'Mensagem copiada'); }
    });
  };

  /* ---------- Atualização de envio ---------- */
  H.avisarEnvio = (v, onSave) => {
    const c = H.cliente(v.clienteId);
    H.modal({
      title: `Envio do pedido #${v.id}`,
      body: `<div class="field"><label>Situação</label><select class="select" id="st">
          ${[['separar', 'Separando o pedido'], ['enviado', 'Enviado (Correios)'], ['retirada', 'Pronto para retirada'], ['entregue', 'Entregue']].map(([k, t]) => `<option value="${k}" ${v.envio === k ? 'selected' : ''}>${t}</option>`).join('')}
        </select></div>
        <div class="field" id="rtBox"><label>Código de rastreio</label><input class="input" id="rt" placeholder="Ex.: QB123456789BR" value="${esc(v.rastreio)}"></div>
        <div class="wa-preview" style="min-height:0"><div class="wa-bubble" id="prev"></div></div>`,
      foot: `<button class="btn btn-outline" id="only">${icon('check')}Só salvar</button><a class="btn btn-wa" id="go" target="_blank" rel="noopener">${icon('wa')}Salvar e avisar</a>`,
      onOpen: (m, close) => {
        const st = m.querySelector('#st'), rt = m.querySelector('#rt'), prev = m.querySelector('#prev'), go = m.querySelector('#go');
        const msg = () => {
          const n = primeiroNome(c.nome), s = st.value;
          if (s === 'enviado') return `Oi, ${n}! Seu pedido #${v.id} da House of Cards foi *enviado* 📦\n\nCódigo de rastreio: *${rt.value || '—'}*\nAcompanhe em: https://rastreamento.correios.com.br\n\nQualquer coisa é só chamar! 💗`;
          if (s === 'retirada') return `Oi, ${n}! Seu pedido #${v.id} já está *separado e pronto para retirada* 🏠\nÉ só me avisar o melhor dia e horário pra combinarmos!`;
          if (s === 'entregue') return `Oi, ${n}! Vi que seu pedido #${v.id} chegou 🎉 Aproveita os pulls e manda foto das cartas boas! ✨`;
          return `Oi, ${n}! Recebi seu pedido #${v.id} e já estou separando tudo com carinho 💗 Te aviso assim que sair!`;
        };
        const upd = () => { m.querySelector('#rtBox').style.display = st.value === 'enviado' ? '' : 'none'; const t = msg(); prev.textContent = t; go.href = H.wa(c.whats, t); };
        st.onchange = upd; rt.oninput = upd; upd();
        const salvar = (msgOk) => { v.envio = st.value; v.rastreio = rt.value; H.save(); close(); H.toast(msgOk); onSave && onSave(); };
        go.onclick = () => salvar('Situação atualizada');
        m.querySelector('#only').onclick = () => salvar('Situação salva, sem avisar o cliente');
      }
    });
  };

  /* ---------- Nova venda manual ---------- */
  H.novaVenda = (onSave, pre = {}) => {
    const st = H.state;
    const optsProd = st.produtos.map((p) => `<option value="${p.id}" ${p.estoque <= 0 ? 'disabled' : ''}>${esc(p.nome)} ${p.estoque <= 0 ? '(esgotado)' : `(${p.estoque} un.)`}</option>`).join('');
    const row = (pid = '', qtd = 1) => `<div class="si"><select class="select pid">${'<option value="">Escolha o produto…</option>' + optsProd}</select>
      <input class="input qtd" type="number" min="1" value="${qtd}"><input class="input pz" readonly tabindex="-1"><button class="btn btn-ghost btn-icon rm" aria-label="Remover">${icon('trash')}</button></div>`;
    H.modal({
      title: 'Nova venda',
      body: `<div class="field"><label>Cliente</label><div class="flex"><select class="select" id="cli"><option value="">Escolha o cliente…</option>${st.clientes.map((c) => `<option value="${c.id}">${esc(c.nome)} · ${H.phone(c.whats)}</option>`).join('')}</select>
          <button class="btn btn-soft btn-sm" id="newCli">${icon('plus')}Novo</button></div></div>
        <div id="cliNew" class="hidden card card-pad mb" style="box-shadow:none"><div class="row"><div class="field"><label>Nome</label><input class="input" id="ncNome"></div><div class="field"><label>WhatsApp</label><input class="input" id="ncWa" placeholder="(11) 99999-9999"></div></div></div>
        <label class="small bold muted">Itens</label><div class="sale-items mt" id="items">${row()}</div>
        <button class="btn btn-ghost btn-sm" id="addItem">${icon('plus')}Adicionar item</button>
        <hr class="divider">
        <div class="row"><div class="field"><label>Pagamento</label><select class="select" id="pg"><option value="0">Ainda não pagou</option><option value="parcial">Pagou uma parte</option><option value="total">Pagou tudo</option></select></div>
          <div class="field" id="parteBox" style="display:none"><label>Valor já pago</label><input class="input" id="parte" type="number" min="0" step="0.01" placeholder="0,00"></div></div>
        <div class="row"><div class="field"><label>Origem</label><select class="select" id="canal"><option value="whatsapp">Conversa no privado</option><option value="enquete">Enquete do grupo</option><option value="presencial">Presencial / evento</option></select></div>
          <div class="field"><label>Entrega</label><select class="select" id="ent"><option value="separar">Envio pelos Correios</option><option value="retirada">Retirada</option></select></div></div>
        <div class="total-box"><span>Total</span><span class="price" id="tot" style="font-size:22px">R$ 0,00</span></div>`,
      foot: `<button class="btn btn-ghost" data-close>Cancelar</button><button class="btn btn-primary" id="save">${icon('check')}Salvar venda</button>`,
      onOpen: (m, close) => {
        const items = m.querySelector('#items');
        const calc = () => {
          let t = 0;
          items.querySelectorAll('.si').forEach((r) => { const p = H.produto(r.querySelector('.pid').value); const q = +r.querySelector('.qtd').value || 0; r.querySelector('.pz').value = p ? money(p.preco * q) : ''; if (p) t += p.preco * q; });
          m.querySelector('#tot').textContent = money(t); return t;
        };
        items.addEventListener('input', calc); items.addEventListener('change', calc);
        items.addEventListener('click', (e) => { if (e.target.closest('.rm') && items.children.length > 1) { e.target.closest('.si').remove(); calc(); } });
        m.querySelector('#addItem').onclick = () => { items.insertAdjacentHTML('beforeend', row()); };
        m.querySelector('#newCli').onclick = () => m.querySelector('#cliNew').classList.toggle('hidden');
        m.querySelector('#pg').onchange = (e) => { m.querySelector('#parteBox').style.display = e.target.value === 'parcial' ? '' : 'none'; };
        if (pre.clienteId) m.querySelector('#cli').value = pre.clienteId;
        if (pre.pid) { items.querySelector('.pid').value = pre.pid; calc(); }
        m.querySelector('#save').onclick = () => {
          let cid = +m.querySelector('#cli').value;
          const nn = m.querySelector('#ncNome').value.trim();
          if (!cid && nn) { cid = st.seq.cliente++; st.clientes.push({ id: cid, nome: nn, whats: '55' + m.querySelector('#ncWa').value.replace(/\D/g, ''), cidade: '', obs: '' }); }
          const itens = [...items.querySelectorAll('.si')].map((r) => ({ pid: +r.querySelector('.pid').value, qtd: +r.querySelector('.qtd').value || 1 })).filter((i) => i.pid).map((i) => ({ ...i, preco: H.produto(i.pid).preco }));
          if (!cid) return H.toast('Escolha ou cadastre o cliente');
          if (!itens.length) return H.toast('Adicione pelo menos um produto');
          const total = calc(); const pg = m.querySelector('#pg').value;
          const venda = { id: st.seq.venda++, clienteId: cid, itens, data: new Date().toISOString(), pago: pg === 'total' ? total : pg === 'parcial' ? +m.querySelector('#parte').value || 0 : 0, envio: m.querySelector('#ent').value, rastreio: '', canal: m.querySelector('#canal').value };
          itens.forEach((i) => { const p = H.produto(i.pid); p.estoque = Math.max(0, p.estoque - i.qtd); });
          st.vendas.unshift(venda); H.save(); close(); H.toast(`Venda #${venda.id} salva e estoque atualizado`); onSave && onSave(venda);
        };
      }
    });
  };

  H.badgePg = (v) => { const s = H.statusPg(v); return s === 'pago' ? '<span class="badge badge-green">Pago</span>' : s === 'parcial' ? '<span class="badge badge-amber">Pago em parte</span>' : '<span class="badge badge-red">A receber</span>'; };
  H.badgeEnvio = (e) => ({ separar: '<span class="badge badge-amber">Separar</span>', enviado: '<span class="badge badge-blue">Enviado</span>', retirada: '<span class="badge badge-rose">Retirada</span>', entregue: '<span class="badge badge-green">Entregue</span>' }[e] || '');
})();
