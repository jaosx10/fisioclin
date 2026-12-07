import Image from "next/image";
import Header from "@/components/Header";
import Services from "@/components/Services";
import BeforeAfter from "@/components/BeforeAfter";
import Booking from "@/components/Booking";
import BookingDialog from "@/components/BookingDialog";
import BookingButton from "@/components/BookingButton";
import HoursTable from "@/components/HoursTable";
import OpenStatus from "@/components/OpenStatus";
import NoticeBar from "@/components/NoticeBar";
import { CheckIcon, IgIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { CLINIC, FAQ, ALL_SERVICES, SCHEDULE, fullAddress, igHref, mapsEmbed, mapsHref, telHref } from "@/lib/clinic";

const doctor = CLINIC.doctorName || "A doutora";
const doctorShort = CLINIC.doctorName ? CLINIC.doctorName.split(" ").slice(0, 2).join(" ") : "a doutora";

export default function Home() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <NoticeBar schedule={SCHEDULE} notice={CLINIC.notice} />
      <Header />

      <main id="conteudo">
        {/* HERO */}
        <section id="inicio" className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">Fisioclin, fisioterapia e estética em Itacoatiara</p>
              <h1>{CLINIC.title}</h1>
              <p className="lead">{CLINIC.subtitle}</p>
              <div className="hero-actions">
                <BookingButton className="btn btn-wa btn-lg" iconSize={20}>Agendar pelo WhatsApp</BookingButton>
                <a className="btn btn-ghost btn-lg" href={telHref}>
                  <PhoneIcon /> Ligar
                </a>
              </div>
              <OpenStatus schedule={SCHEDULE} />
            </div>
            <figure className="hero-figure">
              <div className="arch">
                <Image
                  src="/img/doutora.webp"
                  alt={`${doctor}, da Fisioclin, explicando a coluna vertebral a um paciente durante a avaliação`}
                  width={1100}
                  height={1409}
                  priority
                  sizes="(max-width: 860px) 90vw, 44vw"
                />
              </div>
              <figcaption>{doctor} em uma avaliação: você entende o que vai ser feito antes de começar.</figcaption>
            </figure>
          </div>
        </section>

        {/* PROVAS */}
        <section className="proof" aria-label="Por que escolher a Fisioclin">
          <ul className="wrap proof-row">
            <li>
              <strong>Mais de 15 anos</strong>
              <span>de experiência em fisioterapia, estética e saúde</span>
            </li>
            <li>
              <strong>{ALL_SERVICES.length} tratamentos</strong>
              <span>de harmonização, laser, pele, corpo e bem-estar</span>
            </li>
            <li>
              <strong>Avaliação primeiro</strong>
              <span>nenhum procedimento sem indicação clínica</span>
            </li>
          </ul>
        </section>

        {/* AGENDAR (WhatsApp) */}
        <section id="agendar" className="section section-wa">
          <div className="wrap">
            <header className="section-head">
              <h2>Agende pelo WhatsApp</h2>
              <p>Em menos de um minuto: escolha o que quer tratar e o melhor período. A mensagem fica pronta para enviar à recepção.</p>
            </header>
            <Booking idPrefix="inline" />
          </div>
        </section>

        {/* TRATAMENTOS */}
        <section id="tratamentos" className="section section-blush">
          <div className="wrap">
            <header className="section-head">
              <h2>Tratamentos</h2>
              <p>Escolha uma categoria e toque em um tratamento para ver os benefícios e para quem ele é indicado.</p>
            </header>
            <Services />
          </div>
        </section>

        {/* RESULTADOS */}
        <section id="resultados" className="section">
          <div className="wrap results-grid">
            <header className="section-head results-head">
              <h2>Resultados reais</h2>
              <p>Pacientes atendidos na Fisioclin. Mesma pessoa, mesma região, antes e depois do tratamento.</p>
              <BookingButton>Quero agendar minha avaliação</BookingButton>
            </header>
            <BeforeAfter />
          </div>
        </section>

        {/* DOUTORA */}
        <section id="doutora" className="section section-blush doctor">
          <div className="wrap doctor-grid">
            <div className="doctor-statement">
              <h2>Mais de 15 anos cuidando de pessoas, não só de procedimentos.</h2>
            </div>
            <div className="doctor-text">
              <p>
                {doctor} construiu sua carreira na fisioterapia, na estética e nos serviços de saúde. Essa
                formação faz diferença na hora de indicar um tratamento: ela olha para a sua pele e para
                o seu corpo como um todo, com conhecimento de anatomia e de recuperação.
              </p>
              <ul className="doctor-points">
                <li>
                  <span className="tick"><CheckIcon /></span>
                  <div>
                    <strong>Indicação honesta</strong>
                    <p>Você só faz o que tem indicação para o seu caso.</p>
                  </div>
                </li>
                <li>
                  <span className="tick"><CheckIcon /></span>
                  <div>
                    <strong>Protocolo personalizado</strong>
                    <p>Número de sessões e técnica definidos a partir da sua avaliação.</p>
                  </div>
                </li>
                <li>
                  <span className="tick"><CheckIcon /></span>
                  <div>
                    <strong>Acompanhamento de perto</strong>
                    <p>Orientações antes, durante e depois de cada etapa.</p>
                  </div>
                </li>
              </ul>
              <BookingButton>Agendar com {doctorShort}</BookingButton>
            </div>
          </div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="section">
          <div className="wrap contact-grid">
            <div className="contact-info">
              <h2>Horários e endereço</h2>
              <address>
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="contact-line">
                  <PinIcon /> <span>{CLINIC.address.street}, {CLINIC.address.district}<br />{CLINIC.address.city} - {CLINIC.address.state}, {CLINIC.address.zip}</span>
                </a>
                <a href={telHref} className="contact-line">
                  <PhoneIcon /> <span>{CLINIC.phoneDisplay}</span>
                </a>
                <a href={igHref} target="_blank" rel="noopener noreferrer" className="contact-line">
                  <IgIcon /> <span>@{CLINIC.instagram}</span>
                </a>
              </address>
              <h3 className="hours-title">Horário de atendimento</h3>
              <HoursTable schedule={SCHEDULE} />
              <OpenStatus schedule={SCHEDULE} />
            </div>
            <div className="contact-media">
              <figure className="facade">
                <Image
                  src="/img/fachada.webp"
                  alt="Fachada da Fisioclin na Rua Eduardo Ribeiro, prédio branco e cinza com o nome Fisioclin na vertical"
                  width={1100}
                  height={1018}
                  sizes="(max-width: 860px) 90vw, 40vw"
                />
                <figcaption>Procure o letreiro vertical da Fisioclin na {CLINIC.address.street.replace(/,.*$/, "")}.</figcaption>
              </figure>
              <div className="map">
                <iframe title={`Mapa: ${fullAddress}`} src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="duvidas" className="section section-blush">
          <div className="wrap faq-grid">
            <header className="section-head">
              <h2>Dúvidas frequentes</h2>
              <p>Não achou sua resposta? Mande uma mensagem e a recepção responde.</p>
            </header>
            <div className="faq">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="final-cta">
          <div className="wrap">
            <p className="final-lead">Seu tratamento personalizado começa com uma mensagem.</p>
            <BookingButton className="btn btn-light btn-xl" iconSize={26}>Agendar pelo WhatsApp</BookingButton>
            <div className="final-actions">
              <a className="final-phone-link" href={telHref}>ou ligue {CLINIC.phoneDisplay}</a>
              <OpenStatus schedule={SCHEDULE} className="status-light" />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-grid">
          <Image src="/img/logo.webp" alt="Fisioclin, fisioterapia e estética" width={640} height={499} className="footer-logo" />
          <div>
            <p>{fullAddress}</p>
            <p>
              <a href={telHref}>{CLINIC.phoneDisplay}</a> &nbsp;|&nbsp;{" "}
              <a href={igHref} target="_blank" rel="noopener noreferrer">@{CLINIC.instagram}</a>
            </p>
          </div>
          <p className="footer-small">
            © {new Date().getFullYear()} Fisioclin. Os resultados dos tratamentos variam de pessoa para pessoa e
            dependem de avaliação prévia.
          </p>
        </div>
      </footer>

      <nav className="mobile-bar" aria-label="Agendar">
        <a href={telHref}><PhoneIcon /> Ligar</a>
        <BookingButton className="mobile-wa">WhatsApp</BookingButton>
      </nav>
      <BookingDialog />
    </>
  );
}
