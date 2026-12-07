"use client";
import { useEffect, useState } from "react";
import { openStatus } from "@/lib/hours";
import type { Schedule } from "@/lib/clinic";

export default function OpenStatus({ schedule, className = "" }: { schedule: Schedule; className?: string }) {
  const [status, setStatus] = useState<{ open: boolean; text: string } | null>(null);

  useEffect(() => {
    const update = () => setStatus(openStatus(schedule));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, [schedule]);

  return (
    <p className={`status ${status?.open ? "is-open" : ""} ${className}`} aria-live="polite">
      <span className="status-dot" aria-hidden="true" />
      {status ? status.text : "Confira o horário de atendimento"}
    </p>
  );
}
