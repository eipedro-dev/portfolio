"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { whatsappUrl } from "@/src/lib/site";

const SERVICES = [
  "Landing Page",
  "Site Institucional",
  "E-commerce",
  "Branding",
  "Projeto Personalizado",
  "Ainda não sei",
];

const PRAZOS = ["Urgente", "1-2 semanas", "1 mês", "Sem pressa"];

const STEPS = ["Serviço", "Detalhes", "Contato"];

function IconForm() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <line x1="10" y1="9" x2="8" y2="9" />
    </svg>
  );
}

const inputClass =
  "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none transition-colors focus:border-gray-900";

export default function ProjectFormModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);

  const [service, setService] = useState("");
  const [objetivo, setObjetivo] = useState("");
  const [prazo, setPrazo] = useState("1-2 semanas");
  const [extra, setExtra] = useState("");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [whats, setWhats] = useState("");
  const [errors, setErrors] = useState<{ nome?: boolean; email?: boolean }>({});

  const dialogRef = useRef<HTMLDivElement>(null);

  // Bloqueia scroll do body + fecha no Esc
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function reset() {
    setStep(1);
    setSent(false);
    setSending(false);
    setSendError(false);
    setService("");
    setObjetivo("");
    setPrazo("1-2 semanas");
    setExtra("");
    setNome("");
    setEmail("");
    setWhats("");
    setErrors({});
  }

  function close() {
    setOpen(false);
    // pequeno atraso pra não "piscar" o reset durante o fade
    setTimeout(reset, 200);
  }

  function next() {
    setStep((s) => Math.min(s + 1, 3));
  }

  function back() {
    setStep((s) => Math.max(s - 1, 1));
  }

  // Mensagem do WhatsApp usada como fallback caso o e-mail falhe.
  function whatsappFallbackUrl() {
    const msg =
      `Olá, Pedro! Quero conversar sobre um projeto.\n\n` +
      `• Serviço: ${service || "Não especificado"}\n` +
      `• Objetivo: ${objetivo || "—"}\n` +
      `• Prazo: ${prazo}\n` +
      `• Observações: ${extra || "—"}\n\n` +
      `Nome: ${nome}\n` +
      `E-mail: ${email}` +
      (whats ? `\nWhatsApp: ${whats}` : "");
    return `${whatsappUrl.split("?")[0]}?text=${encodeURIComponent(msg)}`;
  }

  async function submit() {
    const nextErrors = {
      nome: nome.trim() === "",
      email: !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email),
    };
    setErrors(nextErrors);
    if (nextErrors.nome || nextErrors.email) return;

    setSending(true);
    setSendError(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          email,
          whats,
          service,
          objetivo,
          prazo,
          extra,
        }),
      });
      if (!res.ok) throw new Error("send failed");
      setSent(true);
    } catch {
      setSendError(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      {/* Trigger — linha "Formulário" idêntica às outras da lista */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex w-full items-center justify-between gap-4 border-b border-gray-200 px-4 py-5 text-left transition-colors duration-300 hover:bg-gray-100"
      >
        <div>
          <p className="text-[16px] font-semibold text-gray-900 transition-colors duration-300 group-hover:text-[#F26522]">
            Formulário
          </p>
          <p className="mt-1 text-[14px] text-gray-500">
            Preencha e eu entro em contato
          </p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-900 transition-colors duration-300 group-hover:border-[#F26522] group-hover:bg-[#F26522] group-hover:text-white">
          <IconForm />
        </span>
      </button>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Conte sobre seu projeto"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={close}
          />

          {/* Card */}
          <div
            ref={dialogRef}
            className="relative z-10 max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Fechar"
              className="absolute right-5 top-5 text-gray-400 transition-colors hover:text-gray-900"
            >
              <X size={22} aria-hidden="true" />
            </button>

            {sent ? (
              // Sucesso
              <div className="py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F26522]/10 text-[#F26522]">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="mt-6 text-[22px] font-semibold text-gray-900">
                  Recebido!
                </h3>
                <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-gray-500">
                  Suas respostas chegaram até mim. Vou analisar e te respondo em
                  breve.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-gray-900 px-7 py-3 text-[14px] font-medium text-white"
                >
                  Fechar
                </button>
              </div>
            ) : (
              <>
                {/* Header */}
                <h2 className="text-[22px] font-semibold tracking-tight text-gray-900 sm:text-[24px]">
                  Conte sobre seu projeto
                </h2>
                <p className="mt-2 text-[14px] text-gray-500">
                  Preencha as etapas abaixo e eu entro em contato.
                </p>

                {/* Progress */}
                <div className="relative mt-6 h-[2px] w-full bg-gray-200">
                  <div
                    className="absolute left-0 top-0 h-full bg-gray-900 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.1,1)]"
                    style={{ width: `${(step / STEPS.length) * 100}%` }}
                  />
                </div>
                <div className="mt-3 flex gap-6">
                  {STEPS.map((label, i) => (
                    <span
                      key={label}
                      className={`text-[12px] font-semibold uppercase tracking-wide ${
                        step >= i + 1 ? "text-gray-900" : "text-gray-300"
                      }`}
                    >
                      {i + 1}. {label}
                    </span>
                  ))}
                </div>

                {/* Step content */}
                <div className="mt-8">
                  {step === 1 && (
                    <>
                      <h3 className="text-[17px] font-semibold text-gray-900">
                        Que tipo de projeto você precisa?
                      </h3>
                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {SERVICES.map((option) => {
                          const active = service === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setService(option)}
                              className={`rounded-xl border px-4 py-4 text-[15px] transition-colors duration-200 ${
                                active
                                  ? "border-gray-900 bg-gray-900 text-white"
                                  : "border-gray-200 text-gray-900 hover:border-gray-400"
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <h3 className="text-[17px] font-semibold text-gray-900">
                        Conte mais sobre o projeto
                      </h3>

                      <label className="mt-5 block">
                        <span className="text-[15px] font-medium text-gray-900">
                          Qual o objetivo principal?
                        </span>
                        <input
                          type="text"
                          value={objetivo}
                          onChange={(e) => setObjetivo(e.target.value)}
                          placeholder="Ex: Gerar mais leads, vender online, reposicionar marca..."
                          className={inputClass}
                        />
                      </label>

                      <div className="mt-6">
                        <span className="text-[15px] font-medium text-gray-900">
                          Tem prazo ou urgência?
                        </span>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {PRAZOS.map((option) => {
                            const active = prazo === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setPrazo(option)}
                                className={`rounded-xl border px-4 py-2.5 text-[14px] transition-colors duration-200 ${
                                  active
                                    ? "border-gray-900 text-gray-900"
                                    : "border-gray-200 text-gray-500 hover:border-gray-400"
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <label className="mt-6 block">
                        <span className="text-[15px] font-medium text-gray-900">
                          Algo mais que queira dizer?{" "}
                          <span className="text-gray-400">(opcional)</span>
                        </span>
                        <textarea
                          value={extra}
                          onChange={(e) => setExtra(e.target.value)}
                          rows={4}
                          placeholder="Referências, detalhes, contexto..."
                          className={`${inputClass} resize-none`}
                        />
                      </label>
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <h3 className="text-[17px] font-semibold text-gray-900">
                        Como posso te encontrar?
                      </h3>

                      <label className="mt-5 block">
                        <span className="text-[15px] font-medium text-gray-900">
                          Nome
                        </span>
                        <input
                          type="text"
                          value={nome}
                          onChange={(e) => setNome(e.target.value)}
                          placeholder="Seu nome"
                          className={`${inputClass} ${
                            errors.nome ? "border-red-500" : ""
                          }`}
                        />
                      </label>

                      <label className="mt-5 block">
                        <span className="text-[15px] font-medium text-gray-900">
                          E-mail
                        </span>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="seu@email.com"
                          className={`${inputClass} ${
                            errors.email ? "border-red-500" : ""
                          }`}
                        />
                      </label>

                      <label className="mt-5 block">
                        <span className="text-[15px] font-medium text-gray-900">
                          WhatsApp{" "}
                          <span className="text-gray-400">(opcional)</span>
                        </span>
                        <input
                          type="tel"
                          value={whats}
                          onChange={(e) => setWhats(e.target.value)}
                          placeholder="(00) 00000-0000"
                          className={inputClass}
                        />
                      </label>
                    </>
                  )}
                </div>

                {/* Footer */}
                <div className="mt-8 flex items-center justify-between border-t border-gray-200 pt-6">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={back}
                      className="group inline-flex items-center gap-2 text-[14px] font-medium text-gray-600 transition-colors hover:text-gray-900"
                    >
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="rotate-180 transition-transform group-hover:-translate-x-1"
                      />
                      Voltar
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={next}
                      className="group inline-flex items-center gap-2 rounded-full bg-gray-900 px-7 py-3 text-[14px] font-medium text-white"
                    >
                      Próximo
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={submit}
                      disabled={sending}
                      className="group inline-flex items-center gap-2 rounded-full bg-gray-900 px-7 py-3 text-[14px] font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {sending ? "Enviando..." : "Enviar"}
                      {sending ? (
                        <svg
                          className="animate-spin"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle
                            cx="12"
                            cy="12"
                            r="9"
                            stroke="currentColor"
                            strokeOpacity="0.3"
                            strokeWidth="3"
                          />
                          <path
                            d="M21 12a9 9 0 0 0-9-9"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        </svg>
                      ) : (
                        <ArrowRight
                          size={16}
                          aria-hidden="true"
                          className="transition-transform group-hover:translate-x-1"
                        />
                      )}
                    </button>
                  )}
                </div>

                {sendError && (
                  <p className="mt-4 text-right text-[13px] text-red-600">
                    Não consegui enviar agora.{" "}
                    <a
                      href={whatsappFallbackUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline"
                    >
                      Falar no WhatsApp
                    </a>
                    .
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
