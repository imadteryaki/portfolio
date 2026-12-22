import { useTranslation } from "react-i18next";
import { FiFileText } from "react-icons/fi";

const career = [
  {
    period: "02/2026 –",
    current: true,
    company: "Autoverwertung Wuppertal",
    roleKey: "career_role_ecommerce",
  },
  {
    period: "12/2023 – 09/2024",
    company: "Randstad Professional Solutions",
    roleKey: "career_role_developer",
  },
  {
    period: "11/2022 – 11/2023",
    company: "DCI Digital Career Institute",
    roleKey: "career_role_training",
  },
];

function Hero({ onOpenCV }) {
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language.startsWith("ar");

  return (
    <section className="bg-[#050816] pb-8 pt-36 md:pt-44">
      <div
        className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[1.4fr_1fr] md:items-end"
        dir={isArabic ? "rtl" : "ltr"}
      >
        <div>
          <p className="mb-4 text-lg text-orange-400">{t("hero_greeting")}</p>

          <h1 className="text-5xl font-bold tracking-tight text-white lg:text-6xl">
            {t("hero_title")}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            {t("hero_description")}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={onOpenCV}
              className="inline-flex items-center gap-2 rounded-full bg-[#C2410C] px-7 py-3 font-semibold text-white transition-colors hover:bg-[#9A3412]"
            >
              <FiFileText size={18} aria-hidden="true" />
              {t("view_cv")}
            </button>

            <a
              href="#projects"
              className="inline-flex items-center rounded-full border border-white/20 px-7 py-3 font-semibold text-white transition-colors hover:border-orange-500 hover:text-orange-400"
            >
              {t("projects")}
            </a>
          </div>
        </div>

        <ol className="divide-y divide-white/10 border-y border-white/10">
          {career.map((station) => (
            <li key={station.company} className="py-4">
              <p className="text-sm text-white/60">
                <span dir="ltr">{station.period}</span>
                {station.current && ` ${t("career_today")}`}
              </p>
              <p className="mt-1 font-semibold text-white">{station.company}</p>
              <p className="text-white/70">{t(station.roleKey)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Hero;
