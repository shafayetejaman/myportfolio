import { useEffect, useRef, useState } from "react"

const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

// Reveals `text` one character at a time once it scrolls into view. The full
// text is always rendered (untyped characters are just transparent), so the
// paragraph keeps its final size from the first frame and never reflows while
// typing. A screen-reader copy carries the complete text.
export default function Typewriter({
    text,
    as: Tag = "p",
    className = "",
    delay = 0,
    speed = 16,
}) {
    const ref = useRef(null)
    const chars = Array.from(text)
    const [typed, setTyped] = useState(() =>
        prefersReducedMotion() ? chars.length : 0
    )

    useEffect(() => {
        const node = ref.current
        if (!node || prefersReducedMotion()) return

        let timer
        let started = false

        const typeNext = (index) => {
            if (index >= chars.length) return

            setTyped(index + 1)

            const char = chars[index]
            let wait = speed
            if (/[.!?]/.test(char)) wait += 120
            else if (/[,;:]/.test(char)) wait += 60

            timer = setTimeout(() => typeNext(index + 1), wait)
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting || started) return
                started = true
                observer.unobserve(node)
                timer = setTimeout(() => typeNext(0), delay)
            },
            { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
        )

        observer.observe(node)

        return () => {
            observer.disconnect()
            clearTimeout(timer)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [text, delay, speed])

    return (
        <Tag ref={ref} className={className}>
            <span className="relative">
                <span aria-hidden="true">
                    {chars.map((char, index) => (
                        <span
                            key={index}
                            className={`typewriter-char ${
                                index < typed ? "is-typed" : ""
                            }`}
                        >
                            {char}
                            {index === typed && typed < chars.length ? (
                                <span className="typewriter-caret" />
                            ) : null}
                        </span>
                    ))}
                </span>
                <span className="sr-only">{text}</span>
            </span>
        </Tag>
    )
}
