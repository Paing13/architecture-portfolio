import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
export function ProjectCard({ project, featured = false, archive = false }: { project: Project; featured?: boolean; archive?: boolean }) { return <Link href={`/projects/${project.slug}`} className={`project-card ${featured ? "featured" : ""} ${archive ? "archive" : ""}`}><div className="project-visual" style={{ backgroundImage: `url(${project.image})` }} /><div className="project-caption"><span>{project.type} · {project.year}</span><h3>{project.title}</h3><p>{project.location}</p><ArrowUpRight size={18} /></div></Link>; }
