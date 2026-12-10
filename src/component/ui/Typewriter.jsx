import { useEffect, useRef } from "react"

const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

// Reveals `text` one character at a time once it scrolls into view. The full
// text is always rendered (untyped characters are just transparent), so the
// paragraph keeps its final size from the first frame and never reflows while
// typing. A screen-reader copy carries the complete text.
//
// The per-character updates are applied straight to the DOM instead of going
// through React state: a paragraph can have hundreds of character spans, and
// re-rendering all of them for every keystroke made the whole page (including
// the custom cursor) stutter while it typed.
export default function Typewriter({
    text,
    as: Tag = "p",
    className = "",
    delay = 0,
    speed = 16,
}) {
    const ref = useRef(null)
    const chars = Array.from(text)
    const reduced = prefersReducedMotion()

    useEffect(() => {
        const node = ref.current
        if (!node || prefersReducedMotion()) return

        const charEls = Array.from(node.querySelectorAll(".typewriter-char"))
        if (!charEls.length) return

        let timer
        let started = false

        const caret = document.createElement("span")
        caret.className = "typewriter-caret"
        charEls[0].appendChild(caret)

        const typeNext = (index) => {
            if (index >= charEls.length) {
                caret.remove()
                return
            }

            if (index > 0) charEls[index - 1].classList.add("is-typed")
            charEls[index].appendChild(caret)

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
            caret.remove()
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
                                reduced ? "is-typed" : ""
                            }`}
                        >
                            {char}
                        </span>
                    ))}
                </span>
                <span className="sr-only">{text}</span>
            </span>
        </Tag>
    )
}
