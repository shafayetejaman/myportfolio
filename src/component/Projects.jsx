import { ExternalLink, FolderGit2, Github, GraduationCap, Server, Wrench } from "lucide-react"
import { projects } from "../data/projects"
import { getToolIcon } from "./TechIcons"
import Reveal from "./ui/Reveal"
import Section from "./ui/Section"
import Typewriter from "./ui/Typewriter"

const icons = {
    external: ExternalLink,
    github: Github,
}

const projectIcons = {
    "OnlineTeacher.com": GraduationCap,
    "HTTP Server From Scratch": Server,
}

export default function Projects() {
    return (
        <Section id="projects" title="Projects">
            <div className="grid gap-4 md:grid-cols-2">
                {projects.map((project, index) => {
                    const ProjectIcon = projectIcons[project.title] || FolderGit2

                    return (
                    <Reveal
                        key={project.title}
                        as="article"
                        delay={index * 100}
                        className="flex h-full flex-col items-center rounded-3xl border border-border/70 bg-card-gradient p-5 text-center hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_0_45px_rgba(34,197,94,0.3)] sm:items-start sm:p-7 sm:text-left"
                    >
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border/70 bg-surface/50 text-primary-alt">
                            <ProjectIcon size={20} aria-hidden="true" />
                        </span>

                        <h3 className="mt-5 font-display text-xl font-semibold text-natural sm:text-2xl">
                            {project.title}
                        </h3>
                        <Typewriter
                            text={project.description}
                            className="mt-3 text-sm leading-6 text-subtitle"
                            delay={index * 300 + 250}
                        />

                        <ul className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
                            {project.tech.map((tech) => {
                                const Icon = getToolIcon(tech) || Wrench

                                return (
                                    <li
                                        key={tech}
                                        className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/40 px-3 py-1.5 text-xs font-medium text-primary-alt transition-transform duration-200 hover:-translate-y-1"
                                    >
                                        <span className="flex h-4 w-4 shrink-0 items-center justify-center text-primary">
                                            <Icon className="h-4 w-4" />
                                        </span>
                                        <span>{tech}</span>
                                    </li>
                                )
                            })}
                        </ul>

                        <div className="mt-auto flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-1 border-t border-border/50 pt-4 sm:justify-start">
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
                    )
                })}
            </div>
        </Section>
    )
}
