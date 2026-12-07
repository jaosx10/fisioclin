"use client";
import { useEffect, useRef, useState } from "react";
import { CASES } from "@/lib/clinic";

export default function BeforeAfter() {
  const [idx, setIdx] = useState(0);
  const [pos, setPos] = useState(50);
  const [hinting, setHinting] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const hinted = useRef(false);
  const c = CASES[idx];

  // Um único movimento de apresentação: na primeira vez que o comparador aparece,
  // o divisor desliza para mostrar que pode ser arrastado.
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hinted.current) return;
        hinted.current = true;
        setHinting(true);
        const steps = [22, 78, 50];
        steps.forEach((v, i) => setTimeout(() => setPos(v), 350 + i * 650));
        setTimeout(() => setHinting(false), 350 + steps.length * 650);
        io.disconnect();
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="ba">
      <div className="ba-tabs" role="tablist" aria-label="Casos de antes e depois">
        {CASES.map((k, i) => (
          <button
            key={k.id}
            role="tab"
            aria-selected={i === idx}
            aria-controls="ba-stage"
            className="ba-tab"
            onClick={() => {
              setIdx(i);
              setPos(50);
            }}
          >
            <span className="ba-tab-title">{k.title}</span>
            <span className="ba-tab-service">{k.service}</span>
          </button>
        ))}
      </div>

      <div
        id="ba-stage"
        ref={stage}
        className={`ba-stage ${hinting ? "is-hinting" : ""}`}
        style={{ ["--pos" as string]: `${pos}%` }}
        role="tabpanel"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="ba-img ba-after" src={c.after} alt={`Depois: ${c.alt} após o tratamento`} />
        <div className="ba-before" aria-hidden="false">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ba-img" src={c.before} alt={`Antes: ${c.alt}`} />
        </div>
        <span className="ba-label ba-label-before" aria-hidden="true">Antes</span>
        <span className="ba-label ba-label-after" aria-hidden="true">Depois</span>
        <div className="ba-handle" aria-hidden="true">
          <span className="ba-knob">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
          </span>
        </div>
        <input
          className="ba-range"
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Comparar antes e depois: ${c.title}`}
          aria-valuetext={`${Math.round(pos)}% mostrando o antes`}
        />
      </div>
      <p className="ba-caption"><strong>{c.title}</strong> {c.service}</p>
      <p className="ba-note">
        Arraste o divisor para comparar. Fotos reais de pacientes da Fisioclin. Os resultados variam de pessoa para pessoa.
      </p>
    </div>
  );
}
