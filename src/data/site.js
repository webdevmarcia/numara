// ============================================================
//  CONFIGURAÇÃO DO SITE — edite aqui textos, preços e contactos
// ============================================================

export const info = {
  nome: "Alojamento Numara",
  slogan: "O seu refúgio no coração de Setúbal",
  morada: "Rua Formosa 19",
  codigoPostal: "2910-501",
  cidade: "Setúbal",
  pais: "Portugal",
  // TODO: substituir pelos contactos reais
  telefone: "+351 900 000 000",
  whatsapp: "351900000000", // só dígitos, com indicativo
  email: "reservas@alojamentonumara.pt",
  registoAL: "AL n.º 172558/AL", // número de registo de Alojamento Local
  checkIn: "14:00 – 20:00",
  checkOut: "08:00 – 12:00",
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
};

export const moradaCompleta = `${info.morada}, ${info.codigoPostal} ${info.cidade}, ${info.pais}`;

// Pagamentos
// - taxaTuristica: Setúbal cobra taxa municipal turística por pessoa/noite (confirmar valor e regras atuais)
// - stripePaymentLink: se preencher com um link do Stripe (Payment Link), o botão "Pagar com cartão"
//   redireciona para o checkout seguro. Sem link, a reserva é enviada como pedido (WhatsApp/email).
export const pagamentos = {
  moeda: "EUR",
  taxaTuristica: 2,
  taxaTuristicaMaxNoites: 7,
  taxaLimpeza: 15,
  sinalPercentagem: 30, // % pago no momento da reserva
  stripePaymentLink: "",
  ibanTransferencia: "PT50 0000 0000 0000 0000 0000 0",
  metodos: [
    { id: "cartao", nome: "Cartão de crédito / débito", desc: "Visa, Mastercard — pagamento seguro" },
    { id: "mbway", nome: "MB WAY", desc: "Receberá o pedido de pagamento no telemóvel" },
    { id: "transferencia", nome: "Transferência bancária", desc: "Enviamos o IBAN e a referência" },
    { id: "local", nome: "Pagar no alojamento", desc: "Numerário ou cartão no check-in" },
  ],
};

// Foto do hero (vertical), em public/
export const fotoHero = "/capa.jpg";

// Fotos da secção "Bem-vindo": a grande e a pequena
export const fotoSobre = ["/quarto.jpg", "/halljpg.jpg"];

// Comodidades iguais nos cinco quartos (Booking.com)
const comodidadesQuarto = [
  "Varanda", "Ar condicionado individual", "Aquecimento", "Insonorização", "Wi-Fi gratuito",
  "Televisão de ecrã plano", "Canais por cabo", "Secretária", "Roupeiro ou armário", "Cabideiro",
  "Roupa de cama", "Tomada junto à cama", "Piso em madeira ou parquet", "Purificadores de ar",
  "Área de refeições", "Mesa de jantar", "Frigorífico", "Micro-ondas", "Fogão", "Torradeira",
  "Máquina de café", "Máquina de chá/café", "Chaleira elétrica", "Utensílios de cozinha", "Máquina de lavar roupa", "Ferro",
];
const comodidadesBanho = ["Produtos de higiene pessoal gratuitos", "Toalhas", "Secador de cabelo", "Sanita partilhada", "Sanita adicional", "Papel higiénico"];

// Quartos
// - preco: valor por noite em euros. Com null, o site mostra "Preço sob consulta" e não calcula totais.
// - capacidade: n.º máximo de hóspedes (nos familiares: cama de casal + 1 no sofá-cama — confirmar)
// - fotos: ex.: ["/quartos/duplo-1.jpg", "/quartos/duplo-2.jpg"]
export const quartos = [
  {
    id: "duplo-standard",
    nome: "Quarto Duplo Standard",
    resumo: "Quarto duplo com ar condicionado, varanda, área de refeições e televisão de ecrã plano com canais por cabo.",
    preco: null,
    capacidade: 2,
    area: 17,
    camas: "1 cama de casal",
    casaBanho: "Casa de banho partilhada com duche walk-in (3 no alojamento)",
    fotos: ["/quarto.jpg", "/quartos/duplo-standard1.png", "/quartos/duplo-standard2.png"],
    comodidades: comodidadesQuarto,
    comodidadesBanho,
  },
  {
    id: "familiar-varanda",
    nome: "Quarto Familiar com Varanda",
    resumo: "Quarto familiar com cama de casal e sofá-cama, varanda, ar condicionado, área de refeições e televisão de ecrã plano com canais por cabo.",
    preco: null,
    capacidade: 3,
    area: 17,
    camas: "1 cama de casal + 1 sofá-cama",
    casaBanho: "Casa de banho partilhada com duche walk-in (3 no alojamento)",
    fotos: ["/quartos/familiar-varanda3.png", "/quartos/familiar-varanda1.png", "/quartos/familiar-varanda2.png"],
    comodidades: comodidadesQuarto,
    comodidadesBanho,
  },
  {
    id: "duplo-familiar",
    nome: "Quarto Duplo Familiar",
    resumo: "Quarto familiar com cama de casal e sofá-cama, ar condicionado, varanda, área de refeições e televisão de ecrã plano com canais por cabo.",
    preco: null,
    capacidade: 3,
    area: 15,
    camas: "1 cama de casal + 1 sofá-cama",
    casaBanho: "Casa de banho partilhada com duche walk-in (3 no alojamento)",
    fotos: ["/quartos/duplo-familiar.png"],
    comodidades: comodidadesQuarto,
    comodidadesBanho,
  },
  {
    id: "individual-varanda",
    nome: "Quarto Individual com Varanda",
    resumo: "Quarto individual com varanda, ar condicionado, área de refeições e televisão de ecrã plano com canais por cabo.",
    preco: null,
    capacidade: 1,
    area: 12,
    camas: "1 cama individual",
    casaBanho: "Casa de banho partilhada com duche walk-in (3 no alojamento)",
    fotos: ["/quartos/individual-varanda.png"],
    comodidades: comodidadesQuarto,
    comodidadesBanho,
  },
  {
    id: "individual-standard",
    nome: "Quarto Individual Standard",
    resumo: "Quarto individual com ar condicionado, varanda, área de refeições e televisão de ecrã plano com canais por cabo.",
    preco: null,
    capacidade: 1,
    area: 12,
    camas: "1 cama individual",
    casaBanho: "Casa de banho partilhada com duche walk-in (3 no alojamento)",
    fotos: ["/quartos/individual-standard.png"],
    comodidades: comodidadesQuarto,
    comodidadesBanho,
  },
];

// Datas já ocupadas (formato AAAA-MM-DD, "ate" = dia de saída, exclusivo)
// No futuro pode ser substituído por sincronização iCal com o Booking/Airbnb.
// Ex.: "duplo-standard": [{ de: "2027-01-10", ate: "2027-01-12" }],
export const ocupacao = {};

export const destaques = [
  { icon: "pin", titulo: "Bem localizado", texto: "A cinco minutos do centro da cidade, com restaurantes a partir de 150 m." },
  { icon: "wifi", titulo: "Wi-Fi grátis", texto: "Internet rápida em todo o alojamento." },
  { icon: "snow", titulo: "Ar condicionado", texto: "Conforto em todas as estações do ano." },
  { icon: "cozinha", titulo: "Cozinha equipada", texto: "Cozinha partilhada com tudo o que precisa para preparar as suas refeições." },
  { icon: "sparkle", titulo: "Limpeza impecável", texto: "Serviço de limpeza diário, com nota 9,2 dos hóspedes." },
  { icon: "wave", titulo: "Praias da Arrábida", texto: "Algumas das praias mais bonitas do país a poucos minutos de carro." },
];

export const comodidadesGerais = [
  "Wi-Fi grátis", "Ar condicionado", "Televisão de ecrã plano", "Cozinha totalmente equipada",
  "Máquina de lavar roupa", "Três casas de banho partilhadas", "Produtos de higiene gratuitos", "Transfer do aeroporto (pago)",
];

// Fotos no topo da secção Comodidades
export const fotosComodidades = [
  { src: "/cozinha.jpg", titulo: "Cozinha partilhada" },
  { src: "/casabanho.jpg", titulo: "Casa de banho partilhada" },
  { src: "/varanda.jpg", titulo: "Varanda" },
];

// Lista completa de comodidades (Booking.com)
export const comodidades = [
  {
    icon: "bath",
    titulo: "Casa de banho",
    lista: ["Casas de banho partilhadas", "Sanita adicional", "Toalhas", "Produtos de higiene pessoal gratuitos", "Papel higiénico", "Secador de cabelo"],
  },
  {
    icon: "bed",
    titulo: "Quartos",
    lista: ["Quartos familiares", "Quartos insonorizados", "Roupa de cama", "Roupeiro ou armário", "Cabideiro", "Tomada junto à cama", "Comodidades para fazer chá e café"],
  },
  {
    icon: "cozinha",
    titulo: "Cozinha partilhada",
    lista: ["Fogão", "Micro-ondas", "Frigorífico", "Máquina de café", "Chaleira elétrica", "Torradeira", "Utensílios de cozinha", "Mesa de jantar", "Máquina de lavar roupa"],
  },
  {
    icon: "tv",
    titulo: "Estar e tecnologia",
    lista: ["Wi-Fi gratuito em todo o alojamento", "Televisão com ecrã plano", "Canais por cabo", "Área de refeições", "Secretária"],
  },
  {
    icon: "snow",
    titulo: "Conforto",
    lista: ["Ar condicionado", "Aquecimento", "Insonorização", "Piso em madeira ou parquet", "Ferro"],
  },
  {
    icon: "sol",
    titulo: "Exterior",
    lista: ["Varanda", "Mobiliário de exterior"],
  },
  {
    icon: "sparkle",
    titulo: "Serviços",
    lista: ["Serviço de limpeza diário", "Transfer do aeroporto (custo adicional)"],
  },
  {
    icon: "shield",
    titulo: "Segurança",
    lista: ["Extintores", "Videovigilância (CCTV) nas áreas comuns", "Proibido fumar em todas as áreas"],
  },
];

// Apresentação do alojamento, da zona e de quem recebe os hóspedes
export const apresentacao = [
  {
    icon: "bed",
    titulo: "O alojamento",
    texto: "Apartamento amplo e confortável com cinco quartos, todos com ar condicionado e televisão, ideal para grupos ou estadias prolongadas. A cozinha está totalmente equipada com fogão, micro-ondas, máquina de lavar roupa, cafeteira elétrica, máquina de café, torradeira e loiças. Dispõe de três casas de banho partilhadas.",
  },
  {
    icon: "pin",
    titulo: "A zona",
    texto: "A propriedade está situada numa zona prática e bem localizada, a cerca de 100 metros do Hospital de São Bernardo e próxima do posto da GNR. Fica a cinco minutos do centro da cidade e perto dos ferries para Troia, com fácil acesso a transportes para a praia. A estação de comboios e camionetas fica a 1 km.",
  },
  {
    icon: "key",
    titulo: "Gerido por Claudia",
    texto: "Adoramos viajar e sabemos o quanto é importante sentir-se bem acolhido longe de casa. Por isso, gostamos de receber hóspedes e oferecer um espaço confortável, funcional e com dicas locais para aproveitar ao máximo a estadia.",
    nota: "Falamos português, inglês e espanhol",
  },
];

// Avaliações reais dos hóspedes, copiadas do Booking.com (dezembro de 2026)
export const avaliacoes = {
  nota: 8.8,
  classificacao: "Fabuloso",
  total: 44,
  categorias: [
    { nome: "Funcionários", nota: 8.9 },
    { nome: "Comodidades", nota: 9.0 },
    { nome: "Limpeza", nota: 9.2 },
    { nome: "Conforto", nota: 8.9 },
    { nome: "Relação qualidade/preço", nota: 8.8 },
    { nome: "Localização", nota: 8.4 },
  ],
  lista: [
    { nome: "Oliveira", pais: "Portugal", nota: 10, data: "Outubro 2026", tipo: "Viajante individual", titulo: "Excecional", texto: "Muito limpo. Tudo organizado.", quarto: "Quarto Familiar com Varanda" },
    { nome: "Laura", pais: "Portugal", nota: 10, data: "Agosto 2026", tipo: "Viajante individual", titulo: "Excecional", texto: "Alojamento extremamente limpo, bem localizado e muito confortável. Anfitriões muito simpáticos e prestáveis. Voltaremos certamente!", quarto: "Quarto Duplo Standard" },
    { nome: "Macedo", pais: "Portugal", nota: 10, data: "Julho 2026", tipo: "Viajante individual", titulo: "Excecional", texto: "Gostei do quarto, eliminação e comodidades. O único senão é a casa de banho não ser no quarto. Boa limpeza. Boa relação qualidade preço.", quarto: "Quarto Duplo Familiar" },
    { nome: "Aline", pais: "Brasil", nota: 10, data: "Julho 2026", tipo: "Viajante individual", titulo: "Excecional", texto: "Achei o local equipado, o quarto era confortavel e os banheiros limpos e organizados. Tem um mercado Pingo doce a duas ruas, e é bem perto da area comercial da cidade. A rua é um pouco erma demais.", quarto: "Quarto Individual Standard" },
    { nome: "Lina", pais: "Portugal", nota: 8, data: "Julho 2026", tipo: "Viajante individual", titulo: "Ótimo", texto: "Gostei de tudo na casa. Só foi pena estar um pouco longe da praia.", quarto: "Quarto Familiar com Varanda" },
    { nome: "Hugo", pais: "Portugal", nota: 10, data: "Abril 2026", tipo: "Grupo", titulo: "Excecional", texto: "Hospitalidade E simpatia", quarto: "Quarto Familiar com Varanda" },
    { nome: "Alcides", pais: "Portugal", nota: 9, data: "Agosto 2026", tipo: "Viajante individual", titulo: "Soberbo", texto: "Tudo em excelentes condições de utilização e higiene máxima.", quarto: "Quarto Familiar com Varanda" },
    { nome: "Nelson", pais: "Portugal", nota: 8, data: "Abril 2026", tipo: "Grupo", titulo: "Ótimo", texto: "Gostei de tudo localização boa", quarto: "Quarto Duplo Familiar" },
    { nome: "Nuno", pais: "Portugal", nota: 8, data: "Setembro 2026", tipo: "Viajante individual", titulo: "Ótimo", texto: "estava tudo bem, tudo Ok", quarto: "Quarto Individual Standard" },
    { nome: "Andrzej", pais: "Polónia", nota: 8, data: "Junho 2026", tipo: "Viajante individual", titulo: "Good value for money", texto: "The room had everything needed for a comfortable stay. The shared kitchen was well equipped, with a refrigerator, washing machine, and all the necessary kitchen utensils. Everything was clean, and the accommodation offered good value for money. The property is located on a quiet side street, so the surroundings may seem a bit unusual at first. However, I didn’t experience any problems during stay.", quarto: "Quarto Individual com Varanda" },
  ],
};

// Distâncias indicadas no Booking.com
export const proximidades = [
  {
    grupo: "Restaurantes",
    lista: [
      { nome: "Pizzaria Anexo", dist: "150 m" },
      { nome: "Taberna do Lima Setúbal", dist: "200 m" },
      { nome: "Pizza Hut", dist: "400 m" },
    ],
  },
  {
    grupo: "Transportes",
    lista: [
      { nome: "Comboio — Praça do Quebedo", dist: "450 m" },
      { nome: "Comboio — Fontainhas-Sado", dist: "850 m" },
      { nome: "Aeroporto Humberto Delgado", dist: "47 km" },
    ],
  },
  {
    grupo: "O que visitar",
    lista: [
      { nome: "Igreja de São Sebastião", dist: "450 m" },
      { nome: "Igreja de São Domingos", dist: "500 m" },
      { nome: "Convento de Jesus", dist: "1,2 km" },
      { nome: "Capela do Senhor do Bonfim", dist: "1,4 km" },
      { nome: "Pelourinho de Setúbal", dist: "1,6 km" },
      { nome: "Convento de Santa Teresa", dist: "1,9 km" },
      { nome: "Parque Urbano de Albarquel", dist: "2,9 km" },
      { nome: "Parque da Comenda", dist: "5 km" },
      { nome: "Reserva Natural do Estuário do Sado", dist: "5 km" },
      { nome: "Parque Natural da Arrábida", dist: "11 km" },
    ],
  },
  {
    grupo: "Praias",
    lista: [
      { nome: "Praia da Saúde", dist: "2,5 km" },
      { nome: "Praia de Albarquel", dist: "3,6 km" },
      { nome: "Troia-Mar", dist: "4,8 km" },
      { nome: "Troia — Bico das Lulas", dist: "5 km" },
      { nome: "Troia — Galé", dist: "6 km" },
    ],
  },
];

export const politicas = [
  { titulo: "Check-in", texto: `Das ${info.checkIn.replace(" – ", " às ")}.` },
  { titulo: "Check-out", texto: `Das ${info.checkOut.replace(" – ", " às ")}.` },
  { titulo: "Cancelamento e pré-pagamento", texto: "As condições variam consoante o tipo de quarto e as datas. Indicamos-lhe as condições aplicáveis antes do pagamento." },
  { titulo: "Idade mínima", texto: "A idade mínima para fazer o check-in é de 18 anos." },
  { titulo: "Crianças", texto: "Todas as crianças são bem-vindas. A partir dos 13 anos aplica-se a tarifa de adulto." },
  { titulo: "Camas extra e berços", texto: "Cama extra gratuita dos 0 aos 12 anos, mediante pedido e sujeita a disponibilidade. Não existem berços." },
  { titulo: "Animais", texto: "Não são admitidos animais de estimação." },
  { titulo: "Fumar e festas", texto: "Não é permitido fumar nem realizar festas ou eventos, incluindo despedidas de solteiro(a)." },
];

export const faqs = [
  { p: "Existe estacionamento?", r: "Não temos estacionamento privado, mas há estacionamento público (pago e gratuito) nas ruas e parques próximos. Indicamos as melhores opções antes da chegada." },
  { p: "Cobram taxa turística?", r: `Sim, a taxa municipal de ${pagamentos.taxaTuristica} € por pessoa/noite (máx. ${pagamentos.taxaTuristicaMaxNoites} noites), não aplicável a menores. Já está incluída no total da reserva.` },
  { p: "Como chego de Lisboa?", r: "De carro, pela A2 ou A12 (cerca de 40–50 min). De transportes, comboio Fertagus ou autocarros a partir de Lisboa até Setúbal; o alojamento fica a uma curta distância a pé ou de táxi." },
  { p: "Quando é cobrado o pagamento?", r: `No momento da reserva é pago um sinal de ${pagamentos.sinalPercentagem}% do valor total. O restante é pago até ao dia do check-in.` },
  { p: "Posso fazer check-in fora de horas?", r: "O check-in é das 14:00 às 20:00. Se prevê chegar fora deste horário, fale connosco antes de reservar." },
  { p: "Têm pequeno-almoço?", r: "Não servimos pequeno-almoço, mas há várias pastelarias e cafés a poucos passos — recomendamos provar as tortas de Azeitão!" },
];
