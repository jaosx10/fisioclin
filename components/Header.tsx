"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { openBooking } from "./BookingDialog";
import { WaIcon } from "./Icons";

const LINKS = [
  ["#tratamentos", "Tratamentos"],
  ["#resultados", "Resultados"],
  ["#doutora", "A doutora"],
  ["#contato", "Horários e endereço"],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="wrap header-row">
        <a href="#inicio" className="brand" aria-label="Fisioclin, voltar ao início">
          <Image src="/img/logo-horizontal.webp" alt="Fisioclin" width={720} height={120} priority />
        </a>
        <nav id="menu" className="nav" aria-label="Principal">
          <ul>
            {LINKS.map(([href, label]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn-wa nav-cta"
            onClick={() => {
              setOpen(false);
              openBooking();
            }}
          >
            <WaIcon size={16} /> Agendar
          </button>
        </nav>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
          <span className="bars" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
