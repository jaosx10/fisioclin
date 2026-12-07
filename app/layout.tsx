import type { Metadata, Viewport } from "next";
import "@fontsource/italiana/400.css";
import "@fontsource-variable/figtree";
import "./globals.css";
import { CLINIC, fullAddress, igHref } from "@/lib/clinic";

const title = `Fisioclin | ${CLINIC.title} em Itacoatiara - AM`;
const description =
  `${CLINIC.title} em Itacoatiara com a ${CLINIC.doctorName}: toxina botulínica, preenchimentos, skinbooster, microagulhamento, harmonização glútea, laser, limpeza de pele e fisioterapia. Agende pelo WhatsApp.`;

export const metadata: Metadata = {
  metadataBase: new URL(CLINIC.siteUrl),
  title,
  description,
  keywords: [
    "clínica de estética Itacoatiara",
    "fisioterapia Itacoatiara",
    "depilação a laser Itacoatiara",
    "limpeza de pele",
    "remoção de sinais",
    "drenagem linfática",
    "peeling de carbono",
    "toxina botulínica Itacoatiara",
    "harmonização glútea",
    "skinbooster",
    "microagulhamento",
    "Fisioclin",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/img/doutora.webp", width: 1100, height: 1409 }],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#FBEFF1",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: CLINIC.name,
  description,
  telephone: CLINIC.phoneE164,
  image: `${CLINIC.siteUrl}/img/fachada.webp`,
  url: CLINIC.siteUrl,
  sameAs: [igHref],
  address: {
    "@type": "PostalAddress",
    streetAddress: CLINIC.address.street,
    addressLocality: CLINIC.address.city,
    addressRegion: CLINIC.address.state,
    postalCode: CLINIC.address.zip,
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "11:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "14:00", closes: "19:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "11:00" },
  ],
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        {/* Convites e recuperação de senha do painel chegam com um token na URL: manda para /admin. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(/(invite|recovery|confirmation|email_change)_token=/.test(location.hash)){location.replace('/admin/'+location.hash)}`,
          }}
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
