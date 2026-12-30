import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "../components/Icon";
import SmartImage from "../components/SmartImage";
import Calendario from "../components/Calendario";
import { useBooking } from "../context/BookingContext";
import { avaliacoes, fotoHero, info } from "../data/site";
import { formatarData, noites } from "../lib/datas";

function Contador({ label, sub, valor, min, max, onChange }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="font-medium">{label}</p>
        <p className="text-xs text-folha-950/50">{sub}</p>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => onChange(valor - 1)} disabled={valor <= min} aria-label={`Menos ${label}`}
          className="h-9 w-9 rounded-full border border-creme-200 text-lg disabled:opacity-30">−</button>
        <span className="w-5 text-center font-semibold">{valor}</span>
        <button type="button" onClick={() => onChange(valor + 1)} disabled={valor >= max} aria-label={`Mais ${label}`}
          className="h-9 w-9 rounded-full border border-creme-200 text-lg disabled:opacity-30">+</button>
      </div>
    </div>
  );
}

function BarraPesquisa() {
  const { reserva, atualizar, irParaReserva } = useBooking();
  const [painel, setPainel] = useState(null); // "datas" | "hospedes" | null
  const ref = useRef(null);

  useEffect(() => {
    const fechar = (e) => ref.current && !ref.current.contains(e.target) && setPainel(null);
    document.addEventListener("mousedown", fechar);
    return () => document.removeEventListener("mousedown", fechar);
  }, []);

  const n = noites(reserva.checkIn, reserva.checkOut);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-5xl">
      <div className="grid gap-1 forma-cartao bg-white p-2 text-left text-folha-950 border border-creme-200 shadow-xl shadow-dourado-600/10 md:grid-cols-[1.4fr_1fr_auto]">
        <button type="button" onClick={() => setPainel(painel === "datas" ? null : "datas")}
          className="flex items-center gap-3 rounded-xl px-5 py-3 text-left hover:bg-creme-50">
          <Icon name="calendar" className="h-5 w-5 shrink-0 text-dourado-600" />
          <span>
            <span className="block text-xs font-semibold uppercase tracking-wider text-folha-950/50">Check-in — Check-out</span>
            <span className="block text-sm font-medium">
              {reserva.checkIn ? `${formatarData(reserva.checkIn)} — ${reserva.checkOut ? formatarData(reserva.checkOut) : "?"}` : "Escolha as datas"}
              {n > 0 && <span className="text-folha-950/50"> · {n} {n === 1 ? "noite" : "noites"}</span>}
            </span>
          </span>
        </button>
        <button type="button" onClick={() => setPainel(painel === "hospedes" ? null : "hospedes")}
          className="flex items-center gap-3 rounded-xl px-5 py-3 text-left hover:bg-creme-50 md:border-l md:border-creme-200">
          <Icon name="users" className="h-5 w-5 shrink-0 text-dourado-600" />
          <span>
            <span className="block text-xs font-semibold uppercase tracking-wider text-folha-950/50">Hóspedes</span>
            <span className="block text-sm font-medium">
              {reserva.adultos} {reserva.adultos === 1 ? "adulto" : "adultos"}{reserva.criancas > 0 && ` · ${reserva.criancas} ${reserva.criancas === 1 ? "criança" : "crianças"}`}
            </span>
          </span>
        </button>
        <button type="button" onClick={() => { setPainel(null); irParaReserva(); }} className="btn-primary py-4! md:px-8!">
          Ver disponibilidade
        </button>
      </div>

      <AnimatePresence>
        {painel && (
          <motion.div
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
            className={`absolute z-30 mt-3 forma-cartao bg-white p-5 text-left text-folha-950 shadow-2xl ${painel === "datas" ? "inset-x-0" : "right-0 w-full md:right-40 md:w-80"}`}
          >
            {painel === "datas" ? (
              <Calendario checkIn={reserva.checkIn} checkOut={reserva.checkOut} quartoId={reserva.quartoId}
                onChange={(d) => { atualizar(d); if (d.checkOut) setPainel("hospedes"); }} />
            ) : (
              <div className="divide-y divide-creme-100">
                <Contador label="Adultos" sub="13 anos ou mais" valor={reserva.adultos} min={1} max={4} onChange={(v) => atualizar({ adultos: v })} />
                <Contador label="Crianças" sub="0 a 12 anos" valor={reserva.criancas} min={0} max={3} onChange={(v) => atualizar({ criancas: v })} />
                <button type="button" onClick={() => setPainel(null)} className="mt-3 w-full rounded-full bg-folha-900 py-2.5 text-sm font-semibold text-white">Concluído</button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className="relative z-20 pb-12 pt-28 lg:pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <motion.div className="text-center lg:text-left" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
          <h1>
            <img src="/logo.svg" alt={info.nome} width="1006" height="368" className="mx-auto h-auto w-full max-w-md lg:mx-0 lg:max-w-xl" />
          </h1>
          <p className="mt-8 font-serif text-3xl leading-tight text-folha-900 sm:text-4xl">{info.slogan}</p>
          <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-folha-950/70 lg:mx-0">
            A poucos passos do rio Sado, da Arrábida e da melhor gastronomia de Setúbal.
          </p>
          <a href="#avaliacoes" className="mt-7 inline-flex items-center gap-3 text-sm font-medium text-folha-900">
            <span className="rounded-lg rounded-bl-none bg-folha-900 px-2.5 py-1.5 font-bold text-dourado-300">{avaliacoes.nota.toFixed(1).replace(".", ",")}</span>
            <span className="border-b border-dourado-400 pb-0.5">{avaliacoes.classificacao} · {avaliacoes.total} comentários no Booking.com</span>
          </a>
        </motion.div>

        <motion.div className="forma-folha relative mx-auto aspect-4/5 w-full max-w-sm overflow-hidden bg-folha-900 lg:w-auto lg:max-w-none lg:h-[clamp(420px,62vh,600px)]"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.1, delay: 0.15 }}>
          <SmartImage src={fotoHero} alt={`Entrada do ${info.nome}`} className="h-full w-full" loading="eager" />
        </motion.div>
      </div>

      <motion.div className="relative z-10 mt-10 px-4 sm:px-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.25 }}>
        <BarraPesquisa />
        <p className="mt-4 flex items-center justify-center gap-2 text-center text-sm text-folha-950/70">
          <Icon name="tag" className="h-4 w-4 shrink-0 text-dourado-600" /> Melhor preço garantido ao reservar diretamente
        </p>
      </motion.div>
    </section>
  );
}
