import { ExternalLink } from "lucide-react"
import { problemSolvingProfiles, stats } from "../data/stats"
import CountUp from "./ui/CountUp"
import Reveal from "./ui/Reveal"

// Cards rise one after another, left to right.
const CARD_STAGGER = 140

export default function Stats({ alert = false }) {
    return (
        <section
            aria-label="Career highlights"
            className={`pb-4 sm:pb-6 ${alert ? "hero-alert" : ""}`}
        >
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                    {stats.map((stat, index) => (
                        <Reveal
                            key={stat.label}
                            as="article"
                            delay={index * CARD_STAGGER}
                            className="reveal-up stat-card rounded-2xl border border-border/70 bg-card-gradient p-4 text-center hover:-translate-y-1.5 hover:border-primary/50 sm:p-5 sm:text-left"
                        >
                            <p className="font-display text-3xl font-semibold tracking-tight text-natural tabular-nums sm:text-4xl">
                                <CountUp
                                    value={stat.value}
                                    delay={index * CARD_STAGGER}
                                />
                            </p>
                            <p className="mt-2 text-sm font-medium text-subtitle">
                                {stat.label}
                            </p>
                            <p className="mt-1 text-xs text-primary-alt">
                                {stat.detail}
                            </p>
                        </Reveal>
                    ))}
                </div>

                <Reveal
                    delay={stats.length * CARD_STAGGER}
                    className="mt-4 flex flex-col items-center gap-y-2 rounded-2xl border border-border/50 bg-surface/20 px-4 py-3 text-center sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-1 sm:px-5 sm:text-left"
                >
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                        Profiles
                    </p>
                    <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:justify-start">
                        {problemSolvingProfiles.map((profile) => (
                            <li key={profile.label}>
                                <a
                                    href={profile.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex min-h-11 items-center gap-1.5 text-sm font-medium text-subtitle transition hover:text-primary-alt"
                                >
                                    {profile.label}
                                    <ExternalLink
                                        size={14}
                                        aria-hidden="true"
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </section>
    )
}
