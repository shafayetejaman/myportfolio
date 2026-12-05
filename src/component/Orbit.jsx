import { useEffect, useRef } from "react"
import { orbit } from "../data/orbit"
import AiBrainIcon from "./AiBrainIcon"

export default function Orbit({ active = false, onComplete }) {
    let itemIndex = 0
    const totalItems = orbit.rings.reduce((n, ring) => n + ring.items.length, 0)
    const doneRef = useRef(false)
    const onCompleteRef = useRef(onComplete)

    useEffect(() => {
        onCompleteRef.current = onComplete
    }, [onComplete])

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
                className="orbit-glow absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-hero-glow blur-2xl"
            />

            {orbit.rings.map((ring, ringIndex) => {
                const ringDelay = 900 + ringIndex * 520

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
                            const delay = 1000 + itemIndex * 180
                            itemIndex += 1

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
                                                    className="orbit-badge shadow-[0_0_18px_rgba(34,197,94,0.22)]"
                                                    style={{
                                                        "--enter-delay": `${delay}ms`,
                                                    }}
                                                    onAnimationEnd={(event) =>
                                                        handleBadgeAnimationEnd(
                                                            event,
                                                            itemIndex === totalItems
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

            <div aria-hidden="true" className="orbit-core">
                <AiBrainIcon className="orbit-core-icon" />
            </div>
        </div>
    )
}
