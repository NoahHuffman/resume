import Link from "next/link";
import type { Project } from "../../data/portfolio";
import PageHeading from "../page-heading/page-heading";
import ResumeCard from "../resume-card/resume-card";
import ResumeSection from "../resume-section/resume-section";
import TagList from "../tag-list/tag-list";
import styles from "./project-detail.module.scss";

type ProjectDetailProps = {
  project: Project;
};

export default function ProjectDetail({ project }: ProjectDetailProps) {
  return (
    <main id="top" className={styles["project-detail"]}>
      <div className={styles["project-detail_header"]}>
        <Link href="/#projects" className={styles["project-detail_back"]}>
          <span aria-hidden="true">&larr;</span> Back to projects
        </Link>
        <PageHeading
          id={`${project.slug}-title`}
          eyebrow={project.eyebrow}
          title={project.title}
          description={project.description}
        >
          <div className={styles["project-detail_meta"]}>
            <TagList
              items={project.tags}
              label={`${project.title} technologies`}
            />
            {project.liveUrl && project.liveLabel && (
              <div className={styles["project-detail_live-row"]}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={styles["project-detail_live-button"]}
                >
                  Open {project.liveLabel}
                  <span aria-hidden="true">&#8599;</span>
                </a>
                {project.liveNote && (
                  <span className={styles["project-detail_live-note"]}>
                    {project.liveNote}
                  </span>
                )}
              </div>
            )}
          </div>
        </PageHeading>
      </div>

      <ResumeSection id="capabilities-heading" number="01" title="WHAT IT DOES">
        <ul className={styles["project-detail_list"]}>
          {project.capabilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </ResumeSection>

      <ResumeSection
        id="architecture-heading"
        number="02"
        title="ARCHITECTURE & STACK"
      >
        <div className={styles["project-detail_grid"]}>
          {project.architecture.map((part) => (
            <ResumeCard key={part.title} label={part.label} title={part.title}>
              <p>{part.description}</p>
            </ResumeCard>
          ))}
        </div>
      </ResumeSection>
    </main>
  );
}
