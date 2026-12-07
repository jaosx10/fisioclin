"use client";
import { useMemo, useState } from "react";
import { CATEGORIES, CLINIC, telHref, waHref } from "@/lib/clinic";
import { PhoneIcon, WaIcon } from "./Icons";

const PERIODS = [
  { id: "manha", label: "Manhã" },
  { id: "tarde", label: "Tarde" },
  { id: "qualquer", label: "Tanto faz" },
];
const GENERAL = "Avaliação geral";

export default function Booking({ initial = [], idPrefix = "b", compact = false }: { initial?: string[]; idPrefix?: string; compact?: boolean }) {
  const [picked, setPicked] = useState<string[]>(initial);
  const [period, setPeriod] = useState("qualquer");
  const [name, setName] = useState("");

  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  const message = useMemo(() => {
    const who = name.trim() ? `Olá! Meu nome é ${name.trim()}.` : "Olá!";
    const items = picked.map((x) => (x === GENERAL ? "uma avaliação geral" : x.charAt(0).toLowerCase() + x.slice(1)));
    const what =
      items.length === 0 ? "uma avaliação" : items.length === 1 ? items[0] : `${items.slice(0, -1).join(", ")} e ${items[items.length - 1]}`;
    const whenText =
      period === "qualquer" ? "no primeiro horário disponível" : `no período da ${PERIODS.find((p) => p.id === period)!.label.toLowerCase()}`;
    return `${who} Gostaria de agendar ${what} na Fisioclin, de preferência ${whenText}.`;
  }, [picked, period, name]);

  return (
    <div className={`booking ${compact ? "is-compact" : ""}`}>
      <div className="booking-steps">
        <fieldset className="step">
          <legend className="step-title"><span className="step-n">1</span> O que você quer tratar?</legend>
          <p className="step-hint">Escolha um ou mais. Na dúvida, marque avaliação geral.</p>
          <div className="pick-groups">
            <div className="pick-grid">
              <button type="button" className="pick pick-general" aria-pressed={picked.includes(GENERAL)} onClick={() => toggle(GENERAL)}>
                {GENERAL}
              </button>
            </div>
            {CATEGORIES.map((c) => (
              <div key={c.id} className="pick-group">
                <p className="pick-cat">{c.name}</p>
                <div className="pick-grid">
                  {c.services.map((s) => (
                    <button key={s.id} type="button" className="pick" aria-pressed={picked.includes(s.name)} onClick={() => toggle(s.name)}>
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </fieldset>
        <fieldset className="step">
          <legend className="step-title"><span className="step-n">2</span> Qual período fica melhor?</legend>
          <div className="period-row">
            {PERIODS.map((p) => (
              <label key={p.id} className="period">
                <input type="radio" name={`${idPrefix}-period`} value={p.id} checked={period === p.id} onChange={() => setPeriod(p.id)} />
                <span className="period-label">{p.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="step">
          <label className="step-title" htmlFor={`${idPrefix}-name`}><span className="step-n">3</span> Como podemos te chamar?</label>
          <input
            id={`${idPrefix}-name`}
            className="text-input"
            type="text"
            name="nome"
            autoComplete="given-name"
            placeholder="Seu nome (opcional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
      </div>

      <aside className="booking-summary" aria-label="Sua mensagem de agendamento">
        <p className="summary-title"><WaIcon size={16} /> Sua mensagem para a recepção</p>
        <blockquote className="bubble" aria-live="polite">{message}</blockquote>
        <a className="btn btn-wa btn-block btn-lg" href={waHref(message)} target="_blank" rel="noopener noreferrer">
          <WaIcon size={20} /> Enviar pelo WhatsApp
        </a>
        <a className="btn btn-ghost btn-block" href={telHref}>
          <PhoneIcon size={16} /> Prefiro ligar: {CLINIC.phoneDisplay}
        </a>
      </aside>
    </div>
  );
}
