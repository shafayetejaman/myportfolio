import { useEffect, useRef, useState } from "react"
import { orbit } from "../data/orbit"
import AiBrainIcon from "./AiBrainIcon"
import TerminatorIcon from "./TerminatorIcon"

const CORE_INITIAL_DELAY = 4200
const CORE_BRAIN_HOLD = 5200
const CORE_FLICKER_MS = 620
const CORE_TERMINATOR_HOLD = 3000

export default function Orbit({ active = false, onComplete, onCoreModeChange }) {
    const totalItems = orbit.rings.reduce((n, ring) => n + ring.items.length, 0)
    const doneRef = useRef(false)
    const onCompleteRef = useRef(onComplete)
    const onCoreModeChangeRef = useRef(onCoreModeChange)
    const [coreMode, setCoreMode] = useState("brain")

    useEffect(() => {
        onCompleteRef.current = onComplete
    }, [onComplete])

    useEffect(() => {
        onCoreModeChangeRef.current = onCoreModeChange
    }, [onCoreModeChange])

    useEffect(() => {
        onCoreModeChangeRef.current?.(coreMode)
    }, [coreMode])

    // Cycle the core mark: brain -> quick flicker -> Terminator for 3s -> brain.
    useEffect(() => {
        if (!active) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

        let cancelled = false
        let timer

        const schedule = (delay, next) => {
            timer = window.setTimeout(() => {
                if (!cancelled) next()
            }, delay)
        }

        const showBrain = () => {
            setCoreMode("brain")
            schedule(CORE_BRAIN_HOLD, flickToTerminator)
        }

        const flickToTerminator = () => {
            setCoreMode("flicker")
            schedule(CORE_FLICKER_MS, showTerminator)
        }

        const showTerminator = () => {
            setCoreMode("terminator")
            schedule(CORE_TERMINATOR_HOLD, showBrain)
        }

        schedule(CORE_INITIAL_DELAY, flickToTerminator)

        return () => {
            cancelled = true
            window.clearTimeout(timer)
        }
    }, [active])

    useEffect(() => {
        if (!active || doneRef.current) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            doneRef.current = true
            onCompleteRef.current?.()
        }
    }, [active])

    const handleBadgeAnimationEnd = (event, isLast) => {
        if (!isLast || event.animationName !== "orbit-badge-enter" || doneRef.current) return
        doneRef.current = true
        onCompleteRef.current?.()
    }

    return (
        <div
            role="img"
            aria-label={orbit.label}
            className={`orbit-scene relative mx-auto h-[340px] w-full max-w-[480px] sm:h-[430px] ${active ? "is-active" : ""}`}
        >
            <div
                aria-hidden="true"
                className="orbit-glow pointer-events-none absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-hero-glow blur-2xl sm:blur-3xl"
            />

            {orbit.rings.map((ring, ringIndex) => {
                const ringDelay = 900 + ringIndex * 520
                const ringStartIndex = orbit.rings
                    .slice(0, ringIndex)
                    .reduce((n, previous) => n + previous.items.length, 0)

                return (
                    <div
                        key={ring.name}
                        aria-hidden="true"
                        className="orbit-ring"
                        style={{
                            "--tilt": `${ring.tilt}deg`,
                            "--yaw": `${ring.yaw}deg`,
                            "--shift-x": `${ring.shiftX}px`,
                            "--shift-y": `${ring.shiftY}px`,
                        }}
                    >
                        <div
                            className="orbit-path"
                            style={{
                                "--radius": `${ring.radius}px`,
                                "--enter-delay": `${ringDelay}ms`,
                            }}
                        />

                        {ring.items.map((item, index) => {
                            const Icon = item.Icon
                            const start =
                                ring.offset + (360 / ring.items.length) * index
                            const delay =
                                1000 + (ringStartIndex + index) * 180

                            return (
                                <div
                                    key={item.name}
                                    className="orbit-slot"
                                    style={{
                                        "--start": `${start}deg`,
                                        "--duration": `${ring.duration}s`,
                                    }}
                                >
                                    <div
                                        className="orbit-position"
                                        style={{
                                            "--radius": `calc(${ring.radius}px * var(--orbit-scale))`,
                                        }}
                                    >
                                        <div className="orbit-counter">
                                            <div className="orbit-billboard">
                                                <span
                                                    className="orbit-badge"
                                                    style={{
                                                        "--enter-delay": `${delay}ms`,
                                                    }}
                                                    onAnimationEnd={(event) =>
                                                        handleBadgeAnimationEnd(
                                                            event,
                                                            ringStartIndex +
                                                                index ===
                                                                totalItems - 1
                                                        )
                                                    }
                                                >
                                                    <Icon className="h-6 w-6" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )
            })}

            <div
                aria-hidden="true"
                className={`orbit-core ${coreMode === "brain" ? "" : `is-${coreMode}`}`}
            >
                <AiBrainIcon className="orbit-core-icon orbit-core-icon-brain" />
                <TerminatorIcon className="orbit-core-icon orbit-core-icon-terminator" />
            </div>
        </div>
    )
}
