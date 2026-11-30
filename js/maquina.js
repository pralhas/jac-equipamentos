/* Página da máquina: galeria, preço, simulador de aluguer (calendário + estimativa) e formulário pré-preenchido. */
(() => {
  "use strict";
  const { eur, hrs, byId, rentalCost, badges } = window.JAC;
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const m = byId(params.get("id") || "");
  let mode = m && m.aluguer ? "aluguer" : "venda";

  /* ------------------------------------------------ pedido geral (sem máquina) */
  if (!m) {
    document.title = "Pedido de proposta · JAC Equipamentos";
    ["product", "simulador"].forEach((id) => ($(id).hidden = true));
    document.querySelector(".p-sections").hidden = true;
    $("crumb-cat").textContent = "";
    $("f-title").textContent = "Diga-nos que máquina procura.";
    $("f-summary").hidden = true; $("f-maq-row").hidden = false;
    setupForm(null);
    return;
  }

  /* ------------------------------------------------ cabeçalho e preço */
  document.title = `${m.nome} · ${m.venda && m.aluguer ? "Venda e aluguer" : m.venda ? "Venda" : "Aluguer"} · JAC Equipamentos`;
  $("crumb-cat").textContent = " / " + m.categoria;
  $("p-badges").innerHTML = badges(m);
  $("p-cat").textContent = m.categoria;
  $("p-nome").textContent = m.nome;
  $("p-resumo").textContent = m.resumo;
  $("p-meta").innerHTML = `<span>Ano <b>${m.ano}</b></span><span><b>${hrs(m.horas)}</b></span><span>${m.estado}</span><span>Parque de Sandiães</span>`;
  let pb = "";
  if (m.venda) pb += `<div class="price-row"><small>Venda</small><b>${eur(m.venda)} <em>sem IVA</em></b></div>`;
  if (m.aluguer) pb += `<div class="price-row"><small>Aluguer</small><div class="rates">
      <span><b>${eur(m.aluguer.dia)}</b> /dia</span><span>· <b>${eur(m.aluguer.semana)}</b> /semana</span><span>· <b>${eur(m.aluguer.mes)}</b> /mês</span></div></div>`;
  pb += `<div class="price-actions">${m.aluguer ? '<a class="btn btn-red" href="#simulador">Simular aluguer</a>' : ""}
    ${m.venda ? `<a class="btn ${m.aluguer ? "btn-ghost" : "btn-red"}" href="#pedido" data-mode="venda">Pedir proposta de compra</a>` : ""}</div>
    <p class="vat">Preços sem IVA (23 %). Transporte e operador não incluídos.</p>`;
  $("price-box").innerHTML = pb;
  $("p-desc").innerHTML = "<h2>Descrição</h2>" + m.descricao.map((p) => `<p>${p}</p>`).join("");
  $("p-specs").innerHTML = m.specs.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("") +
    `<dt>Ano</dt><dd>${m.ano}</dd>`;

  /* ------------------------------------------------ galeria + lightbox */
  let gi = 0;
  const thumbs = $("thumbs");
  m.fotos.forEach((src, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-label", `Fotografia ${i + 1}`);
    b.innerHTML = `<img src="${src}" alt="" loading="lazy">`;
    b.addEventListener("click", () => go(i));
    thumbs.appendChild(b);
  });
  function go(i) {
    gi = (i + m.fotos.length) % m.fotos.length;
    $("g-img").src = m.fotos[gi]; $("g-img").alt = `${m.nome}, fotografia ${gi + 1} de ${m.fotos.length}`;
    $("lb-img").src = m.fotos[gi]; $("lb-img").alt = $("g-img").alt;
    $("g-count").textContent = `${gi + 1} / ${m.fotos.length}`;
    [...thumbs.children].forEach((b, k) => b.setAttribute("aria-current", k === gi ? "true" : "false"));
  }
  const single = m.fotos.length < 2;
  ["g-prev", "g-next", "lb-prev", "lb-next"].forEach((id) => ($(id).hidden = single));
  $("g-prev").onclick = $("lb-prev").onclick = () => go(gi - 1);
  $("g-next").onclick = $("lb-next").onclick = () => go(gi + 1);
  const lb = $("lightbox");
  $("g-img").addEventListener("click", () => { lb.classList.add("is-open"); $("lb-close").focus(); });
  $("lb-close").onclick = () => lb.classList.remove("is-open");
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("is-open"); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") lb.classList.remove("is-open");
    if (e.key === "ArrowLeft") go(gi - 1);
    if (e.key === "ArrowRight") go(gi + 1);
  });
  // deslizar com o dedo na foto principal
  let tx = null;
  $("g-img").addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  $("g-img").addEventListener("touchend", (e) => {
    if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 40) go(gi + (dx < 0 ? 1 : -1));
  });
  go(0);

  /* ------------------------------------------------ simulador de aluguer */
  const sel = { start: null, end: null };
  if (!m.aluguer) {
    $("simulador").hidden = true;
  } else {
    const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const parse = (s) => { const [y, mo, d] = s.split("-").map(Number); return new Date(y, mo - 1, d); };
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const busy = new Set();
    m.ocupado.forEach(([a, b]) => { for (let d = parse(a); d <= parse(b); d.setDate(d.getDate() + 1)) busy.add(iso(d)); });
    const fmt = (d) => d.toLocaleDateString("pt-PT", { day: "numeric", month: "short", year: "numeric" });
    const days = () => Math.round((sel.end - sel.start) / 864e5) + 1;
    let view = new Date(today.getFullYear(), today.getMonth(), 1);
    const maxView = new Date(today.getFullYear() + 1, today.getMonth(), 1);

    ENTREGA.forEach((z) => $("e-entrega").add(new Option(z.nome + (z.preco === null ? " (sob orçamento)" : z.preco ? " (" + eur(z.preco) + ")" : ""), z.id)));

    function monthHTML(first) {
      const y = first.getFullYear(), mo = first.getMonth();
      const lead = (first.getDay() + 6) % 7;        // semana começa à segunda
      const n = new Date(y, mo + 1, 0).getDate();
      let h = `<div class="month"><h3>${MONTHS[mo]} ${y}</h3><div class="dow">${["seg", "ter", "qua", "qui", "sex", "sáb", "dom"].map((d) => `<span>${d}</span>`).join("")}</div><div class="days">`;
      for (let i = 0; i < lead; i++) h += "<span></span>";
      for (let d = 1; d <= n; d++) {
        const dt = new Date(y, mo, d), k = iso(dt);
        const past = dt < today, isBusy = busy.has(k);
        const cls = ["day"];
        if (isBusy) cls.push("busy");
        if (+dt === +today) cls.push("today");
        if (sel.start && +dt === +sel.start) cls.push("start");
        if (sel.end && +dt === +sel.end) cls.push("end");
        if (sel.start && sel.end && dt > sel.start && dt < sel.end) cls.push("in-range");
        h += `<button type="button" class="${cls.join(" ")}" data-d="${k}" ${past || isBusy ? "disabled" : ""}
          aria-label="${d} de ${MONTHS[mo]}${isBusy ? ", já reservado" : ""}" aria-pressed="${cls.includes("start") || cls.includes("end") ? "true" : "false"}">${d}</button>`;
      }
      return h + "</div></div>";
    }
    function drawCal() {
      const second = new Date(view.getFullYear(), view.getMonth() + 1, 1);
      $("cal-months").innerHTML = monthHTML(view) + monthHTML(second);
      $("cal-prev").disabled = view <= new Date(today.getFullYear(), today.getMonth(), 1);
      $("cal-next").disabled = second >= maxView;
    }
    $("cal-prev").onclick = () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); drawCal(); };
    $("cal-next").onclick = () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); drawCal(); };
    $("cal-months").addEventListener("click", (e) => {
      const b = e.target.closest(".day"); if (!b || b.disabled) return;
      const d = parse(b.dataset.d);
      $("cal-msg").textContent = "";
      if (!sel.start || sel.end || d < sel.start) { sel.start = d; sel.end = null; }
      else {
        // o período não pode atravessar dias já reservados
        for (let x = new Date(sel.start); x <= d; x.setDate(x.getDate() + 1)) {
          if (busy.has(iso(x))) { $("cal-msg").textContent = "Esse período inclui dias já reservados. Escolha outras datas."; sel.end = null; drawCal(); update(); return; }
        }
        sel.end = d;
      }
      drawCal(); update();
    });
    $("e-entrega").addEventListener("change", update);

    function update() {
      $("e-ini").textContent = sel.start ? fmt(sel.start) : "—";
      $("e-fim").textContent = sel.end ? fmt(sel.end) : sel.start ? "escolha o fim" : "—";
      const lines = [];
      let total = null;
      if (sel.start && sel.end) {
        const n = days(), c = rentalCost(m.aluguer, n);
        const parts = [];
        if (c.m) parts.push(`${c.m} × mês (${eur(m.aluguer.mes)})`);
        if (c.w) parts.push(`${c.w} × semana (${eur(m.aluguer.semana)})`);
        if (c.d) parts.push(`${c.d} × dia (${eur(m.aluguer.dia)})`);
        lines.push([`Aluguer · ${n} ${n === 1 ? "dia" : "dias"}`, eur(c.cost)]);
        lines.push([`<small style="color:var(--muted)">${parts.join(" + ")}</small>`, ""]);
        const z = ENTREGA.find((z) => z.id === $("e-entrega").value);
        lines.push([z.nome, z.preco === null ? "a orçamentar" : z.preco ? eur(z.preco) : "grátis"]);
        total = c.cost + (z.preco || 0);
        sel.summary = `Aluguer de ${fmt(sel.start)} a ${fmt(sel.end)} (${n} ${n === 1 ? "dia" : "dias"}) · ${z.nome} · estimativa ${eur(total)} sem IVA${z.preco === null ? " + transporte a orçamentar" : ""}`;
      } else {
        lines.push(["Escolha as datas no calendário", ""]);
        sel.summary = null;
      }
      $("e-lines").innerHTML = lines.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join("");
      $("e-total").textContent = total === null ? "—" : eur(total);
      renderSummary();
    }
    drawCal(); update();
  }

  /* ------------------------------------------------ formulário */
  function renderSummary() {
    if (!m) return;
    let s;
    if (mode === "venda") s = `<small>Pedido</small><span><b>Compra</b> · ${m.nome} (${m.ano}, ${hrs(m.horas)}) · ${eur(m.venda)} sem IVA</span>`;
    else if (sel.summary) s = `<small>Pedido</small><span><b>${m.nome}</b> · ${sel.summary}</span><a href="#simulador">Alterar datas</a>`;
    else s = `<small>Pedido</small><span><b>Aluguer</b> · ${m.nome} · datas por definir</span><a href="#simulador">Escolher datas no calendário</a>`;
    $("f-summary").innerHTML = s;
    $("f-resumo").value = $("f-summary").innerText.replace(/\s+/g, " ").trim();
    $("f-obra-row").hidden = mode === "venda";
  }
  function setMode(x) {
    mode = x;
    document.querySelectorAll(".form-seg button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === mode ? "true" : "false"));
    renderSummary();
  }
  function setupForm(mm) {
    if (mm) {
      $("f-title").textContent = mm.venda && mm.aluguer ? `Quer comprar ou alugar a ${mm.nome}?` : mm.venda ? `Quer comprar a ${mm.nome}?` : `Quer alugar a ${mm.nome}?`;
      if (!(mm.venda && mm.aluguer)) $("f-mode-row").hidden = true;
      document.querySelectorAll(".form-seg button").forEach((b) => b.addEventListener("click", () => setMode(b.dataset.mode)));
      document.querySelectorAll('a[data-mode]').forEach((a) => a.addEventListener("click", () => setMode(a.dataset.mode)));
      setMode(mode);
    } else {
      $("f-mode-row").hidden = true;
    }
    const form = $("form"), status = $("form-status");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { status.style.color = "#ff8a8a"; status.textContent = "Preencha o nome e um email válido."; return; }
      status.style.color = "";
      status.textContent = "Pedido enviado (demo). Vamos responder no próprio dia útil.";
      form.querySelectorAll("input:not([type=hidden]),textarea").forEach((el) => (el.value = ""));
    });
  }
  setupForm(m);
})();
