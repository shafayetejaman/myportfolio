import { BookOpen, ExternalLink, Github, GraduationCap } from "lucide-react"
import { education } from "../data/education"
import { usePowerCableCard } from "./powerCableContext"
import Reveal from "./ui/Reveal"
import Section from "./ui/Section"

const icons = {
    external: ExternalLink,
    github: Github,
}

export default function Education() {
    const { degree, learning } = education
    const degreeCard = usePowerCableCard(0)
    const learningCard = usePowerCableCard(1)

    return (
        <Section id="education" title="Education & learning">
            <div className="flex flex-col gap-4 lg:gap-16">
                <Reveal
                    as="article"
                    data-cable-anchor="0.5"
                    ready={degreeCard.ready}
                    revealOnReady={degreeCard.revealOnReady}
                    onVisible={degreeCard.onVisible}
                    className="rounded-3xl border border-border/70 bg-card-gradient p-5 text-center hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_0_40px_rgba(34,197,94,0.26)] sm:p-7 sm:text-left lg:w-1/2 lg:self-start"
                >
                    <div className="flex flex-col items-center gap-3 sm:flex-row">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border/70 bg-surface/50 text-primary-alt">
                            <GraduationCap size={20} aria-hidden="true" />
                        </span>
                        <p className="font-display text-xl font-semibold text-natural sm:text-2xl">
                            Education
                        </p>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-natural sm:text-2xl">
                        {degree.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-primary">
                        {degree.institution}
                    </p>

                    <div className="mt-5 space-y-3">
                        <p>
                            <span className="inline-flex rounded-full border border-border/70 bg-background/40 px-3 py-1.5 text-xs font-medium text-primary-alt">
                                {degree.period}
                            </span>
                        </p>
                        <p className="text-sm text-subtitle">
                            <span className="font-medium text-subtitle/90">
                                CGPA
                            </span>{" "}
                            <span className="font-display text-xl font-semibold text-primary">
                                {degree.cgpa}
                            </span>
                            <span className="text-subtitle">
                                {" "}
                                / {degree.cgpaScale}
                            </span>
                            <span className="ml-2 text-subtitle/80">
                                ({degree.cgpaNote})
                            </span>
                        </p>
                    </div>
                </Reveal>

                <Reveal
                    as="article"
                    data-cable-anchor="0.3,0.7"
                    ready={learningCard.ready}
                    revealOnReady={learningCard.revealOnReady}
                    onVisible={learningCard.onVisible}
                    className="rounded-3xl border border-border/70 bg-card-gradient p-5 text-center hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_0_40px_rgba(34,197,94,0.26)] sm:p-7 sm:text-left lg:w-1/2 lg:self-end"
                >
                    <div className="flex flex-col items-center gap-3 sm:flex-row">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border/70 bg-surface/50 text-primary-alt">
                            <BookOpen size={20} aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-xl font-semibold text-natural sm:text-2xl">
                            {learning.title}
                        </h3>
                    </div>

                    <ul className="mt-5">
                        {learning.items.map((item, index) => {
                            const Icon = item.link
                                ? icons[item.link.icon]
                                : null

                            return (
                                <li
                                    key={item.title}
                                    className="learning-item border-b border-border/40 py-4 first:pt-0 last:border-none last:pb-0"
                                    style={{
                                        "--item-delay": `${160 + index * 140}ms`,
                                    }}
                                >
                                    <p className="text-sm font-medium text-natural">
                                        {item.title}
                                    </p>
                                    <div className="mt-1 flex flex-col items-center gap-1 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-3 sm:gap-y-1">
                                        <span className="text-subtitle">
                                            {item.detail}
                                        </span>
                                        {item.link && (
                                            <a
                                                href={item.link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex min-h-11 items-center gap-1.5 font-medium text-primary transition hover:text-primary-alt sm:ml-auto"
                                            >
                                                {item.link.label}
                                                <Icon
                                                    size={14}
                                                    aria-hidden="true"
                                                />
                                            </a>
                                        )}
                                    </div>
                                </li>
                            )
                        })}
                    </ul>
                </Reveal>
            </div>
        </Section>
    )
}
