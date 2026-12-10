import { useEffect, useRef } from "react"

const easeInOutCubic = (progress) =>
    progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2

function splitValue(value) {
    const match = String(value).match(/^(\d+)(.*)$/)
    if (!match) return { target: null, suffix: String(value) }
    return { target: Number(match[1]), suffix: match[2] }
}

export default function CountUp({
    value,
    duration = 1800,
    delay = 0,
    className = "",
}) {
    const { target, suffix } = splitValue(value)
    const numberRef = useRef(null)

    useEffect(() => {
        const node = numberRef.current
        if (!node || target === null) return

        let timeout = 0
        let frame = 0
        let started = false

        const start = () => {
            if (started) return
            started = true
            startObserver.disconnect()

            timeout = window.setTimeout(() => {
                const startedAt = performance.now()

                const step = (now) => {
                    const progress = Math.min(
                        (now - startedAt) / duration,
                        1
                    )
                    const current = Math.round(
                        easeInOutCubic(progress) * target
                    )
                    // Paint the number straight into the DOM. Going through
                    // state re-rendered the stat grid every frame, which
                    // competed with page animations and the custom cursor.
                    node.textContent = String(current)

                    if (progress < 1) {
                        frame = window.requestAnimationFrame(step)
                    } else {
                        node.textContent = String(target)
                    }
                }

                frame = window.requestAnimationFrame(step)
            }, delay)
        }

        const startObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) start()
            },
            { threshold: 0, rootMargin: "-25% 0px -25% 0px" }
        )

        startObserver.observe(node)

        return () => {
            startObserver.disconnect()
            window.clearTimeout(timeout)
            window.cancelAnimationFrame(frame)
        }
    }, [target, duration, delay])

    if (target === null) {
        return <span className={className}>{value}</span>
    }

    return (
        <span className={className}>
            <span ref={numberRef}>0</span>
            {suffix ? (
                <span className="ml-0.5 align-super text-[0.55em] font-semibold leading-none text-primary-alt">
                    {suffix}
                </span>
            ) : null}
        </span>
    )
}
