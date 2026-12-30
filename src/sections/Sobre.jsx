import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import SmartImage from "../components/SmartImage";
import { apresentacao, comodidadesGerais, destaques, fotoSobre, info } from "../data/site";

export default function Sobre() {
  return (
    <section id="sobre" className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal className="relative">
          <SmartImage src={fotoSobre[0]} alt={`Quarto do ${info.nome}`} className="aspect-4/5 w-4/5 forma-folha" />
          <SmartImage src={fotoSobre[1]} alt={`Corredor do ${info.nome}`}
            className="absolute -bottom-8 right-0 aspect-3/4 w-2/5 forma-cartao border-6 border-white object-bottom sm:border-8" />
          <div className="absolute bottom-6 left-0 forma-cartao bg-folha-900 px-6 py-4">
            <p className="font-serif text-3xl text-dourado-300">Setúbal</p>
            <p className="font-caps text-sm uppercase tracking-[0.2em] text-white/80">A 5 min do centro</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow">Bem-vindo</p>
          <h2 className="mt-3 text-4xl font-medium text-folha-900 sm:text-5xl">Uma casa portuguesa, com tudo o que precisa</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-folha-950/70">
            <p>
              O {info.nome} situa-se em Setúbal, a 2,3 km da Praia da Saúde e a 12 km do Campo de Golfe do Montado.
              O acesso Wi-Fi é gratuito em toda a propriedade.
            </p>
            <p>
              As unidades dispõem de varanda, ar condicionado, televisão de ecrã plano e casa de banho partilhada com
              produtos de higiene pessoal gratuitos. Estão também disponíveis frigorífico, micro-ondas, placa de fogão,
              máquina de café e chaleira.
            </p>
            <p>
              Nas proximidades encontra a Praça de Touros Carlos Relvas e a Igreja de São Sebastião. O Aeroporto Humberto
              Delgado fica a 48 km e disponibilizamos serviço de transfer por um custo adicional.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            {comodidadesGerais.map((c) => (
              <p key={c} className="flex items-center gap-2 text-folha-950/80">
                <Icon name="check" className="h-4 w-4 text-dourado-600" /> {c}
              </p>
            ))}
          </div>

          <a href="#quartos" className="btn-outline mt-10 text-folha-900">Ver os quartos</a>
        </Reveal>
      </div>

      <div className="mx-auto mt-28 grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-3">
        {apresentacao.map((a, i) => (
          <Reveal key={a.titulo} delay={i * 0.08} className="border-t border-dourado-400 pt-6">
            <h3 className="flex items-center gap-3 text-3xl font-medium text-folha-900">
              <Icon name={a.icon} className="h-6 w-6 text-dourado-600" /> {a.titulo}
            </h3>
            <p className="mt-4 leading-relaxed text-folha-950/70">{a.texto}</p>
            {a.nota && <p className="mt-4 text-sm font-medium text-folha-900">{a.nota}</p>}
          </Reveal>
        ))}
      </div>

      <div className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
        <div className="grid gap-px overflow-hidden forma-cartao bg-creme-200 sm:grid-cols-2 lg:grid-cols-3">
          {destaques.map((d, i) => (
            <Reveal key={d.titulo} delay={i * 0.05} className="bg-white p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-[1.1rem_0.25rem] border border-dourado-400 text-dourado-600">
                <Icon name={d.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-folha-900">{d.titulo}</h3>
              <p className="mt-2 text-folha-950/65">{d.texto}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
