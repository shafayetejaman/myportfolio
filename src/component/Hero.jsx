import { useEffect, useRef, useState } from "react"
import { ArrowRight, Download, Eye, X } from "lucide-react"
import { profile } from "../data/profile"
import Button from "./ui/Button"
import Orbit from "./Orbit"
import ProfileLinks from "./ProfileLinks"
import Reveal from "./ui/Reveal"

const RESUME_URL = "/resume-shafayet.pdf"
const RESUME_DOWNLOAD_NAME = "A.M-Shafayet-E-Jaman-Resume.pdf"
// Left reveal duration (700ms) + last delay (220ms) + small buffer
const ORBIT_START_DELAY = 1000

export default function Hero() {
    const [resumeOpen, setResumeOpen] = useState(false)
    const [orbitReady, setOrbitReady] = useState(false)
    const orbitTimerRef = useRef(null)

    useEffect(() => {
        if (!resumeOpen) return

        const onKeyDown = (event) => {
            if (event.key === "Escape") setResumeOpen(false)
        }

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        document.addEventListener("keydown", onKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            document.removeEventListener("keydown", onKeyDown)
        }
    }, [resumeOpen])

    useEffect(() => {
        return () => {
            if (orbitTimerRef.current) clearTimeout(orbitTimerRef.current)
        }
    }, [])

    const handleLeftReady = () => {
        if (orbitReady || orbitTimerRef.current) return
        orbitTimerRef.current = setTimeout(() => {
            setOrbitReady(true)
        }, ORBIT_START_DELAY)
    }

    return (
        <section
            id="about"
            aria-labelledby="about-title"
            className="relative scroll-mt-24 overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[-140px] h-[980px] w-[1500px] max-w-[160vw] -translate-x-1/2 bg-hero-glow"
            />

            <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
                <Reveal onVisible={handleLeftReady}>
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

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <Button
                            href="#projects"
                            variant="outline"
                            className="!bg-primary-alt/[0.16] backdrop-blur-md !border-primary/55 text-primary-alt shadow-[inset_0_1px_0_rgba(134,239,172,0.35),0_0_24px_rgba(34,197,94,0.12)]"
                        >
                            View my projects
                            <ArrowRight size={18} aria-hidden="true" />
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setResumeOpen(true)}
                        >
                            <Eye size={18} aria-hidden="true" />
                            <span className="inline-grid">
                                <span
                                    aria-hidden="true"
                                    className="invisible col-start-1 row-start-1"
                                >
                                    Preview resume
                                </span>
                                <span className="typewriter col-start-1 row-start-1 justify-self-start">
                                    Preview resume
                                </span>
                            </span>
                        </Button>
                        <Button href="#contact" variant="outline">
                            Get in touch
                        </Button>
                    </div>

                    <ProfileLinks variant="text" className="mt-6" />
                </Reveal>

                <div className="flex justify-center lg:justify-end">
                    <Orbit active={orbitReady} />
                </div>
            </div>

            {resumeOpen && (
                <div
                    className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Resume preview"
                    onClick={(event) => {
                        if (event.target === event.currentTarget) {
                            setResumeOpen(false)
                        }
                    }}
                >
                    <div className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-border/70 bg-background shadow-[0_0_60px_rgba(34,197,94,0.2)]">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 bg-surface/30 px-4 py-3 sm:px-6">
                            <div>
                                <p className="font-display text-lg font-semibold text-natural">
                                    Resume
                                </p>
                                <p className="text-sm text-subtitle">
                                    {profile.name}
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <a
                                    href={RESUME_URL}
                                    download={RESUME_DOWNLOAD_NAME}
                                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-alt px-5 py-2.5 text-sm font-semibold text-background shadow-glow-sm transition duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-glow"
                                >
                                    <Download size={16} aria-hidden="true" />
                                    Download
                                </a>
                                <button
                                    type="button"
                                    onClick={() => setResumeOpen(false)}
                                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/40 text-subtitle transition duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary-alt"
                                    aria-label="Close resume preview"
                                >
                                    <X size={18} aria-hidden="true" />
                                </button>
                            </div>
                        </div>
                        <div className="flex-1 bg-[#111]">
                            <iframe
                                src={`${RESUME_URL}#view=FitH`}
                                title="Resume preview"
                                className="h-full w-full"
                            />
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}
