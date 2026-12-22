import {
  FiArrowLeft,
  FiGlobe,
  FiMail,
  FiMapPin,
  FiPhone,
  FiPrinter,
} from "react-icons/fi";

import { useNavigate } from "react-router-dom";

import Section from "../components/Section";
import Experience from "../components/Experience";
import "../styles/cv.css";


const stack = [
  { title: 'Frontend', items: ['React', 'JavaScript', 'Vite', 'Tailwind CSS', 'Bootstrap', 'Framer Motion', 'HTML5', 'CSS3'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'Python', 'Flask'] },
  { title: 'Datenbanken', items: ['MongoDB', 'SQL', 'BigQuery'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Linux', 'Postman', 'VS Code'] },
];

export default function CVPage() {
  const navigate = useNavigate();

  return (
    <div className="cv-shell"  dir="ltr">
      <button
        className="back-button"
        type="button"
        onClick={() => navigate("/")}
      >
        <FiArrowLeft aria-hidden="true" />
        Zurück zum Portfolio
      </button>

      <button className="print-button" type="button" onClick={() => window.print()}>
        <FiPrinter aria-hidden="true" />
        <span>AUSDRUCKEN</span>
      </button>

      <main className="page">
        <header className="hero">
          <div className="hero-orb one" />
          <div className="hero-orb two" />

          <div className="hero-content">
            <div className="identity">
              <p className="eyebrow">FULL STACK DEVELOPER</p>
              <h1>IMAD <span>TERYAKI</span></h1>
              <p className="headline">React <b>·</b> Node.js <b>·</b> MongoDB <b>·</b> REST APIs</p>
            </div>

            <div className="contact-grid">
              <a href="mailto:teryaki.imad@gmail.com"><FiMail />teryaki.imad@gmail.com</a>
              <span><FiPhone />+49 176 343 440 09</span>
              <span><FiMapPin />Wuppertal, Deutschland</span>
              <a href="https://imadteryaki.vercel.app" target="_blank" rel="noreferrer"><FiGlobe />imadteryaki.vercel.app</a>
              <a className="text-contact" href="https://github.com/imadteryaki" target="_blank" rel="noreferrer">github.com/imadteryaki</a>
              <a className="text-contact" href="https://www.linkedin.com/in/imad-teryaki-0b7b98270" target="_blank" rel="noreferrer">linkedin.com/in/imad-teryaki-0b7b98270</a>
            </div>
          </div>
        </header>

        <div className="content">
          <article>
            <Section title="PROFIL">
              <p className="profile">
                Webentwickler mit Schwerpunkt React, Node.js und MongoDB sowie Berufserfahrung in der Anwendungsentwicklung mit Python, SQL und Google BigQuery. Aktuell entwickle ich die Website der Autoverwertung Wuppertal mit React und Express. Ich suche eine Stelle als Softwareentwickler.
              </p>
            </Section>

            <Section title="BERUFSERFAHRUNG">
              <div className="timeline">
                <Experience date="02/2026 – HEUTE" title="Mitarbeiter E-Commerce und Büro" company="Autoverwertung Wuppertal">
                  <li>Einstellen von Autoersatzteilen auf eBay.</li>
                  <li>Allgemeine Büroarbeiten.</li>
                  <li>Entwicklung der Firmenwebsite mit React und Express, inklusive API für das Kontaktformular (in Arbeit).</li>
                  <li>Gestaltung der Visitenkarten.</li>
                </Experience>

                <Experience date="10/2024 – 01/2026" title="Berufliche Orientierung" company="Versuch der Selbstständigkeit als Webentwickler">
                  <li>Weiterarbeit an eigenen Projekten, unter anderem einer Booking-App mit React, Node.js und MongoDB.</li>
                </Experience>

                <Experience date="12/2023 – 09/2024" title="Softwareentwickler" company="Randstad Professional Solutions GmbH & Co. KG, Düsseldorf">
                  <li>Mitarbeit an Konzeption und Umsetzung einer Anwendung zur Verwaltung von Kundenstammdaten.</li>
                  <li>Anwendungsentwicklung mit Python, Flask und SQL (Google BigQuery).</li>
                  <li>Testing, Qualitätssicherung und Fehlerbehebung.</li>
                  <li>Dokumentation der Entwicklungsschritte und Schulung der Anwender.</li>
                </Experience>
              </div>
            </Section>

            <Section title="PROJEKTE">
              <a className="project" href="https://github.com/FinalProjectYZPIH/FinalProject" target="_blank" rel="noreferrer">
                <div>
                  <div className="project-top">
                    <h3>COMET Chat</h3>
                    <span>TEAMPROJEKT 2023</span>
                    <p className="project-url">github.com/FinalProjectYZPIH/FinalProject</p>
                  </div>
                  <p>Echtzeit-Chat im 4er-Team mit React, Node.js, Socket.io und MongoDB. Mein Anteil: Login mit Google und Facebook, Freundschaftsanfragen, Nutzersuche und E-Mail-Versand.</p>
                </div>
              </a>
              <a className="project" href="https://github.com/imadteryaki/fullstack-booking-app" target="_blank" rel="noreferrer">
                <div>
                  <div className="project-top">
                    <h3>Booking-App</h3>
                    <span>EIGENES PROJEKT</span>
                    <p className="project-url">github.com/imadteryaki/fullstack-booking-app</p>
                  </div>
                  <p>Hotelbuchung mit Suche, Zimmerauswahl und Reservierung. React, Express und MongoDB, REST-API mit JWT-Login und getrennten Rechten für Nutzer und Admins.</p>
                </div>
              </a>
              <a className="project" href="https://imadteryaki.vercel.app" target="_blank" rel="noreferrer">
                <div>
                  <div className="project-top">
                    <h3>Developer Portfolio</h3>
                    <span>LIVE</span>
                    <p className="project-url">imadteryaki.vercel.app</p>
                  </div>
                  <p>Dreisprachige Website (DE/EN/AR) mit React, Vite und Tailwind CSS, mit geschütztem Adminbereich für Projekte.</p>
                </div>
              </a>
            </Section>

            <Section title="AUSBILDUNG">
              <div className="education">
                <div>
                  <h3>Weiterbildung zum Web- und Softwareentwickler</h3>
                  <p><span>11/2022 – 11/2023</span> DCI Digital Career Institute, Berlin (Zertifikat)</p>
                  <p>JavaScript, React, Node.js, Express, REST-APIs, MongoDB, Authentifizierung, SCSS, Bootstrap, Git, Linux. Abschlussprojekt im Team.</p>
                </div>
              </div>
              <div className="education">
                <div><h3>Informatik</h3><p>Tishreen Universität · Studium nicht abgeschlossen</p></div>
              </div>
            </Section>
          </article>

          <aside>
            <Section title="TECH STACK">
              <div className="stack-grid">
                {stack.map((group) => (
                  <div className="stack-card" key={group.title}>
                    <div className="stack-card-head">
                      <span>{group.title}</span>
                    </div>
                    <div className="stack-tags">
                      {group.items.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="SPRACHEN">
              <p className="language"><b>Deutsch</b> <span>(C1)</span></p>
              <p className="language"><b>Englisch</b> <span>(B1)</span></p>
              <p className="language"><b>Arabisch</b> <span>(Muttersprache)</span></p>
            </Section>

            <Section title="KERNKOMPETENZEN">
              <div className="competencies">
                <span>Full Stack Development</span>
                <span>Responsive UI</span>
                <span>API-Integration</span>
                <span>Clean Code</span>
                <span>Problemlösung</span>
                <span>Teamarbeit</span>
              </div>
            </Section>
          </aside>
        </div>
      </main>
    </div>
  );
}
