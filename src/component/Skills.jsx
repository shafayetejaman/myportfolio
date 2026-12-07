import { Code2 } from "lucide-react"
import { skills } from "../data/skills"
import { getToolIcon } from "./TechIcons"
import Reveal from "./ui/Reveal"
import Section from "./ui/Section"

export default function Skills() {
    return (
        <Section id="skills" title="Skills" className="overflow-x-clip">
            <div className="grid gap-4 sm:grid-cols-2">
                {skills.map((group, index) => (
                    <Reveal
                        key={group.title}
                        as="article"
                        delay={index * 90}
                        className="overflow-x-clip rounded-2xl border border-border/70 bg-card-gradient p-5 text-center hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_0_36px_rgba(34,197,94,0.26)] sm:p-6 sm:text-left"
                    >
                        <h3 className="font-display text-lg font-semibold text-natural">
                            {group.title}
                        </h3>
                        <ul className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                            {group.items.map((skill, itemIndex) => {
                                const Icon = getToolIcon(skill) || Code2
                                // Even cards sit in the left column, odd
                                // cards in the right column, so each card's
                                // pills fly in from its own side of the
                                // screen as a staggered queue.
                                const fromLeft = index % 2 === 0

                                return (
                                    <li
                                        key={skill}
                                        className="skill-pill inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/40 px-3 py-1.5 text-xs font-medium text-primary-alt transition-transform duration-200 hover:-translate-y-1"
                                        style={{
                                            "--pill-from": fromLeft
                                                ? "-70vw"
                                                : "70vw",
                                            "--pill-delay": `${itemIndex * 70}ms`,
                                        }}
                                    >
                                        <span className="flex h-4 w-4 shrink-0 items-center justify-center text-primary">
                                            <Icon className="h-4 w-4" />
                                        </span>
                                        <span>{skill}</span>
                                    </li>
                                )
                            })}
                        </ul>
                    </Reveal>
                ))}
            </div>
        </Section>
    )
}
