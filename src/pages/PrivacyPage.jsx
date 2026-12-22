import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

const EMAIL = "teryaki.imad@gmail.com";

function Block({ title, children }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold text-white">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

function ExternalLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="break-words text-orange-400 underline underline-offset-4 hover:text-orange-300"
    >
      {children}
    </a>
  );
}

export default function PrivacyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main
      lang="de"
      dir="ltr"
      className="min-h-screen bg-[#050816] px-6 py-12 leading-relaxed text-white/75"
    >
      <article className="mx-auto max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-semibold text-orange-400 hover:text-orange-300"
        >
          <FiArrowLeft aria-hidden="true" />
          Zurück zum Portfolio
        </Link>

        <h1 className="mt-8 text-2xl font-bold sm:text-4xl text-white">
          Datenschutzerklärung
        </h1>
        <p className="mt-3 text-sm text-white/60">Stand: Dezember 2026</p>

        <Block title="1. Verantwortlicher">
          <p>
            Imad Teryaki
            <br />
            Wuppertal, Deutschland
            <br />
            E-Mail:{" "}
            <a
              href={`mailto:${EMAIL}`}
              className="text-orange-400 underline underline-offset-4 hover:text-orange-300"
            >
              {EMAIL}
            </a>
          </p>
        </Block>

        <Block title="2. Kurz gesagt">
          <p>
            Diese Website verwendet keine Werbung, keine Analyse- oder
            Tracking-Dienste und keine Cookies zu solchen Zwecken. Schriften
            werden vom selben Server wie die Website geladen.
            Personenbezogene Daten fallen an, wenn Sie die Seite aufrufen und
            wenn Sie mir schreiben.
          </p>
        </Block>

        <Block title="3. Aufruf der Website (Hosting)">
          <p>
            Die Website wird bei der Vercel Inc., 440 N Barranca Avenue #4133,
            Covina, CA 91723, USA, gehostet. Beim Aufruf verarbeitet Vercel
            technisch notwendige Daten, insbesondere IP-Adresse, Datum und
            Uhrzeit, aufgerufene Adresse sowie Angaben zu Browser und
            Betriebssystem.
          </p>
          <p>
            Zweck ist die Auslieferung und Sicherheit der Website.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes
            Interesse ist der zuverlässige und sichere Betrieb dieser Seite.
            Mehr dazu:{" "}
            <ExternalLink href="https://vercel.com/legal/privacy-notice">
              Datenschutzhinweise von Vercel
            </ExternalLink>
            .
          </p>
        </Block>

        <Block title="4. Projektdaten und Schnittstelle">
          <p>
            Beim Öffnen der Startseite fragt Ihr Browser weitere Projekte bei
            meiner Schnittstelle ab. Sie läuft bei der Render Services, Inc.,
            525 Brannan St, San Francisco, CA 94131, USA. Dabei werden
            technisch bedingt Ihre IP-Adresse und Browserangaben übertragen.
          </p>
          <p>
            Enthalten diese Projekte Bilder, kann Ihr Browser sie vom
            Bilddienst Cloudinary laden. Auch dabei wird Ihre IP-Adresse
            übertragen.
          </p>
          <p>
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes
            Interesse ist die aktuelle Darstellung meiner Arbeiten. Mehr dazu:{" "}
            <ExternalLink href="https://render.com/privacy">
              Datenschutzhinweise von Render
            </ExternalLink>{" "}
            und{" "}
            <ExternalLink href="https://cloudinary.com/privacy">
              von Cloudinary
            </ExternalLink>
            .
          </p>
        </Block>

        <Block title="5. Kontaktformular und E-Mail">
          <p>
            Wenn Sie das Kontaktformular nutzen, verarbeite ich Ihren Namen,
            Ihre E-Mail-Adresse, den Betreff und Ihre Nachricht. Die Angaben
            werden über den Server der Website bei Vercel als E-Mail an mein
            Postfach bei Gmail gesendet. In einer Datenbank dieser Website
            werden sie nicht gespeichert. Gmail wird in Europa von der Google Ireland
            Limited, Gordon House, Barrow Street, Dublin 4, Irland, angeboten.
            Schreiben Sie mir direkt per E-Mail, gilt für Ihre Angaben dasselbe.
          </p>
          <p>
            Zweck ist die Bearbeitung Ihrer Anfrage. Rechtsgrundlage ist Art. 6
            Abs. 1 lit. b DSGVO, wenn es um einen Vertrag oder dessen Anbahnung
            geht, sonst Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse
            ist die Beantwortung Ihrer Nachricht.
          </p>
          <p>
            Die Angaben sind freiwillig. Ohne sie kann ich Ihre Anfrage über
            das Formular nicht beantworten. Mehr dazu:{" "}
            <ExternalLink href="https://policies.google.com/privacy?hl=de">
              Datenschutzerklärung von Google
            </ExternalLink>
            .
          </p>
        </Block>

        <Block title="6. Speicher im Browser">
          <p>
            Wenn Sie die Sprache wechseln, speichert die Website Ihre Auswahl
            im lokalen Speicher Ihres Browsers („language“). Sie wird nicht an
            mich übertragen und bleibt, bis Sie sie im Browser löschen. Das ist
            erforderlich, um die gewünschte Sprache beizubehalten (§ 25 Abs. 2
            Nr. 2 TDDDG).
          </p>
          <p>
            Im geschützten Adminbereich werden zusätzlich Anmeldedaten im
            lokalen Speicher abgelegt. Das betrifft nur mich als Betreiber.
          </p>
        </Block>

        <Block title="7. Übermittlung in die USA">
          <p>
            Vercel und Render haben ihren Sitz in den USA. Auch bei Google und
            Cloudinary ist eine Verarbeitung dort möglich. Vercel, Render und
            Google sind nach eigenen Angaben unter dem EU-US Data Privacy
            Framework zertifiziert, für das ein Angemessenheitsbeschluss der
            EU-Kommission besteht (Art. 45 DSGVO). Den aktuellen Stand können
            Sie in der{" "}
            <ExternalLink href="https://www.dataprivacyframework.gov/list">
              offiziellen Liste
            </ExternalLink>{" "}
            prüfen.
          </p>
        </Block>

        <Block title="8. Speicherdauer">
          <p>
            Nachrichten lösche ich, sobald Ihr Anliegen abschließend geklärt
            ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
            Die Speicherdauer technischer Protokolle richtet sich nach den
            Vorgaben der genannten Anbieter.
          </p>
        </Block>

        <Block title="9. Links zu anderen Websites">
          <p>
            Diese Seite verlinkt auf GitHub und LinkedIn. Daten werden erst
            dorthin übertragen, wenn Sie einen Link anklicken. Danach gelten
            die Datenschutzbestimmungen des jeweiligen Anbieters.
          </p>
        </Block>

        <Block title="10. Ihre Rechte">
          <p>Sie haben nach der DSGVO das Recht auf:</p>
          <ul className="list-disc space-y-1 ps-6">
            <li>Auskunft über Ihre Daten (Art. 15)</li>
            <li>Berichtigung (Art. 16)</li>
            <li>Löschung (Art. 17)</li>
            <li>Einschränkung der Verarbeitung (Art. 18)</li>
            <li>Datenübertragbarkeit (Art. 20)</li>
          </ul>
          <p>Dafür genügt eine E-Mail an die oben genannte Adresse.</p>
          <p className="border border-white/20 p-4 text-white">
            <strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Verarbeite ich
            Ihre Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO, können Sie
            aus Gründen, die sich aus Ihrer besonderen Situation ergeben,
            jederzeit widersprechen.
          </p>
          <p>
            Sie können sich außerdem bei einer Datenschutzbehörde beschweren,
            zum Beispiel bei der Landesbeauftragten für Datenschutz und
            Informationsfreiheit Nordrhein-Westfalen, Kavalleriestraße 2-4,
            40213 Düsseldorf,{" "}
            <ExternalLink href="https://www.ldi.nrw.de">
              www.ldi.nrw.de
            </ExternalLink>
            .
          </p>
          <p>
            Eine automatisierte Entscheidungsfindung oder ein Profiling findet
            nicht statt.
          </p>
        </Block>
      </article>
    </main>
  );
}
