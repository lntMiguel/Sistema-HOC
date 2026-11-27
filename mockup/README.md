# Mockup: House of Cards

Demonstração em HTML, CSS e JS puros, sem build. Os dados são de exemplo e ficam no `localStorage` do navegador.

## Como abrir
- Dê duplo clique em `index.html`. Funciona offline, exceto as fontes e o QR Code do checkout, que vêm de CDN.
- Ou use um servidor local (recomendado para o botão "Baixar imagem" funcionar em todos os navegadores):
  ```
  python -m http.server 5510 --directory mockup
  ```
  Depois abra http://localhost:5510

## Páginas
- `index.html`: proposta, com os 3 tiers, valores de desenvolvimento e o comparativo
- `admin/`: painel do dono (mobile-first): início, produtos, pré-vendas, vendas, clientes, divulgação (arte + mensagem), pedidos do site, importar planilha
- `loja/`: loja online: home, catálogo, produto, carrinho/checkout, minha conta

O seletor **Tier 1 / 2 / 3** no topo mostra o que cada plano inclui.
O botão "Restaurar dados de exemplo" (menu do painel) zera a demo.
