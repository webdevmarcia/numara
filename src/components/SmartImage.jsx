import { useState } from "react";
import Folha from "./Folha";

// Mostra a imagem; se ainda não existir em /public, mostra um fundo com a folha do logótipo
export default function SmartImage({ src, alt, className = "", ...props }) {
  const [erro, setErro] = useState(false);

  if (erro || !src) {
    return (
      <div role="img" aria-label={alt}
        className={`flex items-center justify-center bg-linear-to-br from-folha-700 via-folha-800 to-folha-950 text-dourado-400/60 ${className}`}>
        <Folha className="h-1/4 max-h-24 min-h-6 w-1/4" />
      </div>
    );
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setErro(true)} className={`object-cover ${className}`} {...props} />;
}
