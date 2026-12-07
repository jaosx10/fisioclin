"use client";
import { useEffect, useState } from "react";
import { DAY_NAMES, type Schedule } from "@/lib/clinic";
import { formatDate, formatSlots, manausNow, upcomingHolidays } from "@/lib/hours";

const ORDER = [1, 2, 3, 4, 5, 6, 0];

export default function HoursTable({ schedule }: { schedule: Schedule }) {
  const [today, setToday] = useState<number | null>(null);
  const [holidays, setHolidays] = useState<Schedule["holidays"]>([]);
  useEffect(() => {
    setToday(manausNow().day);
    setHolidays(upcomingHolidays(schedule, 60));
  }, [schedule]);

  return (
    <>
      <table className="hours">
        <caption className="sr-only">Horário de atendimento</caption>
        <tbody>
          {ORDER.map((d) => (
            <tr key={d} className={d === today ? "is-today" : undefined} aria-current={d === today ? "date" : undefined}>
              <th scope="row">
                {DAY_NAMES[d]}
                {d === today && <span className="today-tag">hoje</span>}
              </th>
              <td>{formatSlots(schedule.week[d])}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {holidays.length > 0 && (
        <div className="holidays">
          <h4>Feriados e datas especiais</h4>
          <ul>
            {holidays.map((h) => (
              <li key={h.date}>
                <span className="h-date">{formatDate(h.date)}</span>
                <span className="h-name">{h.name}</span>
                <span className={`h-hours ${h.slots.length ? "" : "is-closed"}`}>{formatSlots(h.slots)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
