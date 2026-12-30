import { useState } from "react";
import Icon from "../components/Icon";
import Reveal, { Titulo } from "../components/Reveal";
import { avaliacoes } from "../data/site";

const nota = (n) => n.toFixed(1).replace(".", ",");
const TIPOS = ["Todos", ...new Set(avaliacoes.lista.map((a) => a.tipo))];

export default function Avaliacoes() {
  const [filtro, setFiltro] = useState("Todos");
  const lista = avaliacoes.lista.filter((a) => filtro === "Todos" || a.tipo === filtro);

  return (
    <section id="avaliacoes" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Titulo eyebrow="Avaliações" titulo="O que dizem os nossos hóspedes" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
          <Reveal className="h-fit forma-cartao bg-folha-900 p-8 text-white">
            <div className="flex items-center gap-4">
              <span className="rounded-2xl rounded-bl-none bg-white px-4 py-3 text-3xl font-bold text-folha-900">{nota(avaliacoes.nota)}</span>
              <div>
                <p className="text-2xl font-semibold">{avaliacoes.classificacao}</p>
                <p className="text-sm text-white/70">{avaliacoes.total} comentários no Booking.com</p>
              </div>
            </div>
            <div className="mt-8 space-y-4">
              {avaliacoes.categorias.map((c) => (
                <div key={c.nome}>
                  <div className="flex justify-between text-sm"><span>{c.nome}</span><span className="font-semibold">{nota(c.nota)}</span></div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/15">
                    <div className="h-full rounded-full bg-dourado-400" style={{ width: `${c.nota * 10}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <div>
            <div className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
              {TIPOS.map((t) => (
                <button key={t} onClick={() => setFiltro(t)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${filtro === t ? "border-folha-900 bg-folha-900 text-white" : "border-creme-200 bg-white hover:border-folha-700"}`}>
                  {t}
                </button>
              ))}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {lista.map((a, i) => (
                <Reveal key={a.nome + a.data} delay={(i % 2) * 0.08} className="flex flex-col forma-cartao border border-creme-200 bg-white p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-creme-100 font-serif text-xl font-bold text-folha-800">{a.nome[0]}</span>
                      <div>
                        <p className="font-semibold">{a.nome}</p>
                        <p className="text-xs text-folha-950/55">{a.pais} · {a.tipo}</p>
                      </div>
                    </div>
                    <span className="rounded-lg rounded-bl-none bg-folha-900 px-2 py-1 text-sm font-bold text-white">{nota(a.nota).replace(",0", "")}</span>
                  </div>
                  <div className="mt-4 flex gap-0.5 text-dourado-400">
                    {Array.from({ length: 5 }, (_, k) => (
                      <Icon key={k} name="star" className={`h-4 w-4 ${k < Math.round(a.nota / 2) ? "fill-current" : "opacity-30"}`} />
                    ))}
                  </div>
                  <p className="mt-3 font-serif text-xl font-semibold text-folha-900">“{a.titulo}”</p>
                  <p className="mt-2 flex-1 text-folha-950/70">{a.texto}</p>
                  <p className="mt-4 text-xs text-folha-950/45">{a.quarto} · {a.data}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
