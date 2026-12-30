import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "./Icon";
import { info } from "../data/site";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#quartos", label: "Quartos" },
  { href: "#avaliacoes", label: "Avaliações" },
  { href: "#localizacao", label: "Localização" },
  { href: "#informacoes", label: "Informações" },
  { href: "#contactos", label: "Contactos" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
  }, [aberto]);

  const linkDesktop = (l) => (
    <li key={l.href}>
      <a href={l.href} className="relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-dourado-500 after:transition hover:after:scale-x-100">
        {l.label}
      </a>
    </li>
  );

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b bg-creme-50/95 text-folha-900 backdrop-blur transition-colors duration-300 ${scrolled || aberto ? "border-creme-200" : "border-transparent"}`}>
      <nav className="mx-auto grid h-20 max-w-7xl grid-cols-[auto_1fr] items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr]">
        <ul className="hidden items-center gap-7 text-sm font-medium lg:flex">{links.slice(0, 3).map(linkDesktop)}</ul>

        <a href="#inicio" onClick={() => setAberto(false)}>
          <img src="/logo.svg" alt={info.nome} width="1006" height="368" className="h-12 w-auto sm:h-14" />
        </a>

        <div className="flex items-center justify-end gap-2 lg:gap-7">
          <ul className="hidden items-center gap-7 text-sm font-medium lg:flex">{links.slice(3).map(linkDesktop)}</ul>
          <a href="#reservar" onClick={() => setAberto(false)} className="btn-primary px-5! py-2.5! text-sm">Reservar</a>
          <button onClick={() => setAberto((a) => !a)} aria-label="Menu" aria-expanded={aberto} className="p-2 lg:hidden">
            <Icon name={aberto ? "x" : "menu"} className="h-6 w-6" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {aberto && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="h-[calc(100dvh-5rem)] space-y-1 overflow-y-auto border-t border-creme-200 bg-creme-50 px-6 py-6 lg:hidden"
          >
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setAberto(false)} className="block border-b border-creme-100 py-4 font-serif text-2xl text-folha-900">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`tel:${info.telefone.replace(/\s/g, "")}`} className="flex items-center gap-2 py-5 font-medium">
                <Icon name="phone" className="h-4 w-4 text-dourado-600" /> {info.telefone}
              </a>
            </li>
            <li>
              <a href="#reservar" onClick={() => setAberto(false)} className="btn-primary w-full">Reservar agora</a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
