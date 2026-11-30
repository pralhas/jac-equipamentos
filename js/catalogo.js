/* Catálogo: banner de novidades + grelha com filtros (venda/aluguer, categoria, procura, ordenação). */
(() => {
  "use strict";
  const { eur, hrs, rentalCost, badges } = window.JAC;
  const ALL = window.MAQUINAS;

  /* ------------------------------------------------ banner */
  const slidesEl = document.getElementById("slides");
  const dotsEl = document.getElementById("dots");
  const slides = [
    ...ALL.filter((m) => m.novidade).map((m) => ({
      img: m.fotos[0], eyebrow: "Novidade · " + m.categoria, title: m.nome,
      text: m.resumo + " " + m.ano + ", " + hrs(m.horas) + ".",
      price: [m.venda ? "Venda " + eur(m.venda) : "", m.aluguer ? "Aluguer desde " + eur(m.aluguer.dia) + "/dia" : ""].filter(Boolean).join(" · "),
      href: "maquina.html?id=" + m.id, cta: "Ver máquina",
    })),
    {
      img: "img/banner-porta-maquinas.jpg", eyebrow: "Entrega em obra", title: "Levamos a máquina até à obra.",
      text: "Transporte com porta-máquinas rebaixado próprio, em todo o país. Escolha a zona de entrega ao simular o aluguer.",
      price: "", href: "#catalogo", cta: "Ver máquinas para aluguer", modo: "aluguer",
    },
  ];
  slides.forEach((s, i) => {
    const el = document.createElement("article");
    el.className = "slide" + (i === 0 ? " is-on" : "");
    el.setAttribute("aria-roledescription", "diapositivo");
    el.setAttribute("aria-label", `${i + 1} de ${slides.length}`);
    const H = i === 0 ? "h1" : "h2";
    el.innerHTML = `<img src="${s.img}" alt="" ${i ? 'loading="lazy"' : ""}>
      <div class="wrap slide-body">
        <p class="eyebrow"><span class="badge">${s.eyebrow.split(" · ")[0]}</span>${s.eyebrow.split(" · ")[1] || ""}</p>
        <${H}>${s.title}</${H}>
        <p>${s.text}</p>
        ${s.price ? `<p class="slide-price">${s.price} <small>sem IVA</small></p>` : ""}
        <div class="slide-cta"><a class="btn btn-red" href="${s.href}" ${s.modo ? `data-modo="${s.modo}"` : ""}>${s.cta} <span aria-hidden="true">→</span></a>
        <a class="btn btn-ghost" href="#catalogo">Todas as máquinas</a></div>
      </div>`;
    slidesEl.appendChild(el);
    const d = document.createElement("button");
    d.type = "button"; d.setAttribute("aria-label", "Novidade " + (i + 1));
    d.setAttribute("aria-current", i === 0 ? "true" : "false");
    d.addEventListener("click", () => { show(i); restart(); });
    dotsEl.appendChild(d);
  });
  let cur = 0, timer = null;
  function show(i) {
    cur = (i + slides.length) % slides.length;
    [...slidesEl.children].forEach((el, k) => el.classList.toggle("is-on", k === cur));
    [...dotsEl.children].forEach((el, k) => el.setAttribute("aria-current", k === cur ? "true" : "false"));
  }
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function restart() { clearInterval(timer); if (!reduce) timer = setInterval(() => show(cur + 1), 6500); }
  restart();
  document.getElementById("banner").addEventListener("mouseenter", () => clearInterval(timer));
  document.getElementById("banner").addEventListener("mouseleave", restart);

  /* ------------------------------------------------ filtros */
  const grid = document.getElementById("grid");
  const count = document.getElementById("count");
  const fCat = document.getElementById("f-cat");
  const fOrd = document.getElementById("f-ord");
  const fQ = document.getElementById("f-q");
  const segBtns = [...document.querySelectorAll(".seg button")];
  [...new Set(ALL.map((m) => m.categoria))].sort().forEach((c) => fCat.add(new Option(c, c)));

  const params = new URLSearchParams(location.search);
  let modo = ["venda", "aluguer"].includes(params.get("modo")) ? params.get("modo") : "todos";
  if (params.get("cat")) fCat.value = params.get("cat");

  const refPrice = (m) => (modo === "aluguer" || (!m.venda && m.aluguer) ? (m.aluguer ? m.aluguer.dia * 400 : 0) : m.venda || 0);

  function card(m) {
    const prices = [];
    if (m.venda && modo !== "aluguer") prices.push(`<div class="price"><small>Venda</small><b>${eur(m.venda)}</b></div>`);
    if (m.aluguer && modo !== "venda") prices.push(`<div class="price"><small>Aluguer desde</small><b>${eur(m.aluguer.dia)}<span style="font-weight:500;font-size:.8rem"> /dia</span></b></div>`);
    return `<a class="card" href="maquina.html?id=${m.id}">
      <div class="card-img"><img src="${m.fotos[0]}" alt="${m.nome}" loading="lazy">
        <div class="card-badges">${badges(m)}</div>
        <span class="card-photos">${m.fotos.length} fotos</span></div>
      <div class="card-body">
        <span class="card-cat">${m.categoria}</span>
        <h3>${m.nome}</h3>
        <span class="card-meta">${m.ano} · ${hrs(m.horas)} · ${m.estado}</span>
        <div class="card-prices">${prices.join("")}</div>
      </div></a>`;
  }

  function render() {
    const q = fQ.value.trim().toLowerCase();
    let list = ALL.filter((m) =>
      (modo === "todos" || (modo === "venda" ? m.venda : m.aluguer)) &&
      (!fCat.value || m.categoria === fCat.value) &&
      (!q || (m.nome + " " + m.categoria).toLowerCase().includes(q)));
    const o = fOrd.value;
    list = [...list].sort((a, b) =>
      o === "preco-asc" ? refPrice(a) - refPrice(b) :
      o === "preco-desc" ? refPrice(b) - refPrice(a) :
      o === "ano" ? b.ano - a.ano :
      (b.novidade - a.novidade) || b.ano - a.ano);
    grid.innerHTML = list.length ? list.map(card).join("") :
      '<p class="empty">Nenhuma máquina com estes filtros. <a href="#contactos">Peça-nos uma proposta</a> e procuramos por si.</p>';
    count.textContent = list.length === 1 ? "1 máquina" : list.length + " máquinas";
    segBtns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.modo === modo ? "true" : "false"));
    const p = new URLSearchParams();
    if (modo !== "todos") p.set("modo", modo);
    if (fCat.value) p.set("cat", fCat.value);
    history.replaceState(null, "", (p.toString() ? "?" + p : location.pathname) + location.hash);
  }
  segBtns.forEach((b) => b.addEventListener("click", () => { modo = b.dataset.modo; render(); }));
  [fCat, fOrd].forEach((el) => el.addEventListener("change", render));
  fQ.addEventListener("input", render);
  // links "Venda"/"Aluguer" no menu e no banner
  document.querySelectorAll("a[data-modo]").forEach((a) =>
    a.addEventListener("click", () => { modo = a.dataset.modo; render(); }));
  render();
})();
