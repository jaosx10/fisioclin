"use client";
import { useEffect, useRef, useState } from "react";
import Booking from "./Booking";
import { WaIcon } from "./Icons";

export const OPEN_EVENT = "fisioclin:open-booking";

export function openBooking(service?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { service } }));
}

// Janela com o montador de mensagem, aberta de qualquer botão "Agendar pelo WhatsApp".
export default function BookingDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [initial, setInitial] = useState<string[]>([]);
  const [key, setKey] = useState(0);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const service = (e as CustomEvent).detail?.service as string | undefined;
      setInitial(service ? [service] : []);
      setKey((k) => k + 1);
      ref.current?.showModal();
      document.documentElement.classList.add("no-scroll");
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const close = () => ref.current?.close();

  return (
    <>
      <dialog
        ref={ref}
        className="booking-dialog"
        aria-labelledby="dlg-title"
        onClose={() => document.documentElement.classList.remove("no-scroll")}
        onClick={(e) => e.target === ref.current && close()}
      >
        <div className="dialog-inner">
          <header className="dialog-head">
            <h2 id="dlg-title">Agendar pelo WhatsApp</h2>
            <button className="dialog-close" onClick={close}>
              <span className="sr-only">Fechar</span>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </header>
          <Booking key={key} initial={initial} idPrefix="dlg" compact />
        </div>
      </dialog>
      <button className="wa-fab" onClick={() => openBooking()}>
        <WaIcon size={26} />
        <span className="wa-fab-label">Agendar pelo WhatsApp</span>
      </button>
    </>
  );
}
