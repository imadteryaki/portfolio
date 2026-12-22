import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import localProjects from "../data/projects";

function Projects() {
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language.startsWith("ar");

  const language = i18n.language.slice(0, 2);

  // Projects added through the admin dashboard are appended once the API answers.
  const [remoteProjects, setRemoteProjects] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${import.meta.env.VITE_API_URL}/projects`, {
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : []))
      .then((data) => {
        const list = Array.isArray(data) ? data : data.projects;
        setRemoteProjects(Array.isArray(list) ? list : []);
      })
      .catch(() => {
        // The built-in projects are already on screen.
      });

    return () => controller.abort();
  }, []);

  const localGithubUrls = localProjects.map((project) => project.github);

  const projects = [
    ...localProjects.map((project) => ({
      ...project,
      description: project.description[language] || project.description.en,
    })),
    ...remoteProjects.filter(
      (project) => !localGithubUrls.includes(project.github)
    ),
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 35,
      scale: 0.97,
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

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
        <Reveal direction="up" distance={40}>
          <div className="text-center">
            <h2
              className="
                mt-3
                text-4xl
                font-bold
                text-white
                md:text-5xl
              "
            >
              {t("featured_projects")}
            </h2>

            <p
              className="
                mx-auto
                mt-6
                max-w-2xl
                leading-relaxed
                text-white/60
              "
            >
              {t("projects_description")}
            </p>
          </div>
        </Reveal>

          <Reveal
            direction="up"
            distance={45}
            delay={0.12}
          >
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{
                once: true,
                amount: 0.15,
              }}
              className="
  mt-12
  grid
  items-stretch
  gap-6
  md:grid-cols-2
  xl:grid-cols-3
"
            >
              {projects.map((project) => (
                <motion.div
                  key={project.id || project._id}
                  variants={itemVariants}
                  className="h-full"
                >
                  <ProjectCard {...project} />
                </motion.div>
              ))}
            </motion.div>
          </Reveal>
      </div>
    </section>
  );
}

export default Projects;