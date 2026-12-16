import type { Metadata } from "next";
import Link from "next/link";
import AppDemo from "../components/app-demo/app-demo";
import PageHeading from "../components/page-heading/page-heading";
import TagList from "../components/tag-list/tag-list";
import { getProjectBySlug } from "../data/portfolio";
import styles from "./page.module.scss";

const project = getProjectBySlug("sign-tracker");

export const metadata: Metadata = {
  title: "Sign Tracker | Noah Huffman",
  description:
    "A React Native app built for a junk removal crew to track signs, attach photos, organize jobs, and share updates.",
};

export default function SignTrackerPage() {
  return (
    <main id="top" className={styles["sign-tracker-page"]}>
      <div>
        <Link href="/#projects" className={styles["sign-tracker-page_back"]}>
          <span aria-hidden="true">&larr;</span> Back to projects
        </Link>
        <PageHeading
          id="sign-tracker-title"
          eyebrow={project.eyebrow}
          title={project.title}
          description="I built this mobile app for a junk removal crew to track their signs on a shared map. The crew can add locations and photos, group signs by job, share real-time updates, and order stops for a route."
        >
          <TagList items={project.tags} label="Technologies" />
        </PageHeading>
        <ul className={styles["sign-tracker-page_list"]}>
          {project.capabilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <AppDemo />
    </main>
  );
}
