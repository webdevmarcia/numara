import { ocupacao, pagamentos, quartos } from "../data/site";

const pad = (n) => String(n).padStart(2, "0");

export const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const fromISO = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const addDays = (d, n) => {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
};

export const hoje = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export const noites = (inicio, fim) =>
  inicio && fim ? Math.round((fromISO(fim) - fromISO(inicio)) / 86400000) : 0;

const fmtCurto = new Intl.DateTimeFormat("pt-PT", { weekday: "short", day: "numeric", month: "short" });
const fmtLongo = new Intl.DateTimeFormat("pt-PT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export const formatarData = (iso, longo = false) => (iso ? (longo ? fmtLongo : fmtCurto).format(fromISO(iso)) : "");

export const euros = (v) =>
  new Intl.NumberFormat("pt-PT", { style: "currency", currency: pagamentos.moeda, maximumFractionDigits: v % 1 ? 2 : 0 }).format(v);

// Uma noite está ocupada se a data estiver dentro de [de, ate)
export const noiteOcupada = (quartoId, iso) =>
  (ocupacao[quartoId] || []).some((r) => iso >= r.de && iso < r.ate);

// Sem quarto escolhido, só bloqueia se TODOS os quartos estiverem ocupados
export const diaIndisponivel = (quartoId, iso) =>
  quartoId ? noiteOcupada(quartoId, iso) : quartos.every((q) => noiteOcupada(q.id, iso));

export const intervaloLivre = (quartoId, inicio, fim) => {
  for (let d = fromISO(inicio); toISO(d) < fim; d = addDays(d, 1)) {
    if (noiteOcupada(quartoId, toISO(d))) return false;
  }
  return true;
};

export const calcularPreco = (quarto, inicio, fim, adultos) => {
  const n = noites(inicio, fim);
  if (quarto.preco == null) return { n, total: null }; // preço sob consulta
  const alojamento = quarto.preco * n;
  const taxaTuristica = pagamentos.taxaTuristica * adultos * Math.min(n, pagamentos.taxaTuristicaMaxNoites);
  const limpeza = n ? pagamentos.taxaLimpeza : 0;
  const total = alojamento + limpeza + taxaTuristica;
  const sinal = Math.round(total * pagamentos.sinalPercentagem) / 100;
  return { n, alojamento, limpeza, taxaTuristica, total, sinal };
};
