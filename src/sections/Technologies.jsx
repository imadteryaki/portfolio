import { useTranslation } from "react-i18next";

import {
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa";

import {
  SiExpress,
  SiFlask,
  SiGooglebigquery,
  SiJavascript,
  SiMongodb,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";

import { TbSql } from "react-icons/tb";

import Reveal from "../components/Reveal";

const technologyGroups = [
  {
    titleKey: "tech_frontend",
    technologies: [
      {
        name: "HTML5",
        icon: FaHtml5,
        color: "#E34F26",
      },
      {
        name: "CSS3",
        icon: FaCss3Alt,
        color: "#1572B6",
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
        color: "#F7DF1E",
      },
      {
        name: "React",
        icon: FaReact,
        color: "#61DAFB",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        color: "#38BDF8",
      },
      {
        name: "Vite",
        icon: SiVite,
        color: "#646CFF",
      },
    ],
  },
  {
    titleKey: "tech_backend",
    technologies: [
      {
        name: "Node.js",
        icon: FaNodeJs,
        color: "#5FA04E",
      },
      {
        name: "Express.js",
        icon: SiExpress,
        color: "#FFFFFF",
      },
      {
        name: "Python",
        icon: FaPython,
        color: "#3776AB",
      },
      {
        name: "Flask",
        icon: SiFlask,
        color: "#FFFFFF",
      },
    ],
  },
  {
    titleKey: "tech_databases",
    technologies: [
      {
        name: "SQL",
        icon: TbSql,
        color: "#F29111",
      },
      {
        name: "Google BigQuery",
        icon: SiGooglebigquery,
        color: "#4285F4",
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
        color: "#47A248",
      },
    ],
  },
  {
    titleKey: "tech_tools",
    technologies: [
      {
        name: "Git",
        icon: FaGitAlt,
        color: "#F05032",
      },
      {
        name: "GitHub",
        icon: FaGithub,
        color: "#FFFFFF",
      },
    ],
  },
];

function Technologies() {
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language.startsWith("ar");

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#050816]
        pt-24
      "
    >
      <div
        className="relative mx-auto max-w-6xl px-6"
        dir={isArabic ? "rtl" : "ltr"}
      >
        {/* Section Heading */}

        <Reveal
          direction={isArabic ? "left" : "right"}
          distance={40}
        >
          <div className="max-w-3xl">
            <h2
              className="
                mt-4
                text-4xl
                font-bold
                leading-tight
                text-white
                md:text-5xl
              "
            >
              {t("tech_title")}
            </h2>

            <p
              className="
                mt-6
                text-lg
                leading-relaxed
                text-white/60
              "
            >
              {t("tech_description")}
            </p>
          </div>
        </Reveal>

        <dl className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {technologyGroups.map((group) => (
            <div
              key={group.titleKey}
              className="grid gap-3 py-5 md:grid-cols-[220px_1fr]"
            >
              <dt className="font-semibold text-white">{t(group.titleKey)}</dt>
              <dd className="flex flex-wrap gap-x-7 gap-y-3">
                {group.technologies.map(({ name, icon: Icon, color }) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-2 text-white/80"
                  >
                    <Icon size={20} style={{ color }} aria-hidden="true" />
                    {name}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Technologies;