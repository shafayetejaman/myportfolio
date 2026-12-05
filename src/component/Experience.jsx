import {
    Bot,
    BriefcaseBusiness,
    ExternalLink,
    Fingerprint,
    Newspaper,
} from "lucide-react"
import { experience } from "../data/experience"
import Section from "./ui/Section"

const icons = {
    biometric: Fingerprint,
    fingerprint: Fingerprint,
    newspaper: Newspaper,
    bot: Bot,
}

export default function Experience() {
    return (
        <Section id="experience" title="Experience">
            <div className="space-y-4">
                {experience.map((job) => (
                    <article
                        key={`${job.role}-${job.company}`}
                        className="rounded-3xl border border-border/70 bg-card-gradient p-5 sm:p-7 lg:p-8"
                    >
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                            <div className="flex items-start gap-4">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border/70 bg-surface/50 text-primary-alt">
                                    <BriefcaseBusiness
                                        size={20}
                                        aria-hidden="true"
                                    />
                                </span>
                                <div>
                                    <h3 className="font-display text-xl font-semibold text-natural sm:text-2xl">
                                        {job.role}
                                    </h3>
                                    <p className="mt-1 text-sm font-medium text-primary">
                                        {job.company}
                                    </p>
                                </div>
                            </div>
                            <p className="w-fit rounded-full border border-border/70 bg-background/40 px-3 py-1.5 text-xs font-medium text-primary-alt">
                                {job.period}
                            </p>
                        </div>

                        <div className="mt-6 grid gap-3 md:grid-cols-3">
                            {job.projects.map((project) => {
                                const Icon = icons[project.icon]

                                return (
                                    <article
                                        key={project.title}
                                        className="flex h-full flex-col rounded-2xl border border-border/60 bg-background/45 p-5"
                                    >
                                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/60 bg-surface/40 text-primary-alt">
                                            <Icon
                                                size={18}
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <h4 className="mt-4 font-display text-base font-semibold text-natural">
                                            {project.title}
                                        </h4>
                                        <p className="mt-2 text-sm leading-6 text-subtitle">
                                            {project.description}
                                        </p>

                                        {project.link && (
                                            <a
                                                href={project.link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="mt-auto flex min-h-11 items-center gap-1.5 pt-4 text-sm font-medium text-primary transition hover:text-primary-alt"
                                            >
                                                {project.link.label}
                                                <ExternalLink
                                                    size={14}
                                                    aria-hidden="true"
                                                />
                                            </a>
                                        )}
                                    </article>
                                )
                            })}
                        </div>
                    </article>
                ))}
            </div>
        </Section>
    )
}
