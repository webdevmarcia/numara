import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Calendario from "../components/Calendario";
import Icon, { WhatsAppIcon } from "../components/Icon";
import { Titulo } from "../components/Reveal";
import SmartImage from "../components/SmartImage";
import { useBooking } from "../context/BookingContext";
import { info, pagamentos, quartos } from "../data/site";
import { calcularPreco, euros, formatarData, intervaloLivre } from "../lib/datas";

const PASSOS = ["Datas e quarto", "Os seus dados", "Pagamento", "Confirmação"];
const PAISES = ["Portugal", "Brasil", "Espanha", "França", "Reino Unido", "Alemanha", "Itália", "Países Baixos", "Estados Unidos", "Outro"];

function Passos({ atual }) {
  return (
    <ol className="mb-10 flex items-center justify-center gap-2 sm:gap-4">
      {PASSOS.map((p, i) => (
        <li key={p} className="flex items-center gap-2 sm:gap-4">
          <span className={`flex items-center gap-2 text-sm font-medium ${i <= atual ? "text-folha-900" : "text-folha-950/40"}`}>
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${i < atual ? "bg-folha-700 text-white" : i === atual ? "bg-folha-900 text-white" : "bg-creme-200"}`}>
              {i < atual ? <Icon name="check" className="h-4 w-4" strokeWidth={2.5} /> : i + 1}
            </span>
            <span className="hidden md:inline">{p}</span>
          </span>
          {i < PASSOS.length - 1 && <span className={`h-px w-6 sm:w-12 ${i < atual ? "bg-folha-700" : "bg-creme-200"}`} />}
        </li>
      ))}
    </ol>
  );
}

function Resumo({ quarto, reserva, preco, children }) {
  return (
    <aside className="h-fit forma-cartao border border-creme-200 bg-white p-6 lg:sticky lg:top-24">
      <h3 className="text-2xl font-semibold text-folha-900">Resumo da reserva</h3>
      {quarto ? (
        <div className="mt-4 flex gap-4">
          <SmartImage src={quarto.fotos[0]} alt={quarto.nome} className="h-20 w-24 shrink-0 rounded-xl" />
          <div>
            <p className="font-semibold">{quarto.nome}</p>
            <p className="text-sm text-folha-950/60">{reserva.adultos} adulto(s){reserva.criancas > 0 && `, ${reserva.criancas} criança(s)`}</p>
          </div>
        </div>
      ) : (
        <p className="mt-4 text-sm text-folha-950/60">Escolha um quarto para ver o preço.</p>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-creme-50 p-4 text-sm">
        <div>
          <p className="text-xs uppercase tracking-wider text-folha-950/50">Check-in</p>
          <p className="font-medium">{reserva.checkIn ? formatarData(reserva.checkIn) : "—"}</p>
          <p className="text-xs text-folha-950/50">{info.checkIn}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-folha-950/50">Check-out</p>
          <p className="font-medium">{reserva.checkOut ? formatarData(reserva.checkOut) : "—"}</p>
          <p className="text-xs text-folha-950/50">{info.checkOut}</p>
        </div>
      </div>

      {quarto && preco.n > 0 && preco.total == null && (
        <p className="mt-5 text-sm text-folha-950/70">
          <strong className="block text-base text-folha-900">Preço sob consulta</strong>
          {preco.n} {preco.n === 1 ? "noite" : "noites"} — respondemos ao seu pedido com o valor total.
        </p>
      )}
      {quarto && preco.n > 0 && preco.total != null && (
        <dl className="mt-5 space-y-2 text-sm">
          <div className="flex justify-between"><dt>{euros(quarto.preco)} × {preco.n} {preco.n === 1 ? "noite" : "noites"}</dt><dd>{euros(preco.alojamento)}</dd></div>
          <div className="flex justify-between"><dt>Taxa de limpeza</dt><dd>{euros(preco.limpeza)}</dd></div>
          <div className="flex justify-between"><dt>Taxa turística municipal</dt><dd>{euros(preco.taxaTuristica)}</dd></div>
          <div className="flex justify-between border-t border-creme-200 pt-3 text-lg font-bold text-folha-900"><dt>Total</dt><dd>{euros(preco.total)}</dd></div>
          <div className="flex justify-between text-folha-950/60"><dt>Sinal a pagar agora ({pagamentos.sinalPercentagem}%)</dt><dd>{euros(preco.sinal)}</dd></div>
        </dl>
      )}

      {children}

      <ul className="mt-6 space-y-2 border-t border-creme-100 pt-5 text-sm text-folha-950/70">
        <li className="flex gap-2"><Icon name="shield" className="h-4 w-4 text-folha-700" /> Pagamento seguro e encriptado</li>
        <li className="flex gap-2"><Icon name="clock" className="h-4 w-4 text-folha-700" /> Condições de cancelamento antes de pagar</li>
        <li className="flex gap-2"><Icon name="tag" className="h-4 w-4 text-folha-700" /> Melhor preço — sem comissões</li>
      </ul>
    </aside>
  );
}

function Campo({ label, erro, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {erro && <span className="mt-1 block text-xs text-red-700">{erro}</span>}
    </label>
  );
}

function Contador({ label, valor, min, max, onChange }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-creme-200 bg-white px-4 py-2.5">
      <span className="text-sm font-medium">{label}</span>
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => onChange(valor - 1)} disabled={valor <= min} aria-label={`Menos ${label}`} className="h-8 w-8 rounded-full border border-creme-200 disabled:opacity-30">−</button>
        <span className="w-4 text-center font-semibold">{valor}</span>
        <button type="button" onClick={() => onChange(valor + 1)} disabled={valor >= max} aria-label={`Mais ${label}`} className="h-8 w-8 rounded-full border border-creme-200 disabled:opacity-30">+</button>
      </div>
    </div>
  );
}

const gerarReferencia = () => `NUM-${Date.now().toString(36).slice(-5).toUpperCase()}`;

export default function Reserva() {
  const { reserva, atualizar } = useBooking();
  const [passo, setPasso] = useState(0);
  const [dados, setDados] = useState({ nome: "", apelido: "", email: "", telefone: "", pais: "Portugal", chegada: "", pedidos: "", aceito: false });
  const [erros, setErros] = useState({});
  const [metodo, setMetodo] = useState("cartao");
  const [referencia, setReferencia] = useState("");

  const quarto = quartos.find((q) => q.id === reserva.quartoId);
  const preco = useMemo(
    () => (quarto ? calcularPreco(quarto, reserva.checkIn, reserva.checkOut, reserva.adultos) : { n: 0 }),
    [quarto, reserva.checkIn, reserva.checkOut, reserva.adultos],
  );
  const hospedes = reserva.adultos + reserva.criancas;
  const datasOk = reserva.checkIn && reserva.checkOut;
  const quartoOk = quarto && datasOk && intervaloLivre(quarto.id, reserva.checkIn, reserva.checkOut) && hospedes <= quarto.capacidade;

  const irPara = (p) => {
    setPasso(p);
    document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth" });
  };

  const validarDados = () => {
    const e = {};
    if (!dados.nome.trim()) e.nome = "Indique o nome.";
    if (!dados.apelido.trim()) e.apelido = "Indique o apelido.";
    if (!/^\S+@\S+\.\S+$/.test(dados.email)) e.email = "Email inválido.";
    if (dados.telefone.replace(/\D/g, "").length < 9) e.telefone = "Telefone inválido.";
    if (!dados.aceito) e.aceito = "É necessário aceitar as políticas.";
    setErros(e);
    if (!Object.keys(e).length) irPara(2);
  };

  const mensagem = (ref) =>
    [
      `Pedido de reserva ${ref} — ${info.nome}`,
      `Quarto: ${quarto?.nome}`,
      `Check-in: ${formatarData(reserva.checkIn, true)}`,
      `Check-out: ${formatarData(reserva.checkOut, true)}`,
      `Hóspedes: ${reserva.adultos} adulto(s), ${reserva.criancas} criança(s)`,
      preco.total != null && `Total: ${euros(preco.total)} (sinal ${euros(preco.sinal)})`,
      `Pagamento: ${pagamentos.metodos.find((m) => m.id === metodo)?.nome}`,
      `Nome: ${dados.nome} ${dados.apelido}`,
      `Email: ${dados.email}`,
      `Telefone: ${dados.telefone}`,
      `País: ${dados.pais}`,
      dados.chegada && `Hora prevista de chegada: ${dados.chegada}`,
      dados.pedidos && `Pedidos especiais: ${dados.pedidos}`,
    ].filter(Boolean).join("\n");

  const confirmar = () => {
    const ref = gerarReferencia();
    setReferencia(ref);
    if (metodo === "cartao" && pagamentos.stripePaymentLink && preco.total != null) {
      const url = new URL(pagamentos.stripePaymentLink);
      url.searchParams.set("client_reference_id", ref);
      url.searchParams.set("prefilled_email", dados.email);
      window.open(url, "_blank", "noopener");
    }
    irPara(3);
  };

  const novaReserva = () => {
    atualizar({ checkIn: "", checkOut: "", quartoId: "" });
    setReferencia("");
    irPara(0);
  };

  const anim = { initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -20 }, transition: { duration: 0.3 } };

  return (
    <section id="reservar" className="bg-creme-100 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Titulo eyebrow="Reserva direta" titulo="Reserve a sua estadia" texto="Escolha as datas, o quarto e conclua a reserva em poucos minutos." />
        <Passos atual={passo} />

        <div className={`grid gap-8 ${passo < 3 ? "lg:grid-cols-[1fr_380px]" : ""}`}>
          <AnimatePresence mode="wait">
            {passo === 0 && (
              <motion.div key="p0" {...anim} className="space-y-6">
                <div className="forma-cartao bg-white p-6 sm:p-8">
                  <h3 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-folha-900"><Icon name="calendar" /> Selecione as datas</h3>
                  <Calendario checkIn={reserva.checkIn} checkOut={reserva.checkOut} quartoId={reserva.quartoId} onChange={atualizar} />
                </div>

                <div className="forma-cartao bg-white p-6 sm:p-8">
                  <h3 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-folha-900"><Icon name="users" /> Hóspedes</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Contador label="Adultos" valor={reserva.adultos} min={1} max={4} onChange={(v) => atualizar({ adultos: v })} />
                    <Contador label="Crianças (0–12)" valor={reserva.criancas} min={0} max={3} onChange={(v) => atualizar({ criancas: v })} />
                  </div>
                </div>

                <div className="forma-cartao bg-white p-6 sm:p-8">
                  <h3 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-folha-900"><Icon name="bed" /> Escolha o quarto</h3>
                  <div className="space-y-3">
                    {quartos.map((q) => {
                      const livre = !datasOk || intervaloLivre(q.id, reserva.checkIn, reserva.checkOut);
                      const cabe = hospedes <= q.capacidade;
                      const ativo = reserva.quartoId === q.id;
                      return (
                        <button key={q.id} type="button" disabled={!livre || !cabe} onClick={() => atualizar({ quartoId: q.id })}
                          className={`flex w-full items-center gap-4 rounded-2xl border-2 p-3 text-left transition disabled:cursor-not-allowed disabled:opacity-50 ${ativo ? "border-folha-900 bg-folha-50" : "border-creme-200 hover:border-folha-700/40"}`}>
                          <SmartImage src={q.fotos[0]} alt={q.nome} className="h-16 w-20 shrink-0 rounded-xl" />
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold">{q.nome}</p>
                            <p className="text-xs text-folha-950/60">Até {q.capacidade} {q.capacidade === 1 ? "pessoa" : "pessoas"} · {q.area && `${q.area} m² · `}{q.camas}</p>
                            {!livre && <p className="text-xs font-medium text-red-700">Indisponível nas datas escolhidas</p>}
                            {livre && !cabe && <p className="text-xs font-medium text-red-700">Só para {q.capacidade} {q.capacidade === 1 ? "hóspede" : "hóspedes"} — ajuste o número acima</p>}
                          </div>
                          <div className="text-right">
                            {q.preco == null ? (
                              <p className="text-xs text-folha-950/60">Sob consulta</p>
                            ) : (
                              <>
                                <p className="font-bold text-folha-900">{euros(q.preco)}</p>
                                <p className="text-xs text-folha-950/50">/noite</p>
                              </>
                            )}
                          </div>
                          <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${ativo ? "border-folha-900 bg-folha-900 text-white" : "border-creme-200"}`}>
                            {ativo && <Icon name="check" className="h-3 w-3" strokeWidth={3} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {passo === 1 && (
              <motion.div key="p1" {...anim} className="forma-cartao bg-white p-6 sm:p-8">
                <h3 className="mb-6 text-2xl font-semibold text-folha-900">Os seus dados</h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Campo label="Nome *" erro={erros.nome}>
                    <input className="input" autoComplete="given-name" value={dados.nome} onChange={(e) => setDados({ ...dados, nome: e.target.value })} />
                  </Campo>
                  <Campo label="Apelido *" erro={erros.apelido}>
                    <input className="input" autoComplete="family-name" value={dados.apelido} onChange={(e) => setDados({ ...dados, apelido: e.target.value })} />
                  </Campo>
                  <Campo label="Email *" erro={erros.email}>
                    <input className="input" type="email" autoComplete="email" value={dados.email} onChange={(e) => setDados({ ...dados, email: e.target.value })} />
                  </Campo>
                  <Campo label="Telemóvel *" erro={erros.telefone}>
                    <input className="input" type="tel" autoComplete="tel" placeholder="+351 9xx xxx xxx" value={dados.telefone} onChange={(e) => setDados({ ...dados, telefone: e.target.value })} />
                  </Campo>
                  <Campo label="País">
                    <select className="input" value={dados.pais} onChange={(e) => setDados({ ...dados, pais: e.target.value })}>
                      {PAISES.map((p) => <option key={p}>{p}</option>)}
                    </select>
                  </Campo>
                  <Campo label="Hora prevista de chegada">
                    <select className="input" value={dados.chegada} onChange={(e) => setDados({ ...dados, chegada: e.target.value })}>
                      <option value="">Ainda não sei</option>
                      {["14:00–15:00", "15:00–16:00", "16:00–17:00", "17:00–18:00", "18:00–19:00", "19:00–20:00", "Depois das 20:00 (a combinar)"].map((h) => <option key={h}>{h}</option>)}
                    </select>
                  </Campo>
                  <Campo label="Pedidos especiais (opcional)" className="sm:col-span-2">
                    <textarea className="input min-h-28" placeholder="Ex.: cama extra para criança, andar baixo, celebração especial…" value={dados.pedidos} onChange={(e) => setDados({ ...dados, pedidos: e.target.value })} />
                  </Campo>
                </div>
                <label className="mt-6 flex items-start gap-3 text-sm">
                  <input type="checkbox" className="mt-0.5 h-4 w-4 accent-folha-900" checked={dados.aceito} onChange={(e) => setDados({ ...dados, aceito: e.target.checked })} />
                  <span>
                    Li e aceito as <a href="#informacoes" className="font-medium text-folha-700 underline">políticas do alojamento e de cancelamento</a> e o tratamento dos meus dados para efeitos da reserva.
                    {erros.aceito && <span className="block text-xs text-red-700">{erros.aceito}</span>}
                  </span>
                </label>
                <div className="mt-8 flex justify-between gap-4">
                  <button onClick={() => irPara(0)} className="btn-outline text-folha-900">Voltar</button>
                  <button onClick={validarDados} className="btn-primary">Continuar para pagamento</button>
                </div>
              </motion.div>
            )}

            {passo === 2 && (
              <motion.div key="p2" {...anim} className="forma-cartao bg-white p-6 sm:p-8">
                <h3 className="mb-2 text-2xl font-semibold text-folha-900">Pagamento</h3>
                <p className="mb-6 text-sm text-folha-950/60">
                  {preco.total == null
                    ? "Escolha como prefere pagar. Não paga nada agora: primeiro enviamos-lhe o valor total e as condições."
                    : `Para garantir a reserva é pago um sinal de ${pagamentos.sinalPercentagem}% (${euros(preco.sinal)}). O restante (${euros(preco.total - preco.sinal)}) é pago até ao check-in.`}
                </p>
                <div className="space-y-3" role="radiogroup" aria-label="Método de pagamento">
                  {pagamentos.metodos.map((m) => (
                    <label key={m.id} className={`flex cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 transition ${metodo === m.id ? "border-folha-900 bg-folha-50" : "border-creme-200 hover:border-folha-700/40"}`}>
                      <input type="radio" name="metodo" value={m.id} checked={metodo === m.id} onChange={() => setMetodo(m.id)} className="h-4 w-4 accent-folha-900" />
                      <span className="flex-1">
                        <span className="block font-semibold">{m.nome}</span>
                        <span className="block text-sm text-folha-950/60">{m.desc}</span>
                      </span>
                      <Icon name={m.id === "cartao" ? "card" : m.id === "mbway" ? "phone" : m.id === "local" ? "key" : "shield"} className="h-6 w-6 text-folha-700" />
                    </label>
                  ))}
                </div>

                {metodo === "cartao" && (
                  <p className="mt-5 flex gap-2 rounded-2xl bg-creme-50 p-4 text-sm text-folha-950/70">
                    <Icon name="shield" className="h-5 w-5 shrink-0 text-folha-700" />
                    {pagamentos.stripePaymentLink && preco.total != null
                      ? "Será redirecionado para a página de pagamento seguro do Stripe. Nunca guardamos os dados do seu cartão."
                      : "Enviaremos um link de pagamento seguro por email/WhatsApp após confirmarmos a disponibilidade. Nunca pedimos os dados do cartão neste site."}
                  </p>
                )}

                <div className="mt-8 flex justify-between gap-4">
                  <button onClick={() => irPara(1)} className="btn-outline text-folha-900">Voltar</button>
                  <button onClick={confirmar} className="btn-primary">
                    {preco.total == null ? "Confirmar pedido" : metodo === "cartao" && pagamentos.stripePaymentLink ? `Pagar ${euros(preco.sinal)}` : "Confirmar reserva"}
                  </button>
                </div>
              </motion.div>
            )}

            {passo === 3 && (
              <motion.div key="p3" {...anim} className="mx-auto w-full max-w-2xl forma-cartao bg-white p-8 text-center sm:p-12">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-folha-100 text-folha-700">
                  <Icon name="check" className="h-8 w-8" strokeWidth={2.5} />
                </span>
                <h3 className="mt-6 text-3xl font-semibold text-folha-900">Pedido de reserva registado!</h3>
                <p className="mt-2 text-folha-950/65">Referência <strong className="text-folha-900">{referencia}</strong></p>
                <p className="mt-4 text-folha-950/70">
                  Obrigado, {dados.nome}! Para concluir, envie-nos o pedido por WhatsApp ou email — confirmamos a disponibilidade
                  e enviamos as instruções de pagamento para <strong>{dados.email}</strong> no prazo máximo de 24 horas.
                </p>

                <div className="mt-6 rounded-2xl bg-creme-50 p-5 text-left text-sm">
                  <p><strong>{quarto?.nome}</strong></p>
                  <p className="mt-1">{formatarData(reserva.checkIn, true)} → {formatarData(reserva.checkOut, true)} ({preco.n} {preco.n === 1 ? "noite" : "noites"})</p>
                  <p className="mt-1">{preco.total == null ? "Preço sob consulta" : `Total ${euros(preco.total)} · Sinal ${euros(preco.sinal)}`}</p>
                </div>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <a href={`https://wa.me/${info.whatsapp}?text=${encodeURIComponent(mensagem(referencia))}`} target="_blank" rel="noreferrer"
                    className="btn-primary bg-[#25D366]! hover:bg-[#1ebe5b]!">
                    <WhatsAppIcon className="h-5 w-5" /> Enviar por WhatsApp
                  </a>
                  <a href={`mailto:${info.email}?subject=${encodeURIComponent(`Pedido de reserva ${referencia}`)}&body=${encodeURIComponent(mensagem(referencia))}`}
                    className="btn-outline text-folha-900">
                    <Icon name="mail" /> Enviar por email
                  </a>
                </div>
                <button onClick={novaReserva} className="mt-6 text-sm font-medium text-folha-700 underline">Fazer nova reserva</button>
              </motion.div>
            )}
          </AnimatePresence>

          {passo < 3 && (
            <Resumo quarto={quarto} reserva={reserva} preco={preco}>
              {passo === 0 && (
                <>
                  <button onClick={() => irPara(1)} disabled={!quartoOk} className="btn-primary mt-6 w-full">Continuar</button>
                  {!quartoOk && (
                    <p className="mt-2 text-center text-xs text-folha-950/55">
                      {!datasOk ? "Selecione as datas de entrada e saída." : !quarto ? "Escolha um quarto." : "O quarto escolhido não está disponível para estes critérios."}
                    </p>
                  )}
                </>
              )}
            </Resumo>
          )}
        </div>
      </div>
    </section>
  );
}
