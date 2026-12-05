import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { ArrowRight, Eye, Loader2 } from "lucide-react"
import { profile } from "../data/profile"
import Button from "./ui/Button"
import Orbit from "./Orbit"
import ProfileLinks from "./ProfileLinks"
import Reveal from "./ui/Reveal"

const ResumePreview = lazy(() => import("./ResumePreview"))

const RESUME_URL = "/resume-shafayet.pdf"
const RESUME_DOWNLOAD_NAME = "A.M-Shafayet-E-Jaman-Resume.pdf"
const RESUME_LABEL = "Preview resume"
// Left reveal duration (700ms) + last delay (220ms) + small buffer
const ORBIT_START_DELAY = 1000
// Pause after the globe finishes spinning before the resume button appears.
const RESUME_BTN_DELAY = 3000

export default function Hero({ coreAlert = false, onAlertChange }) {
    const [resumeOpen, setResumeOpen] = useState(false)
    const [orbitReady, setOrbitReady] = useState(false)
    const [resumeBtnReady, setResumeBtnReady] = useState(false)
    const [typewriterReady, setTypewriterReady] = useState(false)
    const orbitTimerRef = useRef(null)
    const resumeBtnTimerRef = useRef(null)
    const typewriterTimerRef = useRef(null)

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
            if (resumeBtnTimerRef.current) clearTimeout(resumeBtnTimerRef.current)
            if (typewriterTimerRef.current) clearTimeout(typewriterTimerRef.current)
        }
    }, [])

    const handleLeftReady = () => {
        if (orbitReady || orbitTimerRef.current) return
        orbitTimerRef.current = setTimeout(() => {
            setOrbitReady(true)
        }, ORBIT_START_DELAY)
    }

    const handleOrbitComplete = () => {
        // Let the finished globe settle for a moment before showing the button.
        if (resumeBtnTimerRef.current) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setResumeBtnReady(true)
            setTypewriterReady(true)
            return
        }
        resumeBtnTimerRef.current = setTimeout(() => {
            setResumeBtnReady(true)
            // Start typing after the slide-in finishes.
            typewriterTimerRef.current = setTimeout(() => {
                setTypewriterReady(true)
            }, 550)
        }, RESUME_BTN_DELAY)
    }

    return (
        <section
            id="about"
            aria-labelledby="about-title"
            className={`hero-section relative scroll-mt-24 overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36 ${coreAlert ? "hero-alert" : ""}`}
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[-140px] h-[980px] w-[1500px] max-w-[160vw] -translate-x-1/2 bg-hero-glow"
            />

            <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
                <Reveal onVisible={handleLeftReady} className="min-w-0 transform-gpu">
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
                            className="!bg-primary-alt/[0.16] backdrop-blur-md !border-primary/55 text-primary-alt"
                        >
                            View my projects
                            <ArrowRight size={18} aria-hidden="true" />
                        </Button>
                        {resumeBtnReady && (
                            <span
                                className="resume-btn-enter inline-flex"
                                onAnimationEnd={(event) => {
                                    if (event.animationName === "resume-btn-enter") {
                                        setTypewriterReady(true)
                                    }
                                }}
                            >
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
                                            {RESUME_LABEL}
                                        </span>
                                        <span
                                            className={`typewriter col-start-1 row-start-1 justify-self-start ${typewriterReady ? "is-active" : ""}`}
                                            aria-hidden="true"
                                        >
                                            {RESUME_LABEL}
                                        </span>
                                    </span>
                                </Button>
                            </span>
                        )}
                        <Button href="#contact" variant="outline">
                            Get in touch
                        </Button>
                    </div>

                    <ProfileLinks variant="text" className="mt-6" />
                </Reveal>

                <div className="min-w-0 flex w-full justify-center overflow-x-clip lg:justify-end">
                    <Orbit
                        active={orbitReady}
                        onComplete={handleOrbitComplete}
                        onCoreModeChange={(mode) =>
                            onAlertChange?.(mode === "terminator")
                        }
                    />
                </div>
            </div>

            {resumeOpen && (
                <Suspense
                    fallback={
                        <div
                            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
                            role="status"
                            aria-live="polite"
                            onClick={(event) => {
                                if (event.target === event.currentTarget) {
                                    setResumeOpen(false)
                                }
                            }}
                        >
                            <div className="flex items-center gap-3 rounded-full border border-border/70 bg-background/80 px-5 py-3 text-sm text-subtitle shadow-glow-sm">
                                <Loader2
                                    size={18}
                                    className="animate-spin text-primary"
                                    aria-hidden="true"
                                />
                                Loading preview…
                            </div>
                        </div>
                    }
                >
                    <ResumePreview
                        url={RESUME_URL}
                        downloadName={RESUME_DOWNLOAD_NAME}
                        onClose={() => setResumeOpen(false)}
                    />
                </Suspense>
            )}
        </section>
    )
}
