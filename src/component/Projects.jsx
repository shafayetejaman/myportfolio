import { ExternalLink, FolderGit2, Github } from "lucide-react"
import { projects } from "../data/projects"
import Reveal from "./ui/Reveal"
import Section from "./ui/Section"
import Tag from "./ui/Tag"

const icons = {
    external: ExternalLink,
    github: Github,
}

export default function Projects() {
    return (
        <Section id="projects" title="Projects">
            <div className="grid gap-4 md:grid-cols-2">
                {projects.map((project, index) => (
                    <Reveal
                        key={project.title}
                        as="article"
                        delay={index * 100}
                        className="flex h-full flex-col rounded-3xl border border-border/70 bg-card-gradient p-5 hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_0_45px_rgba(34,197,94,0.3)] sm:p-7"
                    >
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border/70 bg-surface/50 text-primary-alt">
                            <FolderGit2 size={20} aria-hidden="true" />
                        </span>

                        <h3 className="mt-5 font-display text-xl font-semibold text-natural sm:text-2xl">
                            {project.title}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-subtitle">
                            {project.description}
                        </p>

                        <ul className="mt-5 flex flex-wrap gap-2">
                            {project.tech.map((tech) => (
                                <Tag key={tech}>{tech}</Tag>
                            ))}
                        </ul>

                        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-border/50 pt-4">
                            {project.links.map((link) => {
                                const Icon = icons[link.icon]

                                return (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary transition hover:text-primary-alt"
                                    >
                                        <Icon size={16} aria-hidden="true" />
                                        {link.label}
                                    </a>
                                )
                            })}
                        </div>
                    </Reveal>
                ))}
            </div>
        </Section>
    )
}
