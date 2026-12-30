import { WhatsAppIcon } from "./Icon";
import { info } from "../data/site";

export default function WhatsAppButton() {
  const msg = encodeURIComponent(`Olá! Gostaria de saber a disponibilidade do ${info.nome}.`);
  return (
    <a
      href={`https://wa.me/${info.whatsapp}?text=${msg}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar connosco por WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg shadow-black/20 transition hover:scale-105"
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-40 group-hover:pr-1 sm:inline">
        Fale connosco
      </span>
    </a>
  );
}
