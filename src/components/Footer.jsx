import Icon from "./Icon";
import { info, moradaCompleta } from "../data/site";

export default function Footer() {
  return (
    <footer className="border-t-4 border-dourado-400 bg-folha-950 text-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src="/logo.svg" alt={info.nome} width="1006" height="368" loading="lazy" className="h-auto w-56" />
          <p className="mt-5 text-sm leading-relaxed">{info.slogan}. Reserve diretamente connosco e garanta o melhor preço, sem comissões.</p>
        </div>

        <div>
          <p className="eyebrow mb-4 text-dourado-400!">Explorar</p>
          <ul className="space-y-2 text-sm">
            {[["#quartos", "Quartos"], ["#comodidades", "Comodidades"], ["#reservar", "Reservar"], ["#avaliacoes", "Avaliações"], ["#localizacao", "Localização"], ["#informacoes", "Políticas e FAQ"]].map(([h, l]) => (
              <li key={h}><a href={h} className="transition hover:text-dourado-300">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-dourado-400!">Contactos</p>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><Icon name="pin" className="h-4 w-4 shrink-0 translate-y-0.5" />{moradaCompleta}</li>
            <li><a href={`tel:${info.telefone.replace(/\s/g, "")}`} className="flex gap-2 hover:text-dourado-300"><Icon name="phone" className="h-4 w-4" />{info.telefone}</a></li>
            <li><a href={`mailto:${info.email}`} className="flex gap-2 break-all hover:text-dourado-300"><Icon name="mail" className="h-4 w-4 shrink-0" />{info.email}</a></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-dourado-400!">Siga-nos</p>
          <div className="flex gap-3 text-sm">
            <a href={info.instagram} target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-4 py-2 hover:border-dourado-400 hover:text-dourado-300">Instagram</a>
            <a href={info.facebook} target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-4 py-2 hover:border-dourado-400 hover:text-dourado-300">Facebook</a>
          </div>
          <p className="mt-6 text-xs">Pagamentos seguros</p>
          <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-semibold">
            {["VISA", "Mastercard", "MB WAY", "Multibanco"].map((m) => (
              <span key={m} className="rounded bg-white/10 px-2 py-1 text-white/80">{m}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {info.nome}. Todos os direitos reservados. · {info.registoAL}</p>
          <div className="flex flex-wrap gap-4">
            <a href="https://www.livroreclamacoes.pt" target="_blank" rel="noreferrer" className="hover:text-dourado-300">Livro de Reclamações</a>
            <a href="#informacoes" className="hover:text-dourado-300">Política de cancelamento</a>
            <a href="#contactos" className="hover:text-dourado-300">Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
