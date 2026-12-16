import type { Metadata } from "next";
import ProjectDetail from "../../components/project-detail/project-detail";
import { getProjectBySlug } from "../../data/portfolio";

const project = getProjectBySlug("route-collect");

export const metadata: Metadata = {
  title: `${project.title} | Noah Huffman`,
  description: project.summary,
};

export default function RouteCollectPage() {
  return <ProjectDetail project={project} />;
}
