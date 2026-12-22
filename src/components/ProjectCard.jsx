import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { useTranslation } from "react-i18next";

const linkClass =
  "inline-flex items-center gap-2 py-1 text-sm font-semibold text-orange-400 transition-colors hover:text-orange-300";

function ProjectCard({
  title,
  description,
  technologies = [],
  status = "planned",
  image,
  github,
  liveDemo,
}) {
  const { t } = useTranslation();

  const statusLabels = {
    planned: t("project.statuses.planned"),
    "in-development": t("project.statuses.inDevelopment"),
    completed: t("project.statuses.completed"),
  };

  const statusStyles = {
    planned: "border-blue-400/20 bg-blue-400/10 text-blue-300",
    "in-development":
      "border-orange-400/20 bg-orange-400/10 text-orange-300",
    completed: "border-green-400/20 bg-green-400/10 text-green-300",
  };

  const currentStatus = statusLabels[status] || status;

  return (
    <motion.article
      whileHover={{
        y: -6,
      }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="
        group
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-white/10
        bg-white/5
        transition-colors
        duration-300
        hover:border-orange-500/30
        hover:bg-white/[0.07]
      "
    >
      {/* Project Image */}

      {image && (
        <div className="aspect-video overflow-hidden border-b border-white/10">
          <img
            src={image}
            alt={`${title}: Screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      {/* Project Content */}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3
            className="
              min-w-0
              flex-1
              text-xl
              font-bold
              leading-snug
              text-white
            "
          >
            {title}
          </h3>

          <span
            className={`
              shrink-0
              whitespace-nowrap
              rounded-full
              border
              px-2.5
              py-1
              text-[11px]
              font-semibold
              ${statusStyles[status] || statusStyles.planned}
            `}
          >
            {currentStatus}
          </span>
        </div>

        <p
          className="
            mt-3
            whitespace-pre-line
            text-sm
            leading-6
            text-white/60
          "
        >
          {description}
        </p>

        {/* Technologies */}

        {technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {technologies.map((tech, index) => (
              <span
                key={`${tech}-${index}`}
                className="
                  rounded-md
                  border
                  border-white/10
                  bg-white/5
                  px-2.5
                  py-1
                  text-xs
                  text-white/70
                "
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {(github || liveDemo) && (
          <div className="mt-auto flex flex-wrap gap-5 pt-5">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title}: GitHub`}
                className={linkClass}
              >
                <FiGithub size={17} aria-hidden="true" />
                GitHub
              </a>
            )}

            {liveDemo && (
              <a
                href={liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title}: Live`}
                className={linkClass}
              >
                <FiExternalLink size={17} aria-hidden="true" />
                Live
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default ProjectCard;