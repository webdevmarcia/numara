import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "../components/Icon";
import Reveal, { Titulo } from "../components/Reveal";
import { faqs, politicas } from "../data/site";

export default function Informacoes() {
  const [aberta, setAberta] = useState(0);

  return (
    <section id="informacoes" className="bg-creme-100 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Titulo eyebrow="Bom saber" titulo="Políticas da casa" texto="Tudo o que precisa de saber antes da sua estadia." />

        <div className="grid gap-px overflow-hidden forma-cartao border border-creme-200 bg-creme-200 sm:grid-cols-2 lg:grid-cols-4">
          {politicas.map((p, i) => (
            <Reveal key={p.titulo} delay={(i % 4) * 0.05} className="bg-creme-50 p-6">
              <p className="font-semibold text-folha-900">{p.titulo}</p>
              <p className="mt-2 text-sm leading-relaxed text-folha-950/70">{p.texto}</p>
            </Reveal>
          ))}
        </div>

        <div className="mx-auto mt-24 max-w-3xl">
          <Titulo eyebrow="FAQ" titulo="Perguntas frequentes" />
          <div className="divide-y divide-creme-200 border-y border-creme-200">
            {faqs.map((f, i) => (
              <div key={f.p}>
                <button onClick={() => setAberta(aberta === i ? -1 : i)} aria-expanded={aberta === i}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-medium text-folha-900">
                  {f.p}
                  <Icon name="chevD" className={`h-5 w-5 shrink-0 transition ${aberta === i ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {aberta === i && (
                    <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden text-folha-950/70">
                      <span className="block pb-5">{f.r}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
