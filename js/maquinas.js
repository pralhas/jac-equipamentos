/* JAC Equipamentos — catálogo de máquinas (DEMO: modelos, anos, horas e preços são valores de exemplo).
   Para acrescentar uma máquina: copie um bloco { ... }, mude o id e ponha as fotos em img/maquinas/<id>/.
   - fotos: quantas quiser, a primeira é a de capa
   - venda: preço em euros sem IVA, ou null se não está à venda
   - aluguer: { dia, semana, mes } em euros sem IVA, ou null se não está para alugar
   - ocupado: períodos já reservados ["AAAA-MM-DD", "AAAA-MM-DD"] (ficam bloqueados no calendário)
   - novidade: true mostra a máquina no banner do topo                                                  */
window.MAQUINAS = [
  {
    id: "cat-d6n", nome: "Caterpillar D6N", categoria: "Bulldozers", ano: 2012, horas: 11400,
    novidade: true, estado: "Revisto na oficina JAC",
    venda: 72000, aluguer: { dia: 420, semana: 2100, mes: 6900 },
    resumo: "Bulldozer de rastos com lâmina VPAT e ripper traseiro.",
    descricao: [
      "Bulldozer de 16 t, ideal para terraplanagens, abertura de caminhos e regularização de plataformas.",
      "Rastos com 60 % de vida útil. Lâmina VPAT de seis vias e ripper de três dentes. Cabine fechada com ar condicionado.",
      "Revisão completa em novembro de 2026: filtros, óleos, inspeção ao trem de rolamento e circuito hidráulico."
    ],
    specs: [["Peso operacional", "16 200 kg"], ["Potência", "112 kW (150 cv)"], ["Lâmina", "VPAT, 3,3 m"], ["Ripper", "3 dentes"], ["Sapatas", "560 mm"], ["Horas", "11 400 h"]],
    fotos: ["img/maquinas/cat-d6n/1.jpg", "img/maquinas/cat-d6n/2.jpg", "img/maquinas/cat-d6n/3.jpg"],
    ocupado: [["2026-12-14", "2026-12-23"]]
  },
  {
    id: "bomag-bw120", nome: "Bomag BW 120 AD-5", categoria: "Compactação", ano: 2014, horas: 2900,
    novidade: true, estado: "Revisto na oficina JAC",
    venda: 17900, aluguer: { dia: 85, semana: 420, mes: 1350 },
    resumo: "Cilindro tandem vibratório de 2,7 t para asfalto e tout-venant.",
    descricao: [
      "Cilindro tandem articulado com dois rolos vibratórios, para asfalto, valas e pequenas plataformas.",
      "Sistema de rega por pressão, arco de segurança rebatível e luzes de trabalho."
    ],
    specs: [["Peso operacional", "2 700 kg"], ["Largura de rolo", "1 200 mm"], ["Motor", "Kubota, 24,6 kW"], ["Frequência", "55 / 70 Hz"], ["Horas", "2 900 h"]],
    fotos: ["img/maquinas/bomag-bw120/1.jpg", "img/maquinas/bomag-bw120/2.jpg", "img/maquinas/bomag-bw120/3.jpg"],
    ocupado: [["2026-12-03", "2026-12-06"]]
  },
  {
    id: "kubota-kx057", nome: "Kubota KX057-4", categoria: "Escavadoras", ano: 2019, horas: 3850,
    novidade: false, estado: "Pronta a trabalhar",
    venda: 38900, aluguer: { dia: 95, semana: 480, mes: 1550 },
    resumo: "Miniescavadora de 5,5 t com engate rápido e três baldes.",
    descricao: [
      "Miniescavadora de 5,5 t, para valas, fundações e trabalhos em espaços urbanos.",
      "Inclui engate rápido hidráulico e baldes de 300, 600 e 1200 mm (limpeza). Rastos de borracha novos em 2026."
    ],
    specs: [["Peso operacional", "5 500 kg"], ["Profundidade de escavação", "3,8 m"], ["Motor", "Kubota V2607, 34,6 kW"], ["Baldes incluídos", "300 / 600 / 1200 mm"], ["Horas", "3 850 h"]],
    fotos: ["img/maquinas/kubota-kx057/1.jpg", "img/maquinas/kubota-kx057/2.jpg", "img/maquinas/kubota-kx057/3.jpg"],
    ocupado: [["2026-12-01", "2026-12-04"], ["2026-12-28", "2027-01-08"]]
  },
  {
    id: "jcb-3cx", nome: "JCB 3CX Sitemaster", categoria: "Retroescavadoras", ano: 2016, horas: 6200,
    novidade: false, estado: "Pronta a trabalhar",
    venda: 46500, aluguer: { dia: 150, semana: 750, mes: 2400 },
    resumo: "Retroescavadora com pá 6x1 e martelo hidráulico opcional.",
    descricao: [
      "Retroescavadora de 8 t com pá carregadora 6x1 e braço extensível.",
      "Circuito para martelo hidráulico. Pneus com 70 % de desgaste. Livro de revisões completo."
    ],
    specs: [["Peso operacional", "8 070 kg"], ["Potência", "68 kW (92 cv)"], ["Pá frontal", "6x1, 1,1 m³"], ["Profundidade de escavação", "5,9 m"], ["Horas", "6 200 h"]],
    fotos: ["img/maquinas/jcb-3cx/1.jpg", "img/maquinas/jcb-3cx/2.jpg", "img/maquinas/jcb-3cx/3.jpg"],
    ocupado: []
  },
  {
    id: "volvo-ec220e", nome: "Volvo EC220E", categoria: "Escavadoras", ano: 2018, horas: 7900,
    novidade: false, estado: "Pronta a trabalhar",
    venda: 96000, aluguer: { dia: 340, semana: 1700, mes: 5600 },
    resumo: "Escavadora de rastos de 22 t com balde de 1,2 m³.",
    descricao: [
      "Escavadora de rastos de 22 t, para escavação em massa, carregamento e demolição ligeira.",
      "Engate rápido, linha de martelo e câmara traseira. Manutenção feita em concessionário Volvo."
    ],
    specs: [["Peso operacional", "22 500 kg"], ["Potência", "128 kW"], ["Balde", "1,2 m³"], ["Alcance máximo", "9,9 m"], ["Horas", "7 900 h"]],
    fotos: ["img/maquinas/volvo-ec220e/1.jpg", "img/maquinas/volvo-ec220e/2.jpg", "img/maquinas/volvo-ec220e/3.jpg"],
    ocupado: [["2026-12-07", "2026-12-18"]]
  },
  {
    id: "manitou-mt1440", nome: "Manitou MT 1440", categoria: "Movimentação de cargas", ano: 2017, horas: 5100,
    novidade: false, estado: "Pronto a trabalhar",
    venda: null, aluguer: { dia: 135, semana: 680, mes: 2200 },
    resumo: "Empilhador telescópico de 4 t e 14 m de elevação.",
    descricao: [
      "Telescópico 4x4 para obra e agricultura: elevação até 13,7 m e carga máxima de 4 t.",
      "Entregue com garfos de paletes. Balde e plataforma disponíveis sob pedido."
    ],
    specs: [["Capacidade", "4 000 kg"], ["Altura de elevação", "13,7 m"], ["Alcance frontal", "9,6 m"], ["Tração", "4x4, 4 rodas diretrizes"], ["Horas", "5 100 h"]],
    fotos: ["img/maquinas/manitou-mt1440/1.jpg", "img/maquinas/manitou-mt1440/2.jpg", "img/maquinas/manitou-mt1440/3.jpg"],
    ocupado: [["2026-12-02", "2026-12-11"]]
  },
  {
    id: "jlg-450aj", nome: "JLG 450AJ", categoria: "Elevação", ano: 2015, horas: 3300,
    novidade: false, estado: "Inspeção anual em dia",
    venda: null, aluguer: { dia: 120, semana: 600, mes: 1900 },
    resumo: "Plataforma articulada diesel 4x4 com 15,7 m de altura de trabalho.",
    descricao: [
      "Plataforma elevatória articulada, diesel e 4x4, para fachadas, coberturas e montagens industriais.",
      "Cesto de 230 kg com rotação de 180°. Inspeção periódica válida até setembro de 2027."
    ],
    specs: [["Altura de trabalho", "15,7 m"], ["Alcance horizontal", "7,5 m"], ["Carga no cesto", "230 kg"], ["Tração", "Diesel 4x4"], ["Horas", "3 300 h"]],
    fotos: ["img/maquinas/jlg-450aj/1.jpg", "img/maquinas/jlg-450aj/2.jpg", "img/maquinas/jlg-450aj/3.jpg"],
    ocupado: []
  },
  {
    id: "atlas-qas60", nome: "Atlas Copco QAS 60", categoria: "Energia", ano: 2020, horas: 4100,
    novidade: false, estado: "Pronto a trabalhar",
    venda: null, aluguer: { dia: 55, semana: 270, mes: 850 },
    resumo: "Gerador insonorizado de 60 kVA em reboque homologado.",
    descricao: [
      "Gerador diesel de 60 kVA para estaleiros, eventos e emergências, montado em reboque de estrada.",
      "Depósito para 24 h de autonomia a 75 % de carga. Quadro com tomadas 400/230 V."
    ],
    specs: [["Potência", "60 kVA (48 kW)"], ["Tensão", "400 / 230 V"], ["Autonomia", "24 h a 75 %"], ["Nível sonoro", "65 dB(A) a 7 m"], ["Horas", "4 100 h"]],
    fotos: ["img/maquinas/atlas-qas60/1.jpg", "img/maquinas/atlas-qas60/2.jpg", "img/maquinas/atlas-qas60/3.jpg"],
    ocupado: [["2026-12-19", "2026-12-27"]]
  }
];

/* Entrega e recolha em obra com porta-máquinas JAC (DEMO: valores de exemplo, ida e volta, sem IVA). */
window.ENTREGA = [
  { id: "parque", nome: "Levantamento no parque de Sandiães", preco: 0 },
  { id: "z1", nome: "Entrega em obra até 25 km", preco: 120 },
  { id: "z2", nome: "Entrega em obra de 25 a 75 km", preco: 240 },
  { id: "z3", nome: "Entrega em obra a mais de 75 km", preco: null }   // null = sob orçamento
];
