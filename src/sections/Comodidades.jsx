import Icon from "../components/Icon";
import Reveal, { Titulo } from "../components/Reveal";
import SmartImage from "../components/SmartImage";
import { comodidades, fotosComodidades } from "../data/site";

export default function Comodidades() {
  return (
    <section id="comodidades" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Titulo eyebrow="Comodidades" titulo="Tudo o que tem à disposição" texto="Os hóspedes dão nota 9,0 às nossas comodidades no Booking.com." />

        <div className="no-scrollbar -mx-4 mb-16 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-8 sm:px-0">
          {fotosComodidades.map((f, i) => (
            <Reveal key={f.src} delay={i * 0.08} className="w-[70%] shrink-0 snap-start sm:w-auto">
              <SmartImage src={f.src} alt={`${f.titulo} do alojamento`} className="aspect-3/4 w-full forma-folha" />
              <p className="mt-4 text-center font-serif text-2xl text-folha-900">{f.titulo}</p>
            </Reveal>
          ))}
        </div>

        <div className="gap-12 sm:columns-2 lg:columns-3">
          {comodidades.map((c) => (
            <Reveal key={c.titulo} className="mb-10 break-inside-avoid border-t border-dourado-400 pt-5">
              <h3 className="flex items-center gap-3 text-2xl font-medium text-folha-900">
                <Icon name={c.icon} className="h-5 w-5 text-dourado-600" /> {c.titulo}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-folha-950/80">
                {c.lista.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Icon name="check" className="h-4 w-4 shrink-0 translate-y-0.5 text-dourado-600" /> {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className="mt-2 flex items-center justify-center gap-2 text-center text-sm text-folha-950/70">
          <Icon name="x" className="h-4 w-4 shrink-0" /> O alojamento não tem estacionamento.
        </p>
      </div>
    </section>
  );
}
