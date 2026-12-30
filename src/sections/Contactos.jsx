import { useState } from "react";
import Icon, { WhatsAppIcon } from "../components/Icon";
import Reveal, { Titulo } from "../components/Reveal";
import { info, moradaCompleta, proximidades } from "../data/site";

const destino = encodeURIComponent(moradaCompleta);
const mapaEmbed = `https://www.google.com/maps?q=${destino}&z=16&output=embed`;
const direcoes = `https://www.google.com/maps/dir/?api=1&destination=${destino}`;
const wazeLink = `https://waze.com/ul?q=${destino}&navigate=yes`;

const comoChegar = [
  { titulo: "De carro", texto: "A partir de Lisboa pela A2 (Ponte 25 de Abril) ou A12 (Ponte Vasco da Gama), saída Setúbal. Estacionamento público nas ruas próximas." },
  { titulo: "De comboio", texto: "Fertagus a partir de Lisboa (Roma-Areeiro, Entrecampos, Sete Rios) até à estação de Setúbal; depois uma curta caminhada ou táxi." },
  { titulo: "De autocarro", texto: "Ligações regulares a partir de Lisboa (Sete Rios / Oriente) até ao terminal rodoviário de Setúbal." },
  { titulo: "De avião", texto: "O Aeroporto Humberto Delgado (Lisboa) é o mais próximo. Podemos ajudar a organizar um transfer." },
];

export default function Contactos() {
  const [form, setForm] = useState({ nome: "", email: "", mensagem: "" });

  const enviar = (e) => {
    e.preventDefault();
    const corpo = `${form.mensagem}\n\n— ${form.nome} (${form.email})`;
    window.location.href = `mailto:${info.email}?subject=${encodeURIComponent(`Contacto do site — ${form.nome}`)}&body=${encodeURIComponent(corpo)}`;
  };

  return (
    <section id="contactos" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div id="localizacao" className="scroll-mt-24" />
        <Titulo eyebrow="Localização e contactos" titulo="Como chegar até nós" texto={moradaCompleta} />

        <div>
          <Reveal className="overflow-hidden forma-cartao border border-creme-200 bg-white">
            <iframe title={`Mapa — ${info.nome}`} src={mapaEmbed} className="h-[380px] w-full lg:h-[460px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 font-medium"><Icon name="pin" className="h-5 w-5 text-dourado-600" />{moradaCompleta}</p>
              <div className="flex gap-2">
                <a href={direcoes} target="_blank" rel="noreferrer" className="btn-primary px-5! py-2.5! text-sm"><Icon name="route" className="h-4 w-4" /> Obter direções</a>
                <a href={wazeLink} target="_blank" rel="noreferrer" className="btn-outline px-4! py-2! text-sm text-folha-900">Waze</a>
              </div>
            </div>
          </Reveal>

        </div>

        <Reveal className="forma-cartao mt-8 bg-white p-6 sm:p-10">
          <h3 className="text-3xl font-medium text-folha-900">Nas proximidades</h3>
          <div className="mt-6 gap-12 md:columns-2">
            {proximidades.map((g) => (
              <div key={g.grupo} className="mb-8 break-inside-avoid">
                <p className="eyebrow">{g.grupo}</p>
                <ul className="mt-2 divide-y divide-creme-100">
                  {g.lista.map((p) => (
                    <li key={p.nome} className="flex justify-between gap-4 py-2.5 text-sm">
                      <span className="text-folha-950/80">{p.nome}</span>
                      <span className="shrink-0 font-medium text-folha-900">{p.dist}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {comoChegar.map((c, i) => (
            <Reveal key={c.titulo} delay={i * 0.05} className="forma-cartao border border-creme-200 bg-white p-6">
              <p className="font-semibold text-folha-900">{c.titulo}</p>
              <p className="mt-2 text-sm leading-relaxed text-folha-950/70">{c.texto}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-8 overflow-hidden forma-cartao bg-folha-900 text-white lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <p className="eyebrow text-dourado-400!">Fale connosco</p>
            <h3 className="mt-3 text-4xl font-semibold">Tem alguma dúvida?</h3>
            <p className="mt-3 text-white/70">Respondemos rapidamente — normalmente em menos de 1 hora durante o dia.</p>
            <ul className="mt-8 space-y-4">
              <li><a href={`tel:${info.telefone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-dourado-400"><span className="rounded-full bg-white/10 p-3"><Icon name="phone" /></span>{info.telefone}</a></li>
              <li><a href={`https://wa.me/${info.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-dourado-400"><span className="rounded-full bg-white/10 p-3"><WhatsAppIcon className="h-5 w-5" /></span>WhatsApp</a></li>
              <li><a href={`mailto:${info.email}`} className="flex items-center gap-3 break-all hover:text-dourado-400"><span className="rounded-full bg-white/10 p-3"><Icon name="mail" /></span>{info.email}</a></li>
              <li className="flex items-center gap-3"><span className="rounded-full bg-white/10 p-3"><Icon name="clock" /></span>Check-in {info.checkIn} · Check-out {info.checkOut}</li>
            </ul>
          </div>

          <form onSubmit={enviar} className="space-y-4 bg-white/5 p-8 sm:p-12">
            <input required className="input text-folha-950" placeholder="Nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
            <input required type="email" className="input text-folha-950" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <textarea required className="input min-h-36 text-folha-950" placeholder="A sua mensagem" value={form.mensagem} onChange={(e) => setForm({ ...form, mensagem: e.target.value })} />
            <button className="btn-primary w-full">Enviar mensagem</button>
          </form>
        </div>
      </div>
    </section>
  );
}
