"use client";
import { useEffect, useState } from "react";
import type { Schedule } from "@/lib/clinic";
import { formatDate, formatSlots, upcomingHolidays } from "@/lib/hours";

// Faixa no topo: aviso escrito no painel ou feriado nos próximos 7 dias.
export default function NoticeBar({ schedule, notice }: { schedule: Schedule; notice: string }) {
  const [text, setText] = useState(notice);
  useEffect(() => {
    if (notice) return;
    const next = upcomingHolidays(schedule, 7)[0];
    if (next) {
      const hours = next.slots.length ? `atendimento das ${formatSlots(next.slots)}` : "clínica fechada";
      setText(`${next.name}, ${formatDate(next.date)}: ${hours}.`);
    }
  }, [schedule, notice]);
  if (!text) return null;
  return (
    <div className="notice" role="status">
      <a href="#contato">{text}</a>
    </div>
  );
}
