"use client";
import { useRef, useState } from "react";
import { CATEGORIES, ALL_SERVICES, telHref } from "@/lib/clinic";
import { CheckIcon, PhoneIcon } from "./Icons";
import BookingButton from "./BookingButton";

export default function Services() {
  const [cat, setCat] = useState(CATEGORIES[0].id);
  const [svcId, setSvcId] = useState(CATEGORIES[0].services[0].id);
  const detailRef = useRef<HTMLElement>(null);
  const category = CATEGORIES.find((c) => c.id === cat)!;
  const svc = ALL_SERVICES.find((s) => s.id === svcId)!;

  const pickCat = (id: string) => {
    setCat(id);
    setSvcId(CATEGORIES.find((c) => c.id === id)!.services[0].id);
  };

  return (
    <div className="explorer">
      <div className="explorer-index">
        <div className="cat-tabs" role="tablist" aria-label="Categorias de tratamento">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={cat === c.id}
              aria-controls="svc-list"
              className="chip"
              onClick={() => pickCat(c.id)}
            >
              {c.name}
              <span className="chip-count">{c.services.length}</span>
            </button>
          ))}
        </div>
        <ul id="svc-list" className="svc-list" role="tabpanel" aria-labelledby={`tab-${cat}`}>
          {category.services.map((s) => (
            <li key={s.id}>
              <button
                className="svc-item"
                aria-pressed={svcId === s.id}
                aria-controls="svc-detail"
                onClick={() => {
                  setSvcId(s.id);
                  // No celular o painel fica abaixo da lista: leva a pessoa até ele.
                  if (window.matchMedia("(max-width: 920px)").matches) {
                    requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
                  }
                }}
              >
                <span className="svc-name">{s.name}</span>
                <span className="svc-summary">{s.summary}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="svc-more">
          Não encontrou o que procura? A Fisioclin realiza outros procedimentos de estética e saúde.
          Pergunte pelo WhatsApp.
        </p>
      </div>

      <article ref={detailRef} id="svc-detail" className="svc-detail" aria-live="polite" key={svc.id}>
        <h3>{svc.name}</h3>
        <p className="svc-detail-summary">{svc.summary}</p>
        <h4>O que você ganha</h4>
        <ul className="benefits">
          {svc.benefits.map((b) => (
            <li key={b}>
              <span className="tick"><CheckIcon /></span>
              {b}
            </li>
          ))}
        </ul>
        <h4>Indicado para</h4>
        <p>{svc.forWho}</p>
        <div className="detail-actions">
          <BookingButton service={svc.name}>Agendar este tratamento</BookingButton>
          <a className="btn btn-ghost" href={telHref}>
            <PhoneIcon size={16} /> Ligar
          </a>
        </div>
      </article>
    </div>
  );
}
