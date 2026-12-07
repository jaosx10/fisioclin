// Os textos do site ficam em /content/*.json e são editados pelo painel /admin.
// Este arquivo só transforma esse conteúdo no formato que os componentes usam.
import geral from "@/content/geral.json";
import horarios from "@/content/horarios.json";
import tratamentos from "@/content/tratamentos.json";
import resultados from "@/content/resultados.json";
import faq from "@/content/faq.json";

const onlyDigits = (s: string) => (s || "").replace(/\D/g, "");

export const CLINIC = {
  name: "Fisioclin",
  title: geral.titulo,
  subtitle: geral.subtitulo,
  doctorName: geral.nome_doutora,
  phoneDisplay: geral.telefone_exibicao,
  phoneE164: "+" + onlyDigits(geral.telefone),
  whatsapp: onlyDigits(geral.whatsapp),
  instagram: geral.instagram.replace(/^@/, ""),
  address: {
    street: geral.endereco.rua,
    district: geral.endereco.bairro,
    city: geral.endereco.cidade,
    state: geral.endereco.estado,
    zip: geral.endereco.cep,
  },
  notice: geral.aviso?.ativo && geral.aviso.texto ? geral.aviso.texto : "",
  siteUrl: "https://fisioclin.netlify.app",
};

export const telHref = `tel:${CLINIC.phoneE164}`;
export const igHref = `https://instagram.com/${CLINIC.instagram}`;
export const fullAddress = `${CLINIC.address.street}, ${CLINIC.address.district}, ${CLINIC.address.city} - ${CLINIC.address.state}, ${CLINIC.address.zip}`;
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=16&output=embed`;

export function waHref(text = "Olá! Gostaria de agendar uma avaliação na Fisioclin.") {
  return `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(text)}`;
}

/* ---------- Horários ---------- */
export type Slot = [number, number];

// "08:00-11:00, 14:00-19:00" -> [[480,660],[840,1140]]
export function parseSlots(text: string | undefined): Slot[] {
  if (!text) return [];
  return text
    .split(/\s*(?:,|;|\s+e\s+)\s*/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const m = part.match(/(\d{1,2})(?:[:h](\d{2}))?\s*(?:-|–|às|a)\s*(\d{1,2})(?:[:h](\d{2}))?/);
      if (!m) return null;
      return [Number(m[1]) * 60 + Number(m[2] || 0), Number(m[3]) * 60 + Number(m[4] || 0)] as Slot;
    })
    .filter((s): s is Slot => !!s && s[1] > s[0]);
}

const DAY_KEYS = ["domingo", "segunda", "terca", "quarta", "quinta", "sexta", "sabado"] as const;
export const DAY_NAMES = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

export const WEEK: Slot[][] = DAY_KEYS.map((k) => parseSlots((horarios as Record<string, unknown>)[k] as string));

export type Holiday = { date: string; name: string; slots: Slot[] };
export const HOLIDAYS: Holiday[] = (horarios.feriados || [])
  .filter((f) => f.data)
  .map((f) => ({
    date: String(f.data).slice(0, 10),
    name: f.nome || "Feriado",
    slots: f.fechado ? [] : parseSlots(f.horario),
  }))
  .sort((a, b) => a.date.localeCompare(b.date));

export const SCHEDULE = { week: WEEK, holidays: HOLIDAYS };
export type Schedule = typeof SCHEDULE;

/* ---------- Tratamentos ---------- */
const slug = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export type Service = { id: string; name: string; summary: string; benefits: string[]; forWho: string };
export type Category = { id: string; name: string; services: Service[] };

export const CATEGORIES: Category[] = tratamentos.categorias.map((c) => ({
  id: slug(c.nome),
  name: c.nome,
  services: (c.servicos || []).map((s) => ({
    id: slug(s.nome),
    name: s.nome,
    summary: s.resumo,
    benefits: s.beneficios || [],
    forWho: s.indicado,
  })),
}));
export const ALL_SERVICES = CATEGORIES.flatMap((c) => c.services);

/* ---------- Resultados ---------- */
export type Case = { id: string; title: string; service: string; before: string; after: string; alt: string };
export const CASES: Case[] = resultados.casos
  .filter((k) => k.antes && k.depois)
  .map((k, i) => ({
    id: `${slug(k.titulo)}-${i}`,
    title: k.titulo,
    service: k.tratamento,
    before: k.antes,
    after: k.depois,
    alt: k.descricao || k.titulo,
  }));

export const FAQ = faq.perguntas.map((p) => ({ q: p.pergunta, a: p.resposta }));
