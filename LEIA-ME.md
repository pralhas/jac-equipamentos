# JAC Equipamentos — site de venda e aluguer de máquinas usadas (demo)

Site estático, com o mesmo logo, cores e tipos de letra do site de transportes (`../site`).

| Ficheiro | O que é |
|---|---|
| `index.html` | Banner de novidades + catálogo com filtros (venda/aluguer, categoria, procura, ordenação) |
| `maquina.html?id=<id>` | Página de cada máquina: galeria, preço, especificações, simulador de aluguer e formulário |
| `maquina.html?pedido=geral` | Pedido de proposta sem máquina escolhida ("procuro uma máquina que não está na lista") |
| `js/maquinas.js` | **Os dados de todas as máquinas** — é o único ficheiro a editar para acrescentar/alterar máquinas |
| `img/maquinas/<id>/` | Fotografias de cada máquina (1.jpg é a capa) |

## Acrescentar uma máquina
1. Crie a pasta `img/maquinas/<id>/` e ponha as fotos (as que quiser: 1.jpg, 2.jpg, 3.jpg…). Formato 4:3, ~1200×900.
2. Em `js/maquinas.js`, copie um bloco `{ ... }`, mude o `id` e os textos, e liste as fotos em `fotos`.
3. Preços sem IVA: `venda: 38900` (ou `null` se não está à venda) e `aluguer: { dia, semana, mes }` (ou `null`).
4. `ocupado`: períodos já alugados, que ficam bloqueados no calendário.
5. `novidade: true` mostra a máquina no banner do topo.

## Simulador de aluguer
- O cliente marca o primeiro e o último dia; o preço usa a combinação mais barata de meses (30 dias), semanas (7) e dias.
- Zonas de entrega com porta-máquinas: lista `ENTREGA` no fim de `js/maquinas.js`.
- O resumo (máquina, datas, dias, entrega e estimativa) vai preenchido no formulário.

## A fazer antes de publicar
- Os formulários são demo (não enviam). Ligar a um serviço de email (ex.: Formspree, Netlify Forms) ou ao backend da empresa.
- Máquinas, horas, preços, email `equipamentos@jacunha.com` e horário são valores de exemplo.
- Fotos de exemplo geradas por IA (`_gerar/`): substituir pelas fotos reais das máquinas.
- Num alojamento real, trocar os links `../site/index.html` pelo domínio do site de transportes.

## Pré-visualizar
`python -m http.server 5174 --directory D:/Jacunha` e abrir http://localhost:5174/equipamentos/
