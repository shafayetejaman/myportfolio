import { ArrowUp, ExternalLink } from "lucide-react"
import { problemSolvingProfiles, stats } from "../data/stats"
import CountUp from "./ui/CountUp"
import Reveal from "./ui/Reveal"

function BrandIcon({ name }) {
    if (name === "leetcode") {
        return (
            <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-4 w-4"
            >
                <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
            </svg>
        )
    }

    return null
}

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
                    {stats.map((stat, index) => {
                        const icon = stat.icon
                        const isBrandIcon = typeof icon === "string"
                        const Icon = !isBrandIcon ? icon : null
                        const isTopDetail =
                            typeof stat.detail === "string" &&
                            stat.detail.startsWith("Top ")

                        return (
                            <Reveal
                                key={stat.label}
                                as="article"
                                delay={index * CARD_STAGGER}
                                className="reveal-up stat-card relative rounded-2xl border border-border/70 bg-card-gradient p-4 text-center hover:-translate-y-1.5 hover:border-primary/50 sm:p-5 sm:text-left"
                            >
                                {icon ? (
                                    <div className="mx-auto mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary-alt sm:absolute sm:right-4 sm:top-4 sm:mx-0 sm:mb-0">
                                        {isBrandIcon ? (
                                            <BrandIcon name={icon} />
                                        ) : (
                                            Icon && (
                                                <Icon
                                                    size={16}
                                                    aria-hidden="true"
                                                />
                                            )
                                        )}
                                    </div>
                                ) : null}
                                <p className="font-display text-3xl font-semibold tracking-tight text-natural tabular-nums sm:text-4xl">
                                    <CountUp
                                        value={stat.value}
                                        delay={index * CARD_STAGGER}
                                    />
                                </p>
                                <p className="mt-2 text-sm font-medium leading-snug text-subtitle">
                                    {stat.label}
                                </p>
                                <p className="mt-1 flex items-center justify-center gap-1 text-xs text-primary-alt sm:justify-start">
                                    {isTopDetail ? (
                                        <ArrowUp
                                            size={12}
                                            aria-hidden="true"
                                            className="shrink-0"
                                        />
                                    ) : null}
                                    <span>{stat.detail}</span>
                                </p>
                            </Reveal>
                        )
                    })}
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
