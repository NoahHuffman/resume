import Link from "next/link";
import type { Project } from "../../data/portfolio";
import TagList from "../tag-list/tag-list";
import styles from "./project-card.module.scss";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={styles["project-card"]}>
      <div className={styles["project-card_top"]}>
        <p className={styles["project-card_eyebrow"]}>{project.eyebrow}</p>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className={styles["project-card_live"]}
            title={
              project.liveNote
                ? `${project.liveLabel} (${project.liveNote})`
                : project.liveLabel
            }
          >
            <span
              className={styles["project-card_live-dot"]}
              aria-hidden="true"
            />
            Live
          </a>
        )}
      </div>

      <h3 className={styles["project-card_title"]}>
        <Link href={project.href} className={styles["project-card_title-link"]}>
          {project.title}
        </Link>
      </h3>

      <p className={styles["project-card_summary"]}>{project.summary}</p>

      <div className={styles["project-card_tags"]}>
        <TagList items={project.tags} label={`${project.title} technologies`} />
      </div>

      <div className={styles["project-card_footer"]}>
        <Link href={project.href} className={styles["project-card_cta"]}>
          {project.ctaLabel}
          <span aria-hidden="true">&rarr;</span>
        </Link>
        {project.liveUrl && project.liveLabel && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className={styles["project-card_external"]}
          >
            {project.liveLabel}
            <span aria-hidden="true">&#8599;</span>
          </a>
        )}
      </div>
    </article>
  );
}
