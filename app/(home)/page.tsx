import Image from "next/image";
import Link from "next/link";
import headshot from "../assets/NDH-Headshot.jpg";
import ProjectCard from "../components/project-card/project-card";
import ResumeCard from "../components/resume-card/resume-card";
import TagList from "../components/tag-list/tag-list";
import { careerHighlights, projects, skillGroups } from "../data/portfolio";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <main id="top" className={styles["portfolio-home"]}>
      <section className={styles["hero"]} aria-labelledby="hero-title">
        <div className={styles["hero_grid"]}>
          <div className={styles["hero_intro"]}>
            <p className={styles["hero_eyebrow"]}>
              Chattanooga, TN &middot; Software Engineer II
            </p>
            <h1 id="hero-title" className={styles["hero_title"]}>
              Building full-stack web, mobile, and cloud software.
            </h1>
            <p className={styles["hero_description"]}>
              I&apos;m Noah Huffman, a full-stack engineer at Environmental
              Solutions Group building Angular and AWS services for a fleet
              platform used by 500+ waste companies. Outside of work, I design
              and ship end-to-end mobile and web apps with React Native,
              Next.js, Mapbox, and Supabase.
            </p>
            <div className={styles["hero_actions"]}>
              <Link href="/resume" className={styles["hero_primary"]}>
                View Resume <span aria-hidden="true">&rarr;</span>
              </Link>
              <a href="#projects" className={styles["hero_secondary"]}>
                Explore Projects
              </a>
              <a
                href="https://github.com/NoahHuffman"
                target="_blank"
                rel="noreferrer"
                className={styles["hero_text-link"]}
              >
                GitHub <span aria-hidden="true">&#8599;</span>
              </a>
              <a
                href="https://linkedin.com/in/noahhuffman05"
                target="_blank"
                rel="noreferrer"
                className={styles["hero_text-link"]}
              >
                LinkedIn <span aria-hidden="true">&#8599;</span>
              </a>
            </div>
          </div>

          <div className={styles["hero_portrait-wrap"]}>
            <Image
              src={headshot}
              alt="Portrait of Noah Huffman"
              className={styles["hero_portrait"]}
              priority
            />
          </div>
        </div>

        <dl className={styles["hero_highlights"]}>
          {careerHighlights.map((item) => (
            <div key={item.value} className={styles["hero_highlight"]}>
              <dt className={styles["hero_highlight-value"]}>{item.value}</dt>
              <dd className={styles["hero_highlight-label"]}>{item.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        id="projects"
        className={styles["section"]}
        aria-labelledby="projects-title"
      >
        <div className={styles["section_header"]}>
          <h2 id="projects-title" className={styles["section_heading"]}>
            <span className={styles["section_number"]}>01</span> / FEATURED
            PROJECTS
          </h2>
          <p className={styles["section_subtitle"]}>
            Production apps and full-stack systems built from architecture to
            deployment.
          </p>
        </div>
        <div className={styles["projects-grid"]}>
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section
        id="skills"
        className={styles["section"]}
        aria-labelledby="skills-title"
      >
        <div className={styles["section_header"]}>
          <h2 id="skills-title" className={styles["section_heading"]}>
            <span className={styles["section_number"]}>02</span> / SKILLS &amp;
            TECHNOLOGIES
          </h2>
          <p className={styles["section_subtitle"]}>
            Tools and platforms I use across frontend, mobile, cloud, and
            database layers.
          </p>
        </div>
        <div className={styles["skills-grid"]}>
          {skillGroups.map((group) => (
            <div key={group.title} className={styles["skill-group"]}>
              <h3 className={styles["skill-group_title"]}>{group.title}</h3>
              <TagList
                items={group.items}
                label={group.title}
                variant="filled"
              />
            </div>
          ))}
        </div>
      </section>

      <section
        className={styles["section"]}
        aria-labelledby="experience-summary-title"
      >
        <div className={styles["section_header"]}>
          <h2
            id="experience-summary-title"
            className={styles["section_heading"]}
          >
            <span className={styles["section_number"]}>03</span> / EXPERIENCE
          </h2>
        </div>
        <div className={styles["experience-grid"]}>
          <ResumeCard
            label="Mar 2023 — Present · Chattanooga, TN"
            title="Software Engineer II · Environmental Solutions Group"
          >
            <p>
              Promoted in March 2026. Build customer-facing Angular applications
              and TypeScript/AWS Lambda microservices (API Gateway, EventBridge,
              DynamoDB, CDK) for a fleet platform serving 500+ waste companies,
              and led the Angular v13 to v21 upgrade.
            </p>
          </ResumeCard>
          <ResumeCard
            author={{
              title: "Principal Member of Technical Staff",
              company: "Environmental Solutions Group",
            }}
          >
            <blockquote>
              &ldquo;Noah has been an outstanding ARK
              developer&mdash;contributing across the system, quickly learning
              what&apos;s needed, and reliably delivering. He delivered
              high-quality work on short notice that earned strong stakeholder
              praise.&rdquo;
            </blockquote>
          </ResumeCard>
        </div>
        <div className={styles["experience-cta"]}>
          <Link href="/resume" className={styles["experience-cta_link"]}>
            View full resume &amp; education{" "}
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
