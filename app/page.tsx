"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CONFIG,
  getWhatsAppUrl,
  HEADER,
  HERO,
  PROBLEMA,
  SOLUCION,
  PROCESO,
  GARANTIA,
  EXCLUSIVIDAD,
  REQUISITOS,
  FAQ,
  CTA_FINAL,
  FOOTER,
} from "@/data/content";

// ============================================
// HEADER
// ============================================
function Header() {
  const handleClick = () => window.open(getWhatsAppUrl(), "_blank");

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <a href="/" className="logo">
            <Image 
              src="/isotipo.png" 
              alt={CONFIG.nombre}
              width={36}
              height={36}
              className="logo-image"
            />
            <span className="logo-text">{CONFIG.nombre}</span>
          </a>
          <button onClick={handleClick} className="header-cta">
            {HEADER.botonTexto}
          </button>
        </div>
      </div>
    </header>
  );
}

// ============================================
// HERO
// ============================================
function HeroSection() {
  const handleClick = () => window.open(getWhatsAppUrl(), "_blank");

  return (
    <section className="hero">
      <div className="container">
        <span className="hero-eyebrow">
          <span>🔧</span> {HERO.etiqueta}
        </span>

        <h1 className="hero-title">
          {HERO.titulo}{" "}
          <span className="hero-highlight">{HERO.tituloDestacado}</span>
        </h1>

        <p className="hero-subtitle">{HERO.subtitulo}</p>

        <div className="hero-badges">
          {HERO.insignias.map((texto, i) => (
            <div key={i} className="hero-badge">
              <span className="hero-badge-icon">✓</span>
              {texto}
            </div>
          ))}
        </div>

        <div className="hero-cta-group">
          <button onClick={handleClick} className="btn btn-cta btn-lg">
            {HERO.botonPrincipal}
          </button>
          <a href="#proceso" className="btn btn-secondary">
            {HERO.botonSecundario}
          </a>
        </div>
      </div>
    </section>
  );
}

// ============================================
// PROBLEMA
// ============================================
function ProblemaSection() {
  return (
    <section className="section-alt" id="problema">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{PROBLEMA.etiqueta}</span>
          <h2 className="section-title">{PROBLEMA.titulo}</h2>
          <p className="section-subtitle">{PROBLEMA.subtitulo}</p>
        </div>

        <div className="problem-list">
          {PROBLEMA.problemas.map((item, i) => (
            <div key={i} className="problem-item">
              <div className="problem-icon">{item.icono}</div>
              <div className="problem-content">
                <h4>{item.titulo}</h4>
                <p>{item.descripcion}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="callout callout-highlight mt-8">
          <p>{PROBLEMA.fraseDestacada}</p>
        </div>
      </div>
    </section>
  );
}

// ============================================
// SOLUCIÓN
// ============================================
function SolucionSection() {
  return (
    <section id="solucion">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{SOLUCION.etiqueta}</span>
          <h2 className="section-title">{SOLUCION.titulo}</h2>
        </div>

        <div className="grid-3">
          {SOLUCION.servicios.map((servicio, i) => (
            <div key={i} className="card">
              <div className="card-icon">{servicio.icono}</div>
              <h3 className="card-title">{servicio.titulo}</h3>
              <p className="card-description">{servicio.descripcion}</p>
              <span className="card-tag">{servicio.precio}</span>
            </div>
          ))}
        </div>

        <div className="callout mt-8">
          <p>
            <strong>{SOLUCION.diferenciador.titulo}</strong>
          </p>
          <ul className="check-list mt-4">
            {SOLUCION.diferenciador.puntos.map((punto, i) => (
              <li key={i}>
                <span className="check-icon">✓</span>
                {punto}
              </li>
            ))}
          </ul>
        </div>

        <p className="resultado-texto">{SOLUCION.resultado}</p>
      </div>
    </section>
  );
}

// ============================================
// PROCESO
// ============================================
function ProcesoSection() {
  return (
    <section className="section-alt" id="proceso">
      <div className="container container-narrow">
        <div className="section-header center">
          <span className="section-eyebrow">{PROCESO.etiqueta}</span>
          <h2 className="section-title">{PROCESO.titulo}</h2>
        </div>

        <div className="steps">
          {PROCESO.pasos.map((paso, i) => (
            <div key={i} className="step">
              <div className="step-number">{paso.numero}</div>
              <div className="step-content">
                <h3>{paso.titulo}</h3>
                <p>{paso.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// GARANTÍA
// ============================================
function GarantiaSection() {
  return (
    <section className="guarantee-section" id="garantia">
      <div className="container container-narrow">
        <div className="guarantee-box">
          <div className="guarantee-icon">{GARANTIA.icono}</div>
          <h2 className="guarantee-title">{GARANTIA.titulo}</h2>

          <div className="guarantee-stats">
            {GARANTIA.numeros.map((num, i) => (
              <div key={i} className="guarantee-stat">
                <div className="guarantee-stat-value">{num.valor}</div>
                <div className="guarantee-stat-label">{num.etiqueta}</div>
              </div>
            ))}
          </div>

          <p className="guarantee-footer">{GARANTIA.nota}</p>
        </div>
      </div>
    </section>
  );
}

// ============================================
// EXCLUSIVIDAD
// ============================================
function ExclusividadSection() {
  return (
    <section id="exclusividad">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{EXCLUSIVIDAD.etiqueta}</span>
          <h2 className="section-title">{EXCLUSIVIDAD.titulo}</h2>
          <p className="section-subtitle">{EXCLUSIVIDAD.subtitulo}</p>
        </div>

        <div className="grid-3">
          {EXCLUSIVIDAD.puntos.map((punto, i) => (
            <div key={i} className="card card-accent">
              <h3 className="card-title">{punto.titulo}</h3>
              <p className="card-description">{punto.descripcion}</p>
            </div>
          ))}
        </div>

        <div className="callout callout-highlight mt-8 text-center">
          <p>{EXCLUSIVIDAD.urgencia}</p>
        </div>
      </div>
    </section>
  );
}

// ============================================
// REQUISITOS
// ============================================
function RequisitosSection() {
  return (
    <section className="section-alt" id="requisitos">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{REQUISITOS.etiqueta}</span>
          <h2 className="section-title">{REQUISITOS.titulo}</h2>
        </div>

        <div className="requirements-grid">
          {REQUISITOS.lista.map((item, i) => (
            <div key={i} className="requirement-item">
              <span className="requirement-icon">{item.icono}</span>
              {item.texto}
            </div>
          ))}
        </div>

        <div className="not-for-you">
          <h4>{REQUISITOS.noEsParaTi.titulo}</h4>
          <ul>
            {REQUISITOS.noEsParaTi.lista.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ============================================
// FAQ
// ============================================
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq">
      <div className="container container-narrow">
        <div className="section-header center">
          <span className="section-eyebrow">{FAQ.etiqueta}</span>
          <h2 className="section-title">{FAQ.titulo}</h2>
        </div>

        <div className="faq-list">
          {FAQ.preguntas.map((item, i) => (
            <div
              key={i}
              className={`faq-item ${openIndex === i ? "open" : ""}`}
            >
              <button
                className="faq-question"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                {item.pregunta}
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">{item.respuesta}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// CTA FINAL
// ============================================
function CTASection() {
  const handleClick = () => window.open(getWhatsAppUrl(), "_blank");

  return (
    <section className="cta-section" id="contacto">
      <div className="container container-narrow">
        <h2>{CTA_FINAL.titulo}</h2>
        <p className="section-subtitle">{CTA_FINAL.subtitulo}</p>

        <div className="cta-buttons">
          <button onClick={handleClick} className="btn btn-cta btn-lg">
            {CTA_FINAL.botonPrincipal}
          </button>
          <button onClick={handleClick} className="btn btn-secondary">
            {CTA_FINAL.botonSecundario}
          </button>
        </div>

        <p className="cta-subtext">{CTA_FINAL.textoAdicional}</p>
      </div>
    </section>
  );
}

// ============================================
// FOOTER
// ============================================
function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">{CONFIG.nombre}</div>
          <div className="footer-links">
            {FOOTER.links.map((link, i) => (
              <a key={i} href={link.url}>
                {link.texto}
              </a>
            ))}
          </div>
          <div className="footer-copyright">
            © {year} {CONFIG.nombre}. Todos los derechos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================
// MOBILE CTA (Botón fijo en móvil)
// ============================================
function MobileCTA() {
  const handleClick = () => window.open(getWhatsAppUrl(), "_blank");

  return (
    <div className="mobile-cta">
      <button onClick={handleClick} className="btn btn-cta">
        Consultar disponibilidad
      </button>
    </div>
  );
}

// ============================================
// PÁGINA PRINCIPAL
// ============================================
export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <HeroSection />
        <ProblemaSection />
        <SolucionSection />
        <ProcesoSection />
        <GarantiaSection />
        <ExclusividadSection />
        <RequisitosSection />
        <FAQSection />
        <CTASection />
      </main>

      <FooterSection />
      <MobileCTA />
    </>
  );
}
