import { useEffect, useRef, useState } from "react"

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
    const ref = useRef(null)
    const [display, setDisplay] = useState(
        target === null ? value : `0${suffix}`
    )

    useEffect(() => {
        const node = ref.current
        if (!node || target === null) return

        let timeout = 0
        let frame = 0
        let running = false

        const stop = () => {
            running = false
            window.clearTimeout(timeout)
            window.cancelAnimationFrame(frame)
            setDisplay(`0${suffix}`)
        }

        const start = () => {
            if (running) return
            running = true
            setDisplay(`0${suffix}`)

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
                    setDisplay(`${current}${suffix}`)

                    if (progress < 1) {
                        frame = window.requestAnimationFrame(step)
                    } else {
                        setDisplay(value)
                        running = false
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

        const resetObserver = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) stop()
            },
            { threshold: 0 }
        )

        startObserver.observe(node)
        resetObserver.observe(node)

        return () => {
            startObserver.disconnect()
            resetObserver.disconnect()
            window.clearTimeout(timeout)
            window.cancelAnimationFrame(frame)
        }
    }, [target, suffix, duration, delay, value])

    return (
        <span ref={ref} className={className}>
            {display}
        </span>
    )
}
