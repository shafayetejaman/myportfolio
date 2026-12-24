import { useEffect, useRef, useState } from "react"
import { cancelScrollSpeed } from "../utils/useScrollSpeed.js"

const sections = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
]

// Wait until the user has scrolled a bit before showing the dot navigation.
const SHOW_AFTER_SCROLL = 320

export default function ScrollIndicator() {
    const [activeId, setActiveId] = useState("about")
    const [visible, setVisible] = useState(false)
    const barRef = useRef(null)

    // Coalesce scroll work into one rAF and paint the progress bar directly,
    // so scrolling doesn't trigger a React render on every event while the
    // custom cursor is also trying to animate.
    useEffect(() => {
        let frame = 0
        let shown = false
        let lastProgress = -1

        const update = () => {
            frame = 0

            const nextVisible = window.scrollY > SHOW_AFTER_SCROLL
            if (nextVisible !== shown) {
                shown = nextVisible
                setVisible(nextVisible)
            }

            const doc = document.documentElement
            const max = doc.scrollHeight - window.innerHeight
            const raw = max > 0 ? Math.min((window.scrollY / max) * 100, 100) : 0
            // Quantise so sub-pixel scroll jitter doesn't touch the DOM.
            const progress = Math.round(raw * 10) / 10

            if (progress !== lastProgress) {
                lastProgress = progress
                if (barRef.current) {
                    barRef.current.style.height = `${progress}%`
                }
            }
        }

        const onScroll = () => {
            if (frame) return
            frame = requestAnimationFrame(update)
        }

        update()
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onScroll, { passive: true })
        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("resize", onScroll)
        }
    }, [])

    useEffect(() => {
        const elements = sections
            .map((section) => document.getElementById(section.id))
            .filter(Boolean)

        if (elements.length === 0) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id)
                    }
                })
            },
            {
                rootMargin: "-20% 0px -55% 0px",
                threshold: 0,
            }
        )

        elements.forEach((element) => observer.observe(element))
        return () => observer.disconnect()
    }, [])

    const handleClick = (id) => {
        const element = document.getElementById(id)
        if (!element) return
        cancelScrollSpeed()
        element.scrollIntoView({ behavior: "smooth", block: "start" })
    }

    return (
        <nav
            aria-label="Section navigation"
            className={`fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 transition-all duration-500 lg:flex ${
                visible
                    ? "translate-x-0 opacity-100"
                    : "pointer-events-none translate-x-4 opacity-0"
            }`}
        >
            <div className="group/nav flex items-stretch gap-3">
                <ul className="flex flex-col items-end gap-3">
                    {sections.map((section) => {
                        const isActive = activeId === section.id

                        return (
                            <li key={section.id}>
                                <button
                                    type="button"
                                    onClick={() => handleClick(section.id)}
                                    aria-label={`Scroll to ${section.label}`}
                                    aria-current={isActive ? "true" : undefined}
                                    className="group flex min-h-8 items-center gap-3"
                                >
                                    <span
                                        className={`text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                                            isActive
                                                ? "translate-x-1 text-subtitle/70 opacity-0 group-hover:translate-x-0 group-hover:text-primary-alt group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:text-primary-alt group-focus-visible:opacity-100"
                                                : "translate-x-1 text-subtitle/60 opacity-0 group-hover:translate-x-0 group-hover:text-natural group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:text-natural group-focus-visible:opacity-100"
                                        }`}
                                    >
                                        {section.label}
                                    </span>
                                    <span className="relative flex h-3 w-3 items-center justify-center">
                                        <span
                                            className={`absolute rounded-full transition-all duration-300 ${
                                                isActive
                                                    ? "h-3 w-3 bg-primary shadow-[0_0_12px_rgba(34,197,94,0.9)]"
                                                    : "h-1.5 w-1.5 bg-border group-hover:h-2.5 group-hover:w-2.5 group-hover:bg-primary-alt/80 group-focus-visible:h-2.5 group-focus-visible:w-2.5 group-focus-visible:bg-primary-alt/80"
                                            }`}
                                        />
                                        {isActive && (
                                            <span
                                                aria-hidden="true"
                                                className="absolute h-5 w-5 rounded-full border border-primary/40"
                                            />
                                        )}
                                    </span>
                                </button>
                            </li>
                        )
                    })}
                </ul>

                <div
                    aria-hidden="true"
                    className="relative my-1 w-px rounded-full bg-border/40"
                >
                    <span
                        ref={barRef}
                        className="absolute left-0 top-0 w-full rounded-full bg-gradient-to-b from-primary to-primary-alt shadow-[0_0_10px_rgba(34,197,94,0.7)] transition-[height] duration-150"
                    />
                </div>
            </div>
        </nav>
    )
}
