import { DAY_NAMES, type Schedule, type Slot } from "./clinic";

// Data e hora atuais em Itacoatiara (America/Manaus), independente do fuso do visitante.
export function manausNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Manaus",
    year: "numeric", month: "2-digit", day: "2-digit",
    weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return {
    day,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
    iso: `${get("year")}-${get("month")}-${get("day")}`,
  };
}

const addDays = (iso: string, n: number) => {
  const d = new Date(iso + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const weekdayOf = (iso: string) => new Date(iso + "T12:00:00Z").getUTCDay();

export const fmt = (m: number) => {
  const h = Math.floor(m / 60);
  const min = m % 60;
  return min ? `${h}h${String(min).padStart(2, "0")}` : `${h}h`;
};

export function formatSlots(slots: Slot[]) {
  if (!slots.length) return "Fechado";
  return slots.map(([a, b]) => `${fmt(a)} às ${fmt(b)}`).join(" e ");
}

export const formatDate = (iso: string) => {
  const [, m, d] = iso.split("-");
  return `${d}/${m}`;
};

export function slotsFor(iso: string, s: Schedule) {
  const h = s.holidays.find((x) => x.date === iso);
  return { slots: h ? h.slots : s.week[weekdayOf(iso)], holiday: h };
}

export function openStatus(s: Schedule, date = new Date()) {
  const now = manausNow(date);
  const today = slotsFor(now.iso, s);
  const tag = today.holiday ? ` (${today.holiday.name})` : "";

  const current = today.slots.find(([a, b]) => now.minutes >= a && now.minutes < b);
  if (current) return { open: true, text: `Aberto agora, até as ${fmt(current[1])}${tag}` };

  const laterToday = today.slots.find(([a]) => a > now.minutes);
  if (laterToday) return { open: false, text: `Fechado agora. Abre hoje às ${fmt(laterToday[0])}${tag}` };

  for (let i = 1; i <= 14; i++) {
    const iso = addDays(now.iso, i);
    const next = slotsFor(iso, s);
    if (next.slots.length) {
      const when = i === 1 ? "amanhã" : DAY_NAMES[weekdayOf(iso)].toLowerCase();
      return { open: false, text: `Fechado agora${tag}. Abre ${when} às ${fmt(next.slots[0][0])}` };
    }
  }
  return { open: false, text: `Fechado agora${tag}` };
}

// Feriados de hoje até daqui a `days` dias.
export function upcomingHolidays(s: Schedule, days = 45, date = new Date()) {
  const { iso } = manausNow(date);
  const end = addDays(iso, days);
  return s.holidays.filter((h) => h.date >= iso && h.date <= end);
}
