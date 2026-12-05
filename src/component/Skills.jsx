import { skills } from "../data/skills"
import Reveal from "./ui/Reveal"
import Section from "./ui/Section"
import Tag from "./ui/Tag"

export default function Skills() {
    return (
        <Section id="skills" title="Skills">
            <div className="grid gap-4 sm:grid-cols-2">
                {skills.map((group, index) => (
                    <Reveal
                        key={group.title}
                        as="article"
                        delay={index * 90}
                        className="rounded-2xl border border-border/70 bg-card-gradient p-5 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_0_36px_rgba(34,197,94,0.26)] sm:p-6"
                    >
                        <h3 className="font-display text-lg font-semibold text-natural">
                            {group.title}
                        </h3>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {group.items.map((skill) => (
                                <Tag key={skill}>{skill}</Tag>
                            ))}
                        </ul>
                    </Reveal>
                ))}
            </div>
        </Section>
    )
}
