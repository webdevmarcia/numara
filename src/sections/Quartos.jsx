import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "../components/Icon";
import Reveal, { Titulo } from "../components/Reveal";
import SmartImage from "../components/SmartImage";
import { useBooking } from "../context/BookingContext";
import { quartos } from "../data/site";
import { euros, intervaloLivre, noites } from "../lib/datas";

function Galeria({ fotos, nome, className = "", grande = false }) {
  const [i, setI] = useState(0);
  const mover = (e, n) => {
    e.stopPropagation();
    setI((v) => (v + n + fotos.length) % fotos.length);
  };

  return (
    <div className={`group relative overflow-hidden ${className}`}>
      <SmartImage key={fotos[i]} src={fotos[i]} alt={`${nome} — foto ${i + 1}`} className={`h-full w-full ${grande ? "object-contain!" : "transition duration-700 group-hover:scale-105"}`} />
      {fotos.length > 1 && (
        <>
          {[-1, 1].map((n) => (
            <button key={n} type="button" onClick={(e) => mover(e, n)} aria-label={n < 0 ? "Foto anterior" : "Foto seguinte"}
              className={`absolute top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-folha-900 shadow transition ${grande ? "" : "lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"} ${n < 0 ? "left-3" : "right-3"}`}>
              <Icon name={n < 0 ? "chevL" : "chevR"} className="h-4 w-4" />
            </button>
          ))}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {fotos.map((_, k) => <span key={k} className={`h-1.5 rounded-full transition-all ${k === i ? "w-5 bg-white" : "w-1.5 bg-white/60"}`} />)}
          </div>
        </>
      )}
    </div>
  );
}

function Specs({ q }) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-folha-950/70">
      <span className="flex items-center gap-1.5"><Icon name="users" className="h-4 w-4" /> Até {q.capacidade} {q.capacidade === 1 ? "pessoa" : "pessoas"}</span>
      {q.area && <span className="flex items-center gap-1.5"><Icon name="area" className="h-4 w-4" /> {q.area} m²</span>}
      <span className="flex items-center gap-1.5"><Icon name="bed" className="h-4 w-4" /> {q.camas}</span>
    </div>
  );
}

function ModalQuarto({ q, onClose, onReservar }) {
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-60 flex items-end justify-center bg-folha-950/70 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label={q.nome}
        className="max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-white sm:forma-cartao"
        initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          <Galeria fotos={q.fotos} nome={q.nome} grande className="h-[min(55dvh,560px)] bg-folha-950" />
          <button onClick={onClose} aria-label="Fechar" className="absolute right-4 top-4 rounded-full bg-white p-2 shadow">
            <Icon name="x" />
          </button>
        </div>
        <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_240px]">
          <div>
            <h3 className="text-3xl font-semibold text-folha-900">{q.nome}</h3>
            <p className="mt-2 text-folha-950/70">{q.resumo}</p>
            <div className="mt-4"><Specs q={q} /></div>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-folha-950/70"><Icon name="bath" className="h-4 w-4" /> {q.casaBanho}</p>
            <h4 className="mt-8 font-semibold">Comodidades do quarto</h4>
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {q.comodidades.map((c) => (
                <li key={c} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-dourado-600" />{c}</li>
              ))}
            </ul>
            {q.comodidadesBanho && (
              <>
                <h4 className="mt-8 font-semibold">Na casa de banho partilhada</h4>
                <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  {q.comodidadesBanho.map((c) => (
                    <li key={c} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-dourado-600" />{c}</li>
                  ))}
                </ul>
              </>
            )}
            <p className="mt-8 text-sm text-folha-950/70">Não é permitido fumar.</p>
          </div>
          <div className="h-fit rounded-2xl bg-creme-50 p-5">
            {q.preco == null ? (
              <p className="font-serif text-2xl text-folha-900">Preço sob consulta</p>
            ) : (
              <>
                <p className="text-sm text-folha-950/60">Desde</p>
                <p className="text-3xl font-bold text-folha-900">{euros(q.preco)}<span className="text-base font-normal text-folha-950/60"> / noite</span></p>
              </>
            )}
            <ul className="mt-4 space-y-1.5 text-sm text-folha-950/70">
              <li className="flex gap-2"><Icon name="check" className="h-4 w-4 text-folha-700" /> Reserva direta</li>
              <li className="flex gap-2"><Icon name="check" className="h-4 w-4 text-folha-700" /> Sem comissões</li>
            </ul>
            <button onClick={onReservar} className="btn-primary mt-5 w-full">Reservar este quarto</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Quartos() {
  const { reserva, irParaReserva } = useBooking();
  const [aberto, setAberto] = useState(null);
  const temDatas = reserva.checkIn && reserva.checkOut;
  const n = noites(reserva.checkIn, reserva.checkOut);
  const hospedes = reserva.adultos + reserva.criancas;

  return (
    <section id="quartos" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Titulo eyebrow="Os nossos quartos" titulo="Escolha o seu espaço" texto="Todos os quartos têm ar condicionado, televisão e Wi-Fi grátis. As três casas de banho são partilhadas." />

        <div className="space-y-16 lg:space-y-24">
          {quartos.map((q, idx) => {
            const livre = temDatas ? intervaloLivre(q.id, reserva.checkIn, reserva.checkOut) : null;
            const cabe = hospedes <= q.capacidade;
            return (
              <Reveal key={q.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div onClick={() => setAberto(q)} className={`relative cursor-pointer ${idx % 2 ? "lg:order-2" : ""}`}>
                  <Galeria fotos={q.fotos} nome={q.nome} className="mx-auto aspect-square w-full max-w-lg forma-folha" />
                  {livre !== null && (
                    <span className={`absolute bottom-10 left-4 rounded-full lg:left-12 px-3 py-1 text-xs font-semibold ${livre ? "bg-folha-700 text-white" : "bg-white text-red-700"}`}>
                      {livre ? "Disponível nas suas datas" : "Indisponível nas suas datas"}
                    </span>
                  )}
                </div>
                <div className="flex flex-col">
                  <h3 className="text-4xl font-medium text-folha-900">{q.nome}</h3>
                  <p className="mt-3 text-lg text-folha-950/70">{q.resumo}</p>
                  <div className="mt-4"><Specs q={q} /></div>
                  {!cabe && <p className="mt-3 text-sm font-medium text-red-700">Máximo de {q.capacidade} {q.capacidade === 1 ? "hóspede" : "hóspedes"} neste quarto.</p>}

                  <div className="mt-8 flex items-end justify-between gap-4 border-t border-creme-200 pt-6">
                    <div>
                      {q.preco == null ? (
                        <p className="font-serif text-xl text-folha-900">Preço sob consulta</p>
                      ) : temDatas ? (
                        <>
                          <p className="text-xs text-folha-950/55">{n} {n === 1 ? "noite" : "noites"}</p>
                          <p className="text-2xl font-bold text-folha-900">{euros(q.preco * n)}</p>
                        </>
                      ) : (
                        <>
                          <p className="text-xs text-folha-950/55">Desde</p>
                          <p className="text-2xl font-bold text-folha-900">{euros(q.preco)}<span className="text-sm font-normal text-folha-950/55"> /noite</span></p>
                        </>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button onClick={() => setAberto(q)} className="text-sm font-medium text-folha-700 underline underline-offset-4">Detalhes</button>
                      <button onClick={() => irParaReserva({ quartoId: q.id })} disabled={livre === false} className="btn-primary px-5! py-2.5! text-sm">
                        Reservar
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {aberto && (
          <ModalQuarto q={aberto} onClose={() => setAberto(null)}
            onReservar={() => { const id = aberto.id; setAberto(null); irParaReserva({ quartoId: id }); }} />
        )}
      </AnimatePresence>
    </section>
  );
}
