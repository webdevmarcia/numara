import { motion } from "framer-motion";
import Folha from "./Folha";

export default function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function Titulo({ eyebrow, titulo, texto, centro = true }) {
  return (
    <Reveal className={`mb-12 max-w-2xl ${centro ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-4xl font-medium text-folha-900 sm:text-5xl">{titulo}</h2>
      <div className={`mt-5 flex items-center gap-3 text-dourado-400 ${centro ? "justify-center" : ""}`} aria-hidden="true">
        <span className="h-px w-14 bg-current" />
        <Folha className="h-5 w-5" />
        <span className="h-px w-14 bg-current" />
      </div>
      {texto && <p className="mt-4 text-lg text-folha-950/65">{texto}</p>}
    </Reveal>
  );
}
