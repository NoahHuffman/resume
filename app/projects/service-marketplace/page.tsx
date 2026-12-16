import type { Metadata } from "next";
import ProjectDetail from "../../components/project-detail/project-detail";
import { getProjectBySlug } from "../../data/portfolio";

const project = getProjectBySlug("service-marketplace");

export const metadata: Metadata = {
  title: `${project.title} | Noah Huffman`,
  description: project.summary,
};

export default function ServiceMarketplacePage() {
  return <ProjectDetail project={project} />;
}
