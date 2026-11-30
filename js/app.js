/* Funções partilhadas entre o catálogo e a página da máquina. */
window.JAC = (() => {
  "use strict";
  const eur = (v) => v.toLocaleString("pt-PT", { maximumFractionDigits: 0 }) + " €";
  const hrs = (v) => v.toLocaleString("pt-PT") + " h";
  const byId = (id) => window.MAQUINAS.find((m) => m.id === id);

  // Estimativa de aluguer: combina mês (30 dias), semana (7 dias) e dias soltos, escolhendo sempre o mais barato.
  function rentalCost(rate, days) {
    if (!rate || days < 1) return null;
    let best = null;
    const maxM = Math.ceil(days / 30);
    for (let m = 0; m <= maxM; m++) {
      const restM = Math.max(days - m * 30, 0);
      const maxW = Math.ceil(restM / 7);
      for (let w = 0; w <= maxW; w++) {
        const d = Math.max(restM - w * 7, 0);
        const cost = m * rate.mes + w * rate.semana + d * rate.dia;
        if (!best || cost < best.cost) best = { cost, m, w, d };
      }
    }
    return best;
  }

  const badges = (m) =>
    (m.novidade ? '<span class="badge badge-yellow">Novidade</span>' : "") +
    (m.venda ? '<span class="badge">Venda</span>' : "") +
    (m.aluguer ? '<span class="badge badge-dark">Aluguer</span>' : "");

  return { eur, hrs, byId, rentalCost, badges };
})();
