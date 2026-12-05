import { ExternalLink, Github, GraduationCap } from "lucide-react"
import { education } from "../data/education"
import Reveal from "./ui/Reveal"
import Section from "./ui/Section"

const icons = {
    external: ExternalLink,
    github: Github,
}

export default function Education() {
    const { degree, learning } = education

    return (
        <Section id="education" title="Education & learning">
            <div className="grid gap-4 lg:grid-cols-2">
                <Reveal as="article" className="rounded-3xl border border-border/70 bg-card-gradient p-5 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_0_40px_rgba(34,197,94,0.26)] sm:p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border/70 bg-surface/50 text-primary-alt">
                        <GraduationCap size={20} aria-hidden="true" />
                    </span>

                    <h3 className="mt-5 font-display text-xl font-semibold text-natural sm:text-2xl">
                        {degree.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-primary">
                        {degree.institution}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                        <span className="rounded-full border border-border/70 bg-background/40 px-3 py-1.5 text-xs font-medium text-primary-alt">
                            {degree.period}
                        </span>
                        <span className="rounded-full border border-border/70 bg-background/40 px-3 py-1.5 text-xs font-medium text-subtitle">
                            {degree.detail}
                        </span>
                    </div>
                </Reveal>

                <Reveal as="article" delay={100} className="rounded-3xl border border-border/70 bg-card-gradient p-5 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_0_40px_rgba(34,197,94,0.26)] sm:p-7">
                    <h3 className="font-display text-xl font-semibold text-natural sm:text-2xl">
                        {learning.title}
                    </h3>

                    <ul className="mt-5">
                        {learning.items.map((item) => {
                            const Icon = item.link ? icons[item.link.icon] : null

                            return (
                                <li
                                    key={item.title}
                                    className="border-b border-border/40 py-4 first:pt-0 last:border-none last:pb-0"
                                >
                                    <p className="text-sm font-medium text-natural">
                                        {item.title}
                                    </p>
                                    <p className="mt-1 text-sm text-subtitle">
                                        {item.detail}
                                    </p>

                                    {item.link && (
                                        <a
                                            href={item.link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-2 flex min-h-11 w-fit items-center gap-1.5 text-sm font-medium text-primary transition hover:text-primary-alt"
                                        >
                                            {item.link.label}
                                            <Icon
                                                size={14}
                                                aria-hidden="true"
                                            />
                                        </a>
                                    )}
                                </li>
                            )
                        })}
                    </ul>
                </Reveal>
            </div>
        </Section>
    )
}
