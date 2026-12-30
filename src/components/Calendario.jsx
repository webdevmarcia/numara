import { useState } from "react";
import Icon from "./Icon";
import { addDays, diaIndisponivel, fromISO, hoje, toISO } from "../lib/datas";

const DIAS = ["S", "T", "Q", "Q", "S", "S", "D"];
const fmtMes = new Intl.DateTimeFormat("pt-PT", { month: "long", year: "numeric" });

const livreEntre = (quartoId, inicio, fim) => {
  for (let d = fromISO(inicio); toISO(d) < fim; d = addDays(d, 1)) {
    if (diaIndisponivel(quartoId, toISO(d))) return false;
  }
  return true;
};

function Mes({ ano, mes, checkIn, checkOut, hover, quartoId, onClick, onHover }) {
  const primeiro = new Date(ano, mes, 1);
  const offset = (primeiro.getDay() + 6) % 7; // semana começa à segunda
  const diasNoMes = new Date(ano, mes + 1, 0).getDate();
  const hojeISO = toISO(hoje());
  const fimPreview = checkOut || (checkIn && hover > checkIn ? hover : "");

  const celulas = [...Array(offset).fill(null), ...Array.from({ length: diasNoMes }, (_, i) => toISO(new Date(ano, mes, i + 1)))];

  return (
    <div>
      <p className="mb-3 text-center font-semibold capitalize">{fmtMes.format(primeiro)}</p>
      <div className="grid grid-cols-7 text-center text-xs font-medium text-folha-700/60">
        {DIAS.map((d, i) => <span key={i} className="py-1">{d}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-y-1" onMouseLeave={() => onHover("")}>
        {celulas.map((iso, i) => {
          if (!iso) return <span key={i} />;
          const passado = iso < hojeISO;
          const ocupado = diaIndisponivel(quartoId, iso);
          // Um dia ocupado pode ser escolhido como dia de saída
          const podeSair = checkIn && !checkOut && iso > checkIn && livreEntre(quartoId, checkIn, iso);
          const desativado = passado || (ocupado && !podeSair);
          const inicio = iso === checkIn;
          const fim = iso === fimPreview;
          const entre = checkIn && fimPreview && iso > checkIn && iso < fimPreview;

          return (
            <div
              key={iso}
              className={`relative ${entre ? "bg-folha-100" : ""} ${inicio && fimPreview ? "rounded-l-full bg-folha-100" : ""} ${fim && checkIn ? "rounded-r-full bg-folha-100" : ""}`}
            >
              <button
                type="button"
                disabled={desativado}
                onClick={() => onClick(iso)}
                onMouseEnter={() => onHover(iso)}
                aria-label={iso}
                aria-pressed={inicio || fim}
                className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm transition
                  ${inicio || (fim && checkIn) ? "bg-folha-900 font-semibold text-white" : ""}
                  ${!inicio && !fim && !desativado ? "hover:bg-folha-100" : ""}
                  ${passado ? "text-folha-950/25" : ""}
                  ${ocupado && !passado && !podeSair ? "text-dourado-600/50 line-through" : ""}
                  ${desativado ? "cursor-not-allowed" : ""}`}
              >
                {Number(iso.slice(8))}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Calendario({ checkIn, checkOut, quartoId, onChange, meses = 2 }) {
  const base = hoje();
  const [cursor, setCursor] = useState(() => {
    const d = checkIn ? fromISO(checkIn) : base;
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [hover, setHover] = useState("");

  const podeRecuar = cursor > new Date(base.getFullYear(), base.getMonth(), 1);

  const clicar = (iso) => {
    if (!checkIn || checkOut || iso <= checkIn) return onChange({ checkIn: iso, checkOut: "" });
    if (livreEntre(quartoId, checkIn, iso)) return onChange({ checkIn, checkOut: iso });
    onChange({ checkIn: iso, checkOut: "" });
  };

  const mover = (n) => setCursor((c) => new Date(c.getFullYear(), c.getMonth() + n, 1));

  return (
    <div>
      <div className="relative">
        <button type="button" onClick={() => mover(-1)} disabled={!podeRecuar} aria-label="Mês anterior"
          className="absolute left-0 top-0 rounded-full p-1.5 hover:bg-folha-100 disabled:opacity-25">
          <Icon name="chevL" />
        </button>
        <button type="button" onClick={() => mover(1)} aria-label="Mês seguinte"
          className="absolute right-0 top-0 rounded-full p-1.5 hover:bg-folha-100">
          <Icon name="chevR" />
        </button>
        <div className={`grid gap-8 ${meses === 2 ? "md:grid-cols-2" : ""}`}>
          {Array.from({ length: meses }, (_, i) => {
            const d = new Date(cursor.getFullYear(), cursor.getMonth() + i, 1);
            return (
              <div key={i} className={i > 0 ? "hidden md:block" : ""}>
                <Mes ano={d.getFullYear()} mes={d.getMonth()} checkIn={checkIn} checkOut={checkOut}
                  hover={hover} quartoId={quartoId} onClick={clicar} onHover={setHover} />
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-folha-950/60">
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-folha-900" /> Selecionado</span>
        <span className="flex items-center gap-1.5"><span className="text-dourado-600/60 line-through">12</span> Ocupado</span>
        {(checkIn || checkOut) && (
          <button type="button" onClick={() => onChange({ checkIn: "", checkOut: "" })} className="ml-auto font-medium text-folha-700 underline">
            Limpar datas
          </button>
        )}
      </div>
    </div>
  );
}
