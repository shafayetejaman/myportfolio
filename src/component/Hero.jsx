import { ArrowRight } from "lucide-react"
import { profile } from "../data/profile"
import Button from "./ui/Button"
import Orbit from "./Orbit"
import ProfileLinks from "./ProfileLinks"

export default function Hero() {
    return (
        <section
            id="about"
            aria-labelledby="about-title"
            className="relative scroll-mt-24 overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-[620px] w-[820px] -translate-x-1/2 bg-hero-glow"
            />

            <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
                <div>
                    <p className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">
                        <span
                            aria-hidden="true"
                            className="h-px w-8 bg-primary"
                        />
                        {profile.role}
                    </p>

                    <h1
                        id="about-title"
                        className="mt-5 max-w-2xl font-display text-[46px] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-[76px]"
                    >
                        <span className="inline-block bg-name-gradient bg-clip-text text-transparent">
                            {profile.name}
                        </span>
                    </h1>

                    <p className="mt-7 max-w-xl text-lg leading-8 text-subtitle sm:text-xl">
                        {profile.intro}
                    </p>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <Button href="#projects">
                            View my projects
                            <ArrowRight size={18} aria-hidden="true" />
                        </Button>
                        <Button href="#contact" variant="outline">
                            Get in touch
                        </Button>
                    </div>

                    <ProfileLinks variant="text" className="mt-6" />
                </div>

                <div className="flex justify-center lg:justify-end">
                    <Orbit />
                </div>
            </div>
        </section>
    )
}
