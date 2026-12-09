import {
    Bot,
    BriefcaseBusiness,
    Code2,
    ExternalLink,
    Fingerprint,
    Newspaper,
} from "lucide-react"
import { experience } from "../data/experience"
import { getToolIcon } from "./TechIcons"
import Reveal from "./ui/Reveal"
import Section from "./ui/Section"
import Typewriter from "./ui/Typewriter"

const icons = {
    biometric: Fingerprint,
    fingerprint: Fingerprint,
    newspaper: Newspaper,
    bot: Bot,
}

// Inner project cards reveal one after another instead of overlapping.
// The stagger matches the reveal duration plus a short gap, so only one
// card is moving at a time.
const INNER_REVEAL_DURATION = 600
const INNER_REVEAL_GAP = 100

export default function Experience() {
    return (
        <Section id="experience" title="Experience">
            <div className="space-y-4">
                {experience.map((job, jobIndex) => (
                    <Reveal
                        key={`${job.role}-${job.company}`}
                        as="article"
                        delay={jobIndex * 100}
                        className="rounded-3xl border border-border/70 bg-card-gradient p-5 hover:-translate-y-1.5 hover:border-primary/45 hover:shadow-[0_0_45px_rgba(34,197,94,0.24)] sm:p-7 lg:p-8"
                    >
                        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
                            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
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
                            {job.projects.map((project, index) => {
                                const Icon = icons[project.icon]

                                return (
                                    <Reveal
                                        key={project.title}
                                        as="article"
                                        delay={
                                            index *
                                            (INNER_REVEAL_DURATION +
                                                INNER_REVEAL_GAP)
                                        }
                                        duration={INNER_REVEAL_DURATION}
                                        className="flex h-full flex-col items-center rounded-2xl border border-border/60 bg-background/45 p-5 text-center hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_0_28px_rgba(34,197,94,0.2)] sm:items-start sm:text-left"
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
                                        <Typewriter
                                            text={project.description}
                                            className="mt-2 text-sm leading-6 text-subtitle"
                                            delay={index * 700 + 450}
                                        />

                                        {project.tools?.length ? (
                                            <ul
                                                className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start"
                                                aria-label="Tools used"
                                            >
                                                {project.tools.map((tool) => {
                                                    const ToolIcon =
                                                        getToolIcon(tool) || Code2

                                                    return (
                                                        <li
                                                            key={tool}
                                                            className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface/35 px-2.5 py-1 text-[11px] font-medium text-primary-alt transition-transform duration-200 hover:-translate-y-1"
                                                        >
                                                            <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center text-primary">
                                                                <ToolIcon className="h-3.5 w-3.5" />
                                                            </span>
                                                            <span>{tool}</span>
                                                        </li>
                                                    )
                                                })}
                                            </ul>
                                        ) : null}

                                        {project.link && (
                                            <a
                                                href={project.link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="mt-auto flex min-h-11 items-center justify-center gap-1.5 pt-4 text-sm font-medium text-primary transition hover:text-primary-alt sm:justify-start"
                                            >
                                                {project.link.label}
                                                <ExternalLink
                                                    size={14}
                                                    aria-hidden="true"
                                                />
                                            </a>
                                        )}
                                    </Reveal>
                                )
                            })}
                        </div>
                    </Reveal>
                ))}
            </div>
        </Section>
    )
}
