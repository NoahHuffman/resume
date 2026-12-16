import type { Metadata } from "next";
import ProjectDetail from "../../components/project-detail/project-detail";
import { getProjectBySlug } from "../../data/portfolio";

const project = getProjectBySlug("budget");

export const metadata: Metadata = {
  title: `${project.title} | Noah Huffman`,
  description: project.summary,
};

export default function BudgetPage() {
  return <ProjectDetail project={project} />;
}
