import { useEffect, useRef, useState } from "react"

export default function CustomCursor() {
    const dotRef = useRef(null)
    const ringRef = useRef(null)
    const pos = useRef({ x: -120, y: -120 })
    const ringPos = useRef({ x: -120, y: -120 })
    const raf = useRef(0)
    const visibleRef = useRef(false)
    const [enabled, setEnabled] = useState(false)
    const [hovering, setHovering] = useState(false)
    const [down, setDown] = useState(false)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const finePointer = window.matchMedia("(pointer: fine)")
        const anyFinePointer = window.matchMedia("(any-pointer: fine)")
        // Enable when a fine pointer (mouse/trackpad/pen) is available.
        // Avoid blocking on maxTouchPoints: many touchscreen laptops report > 0.
        const update = () => setEnabled(finePointer.matches || anyFinePointer.matches)
        update()
        finePointer.addEventListener("change", update)
        anyFinePointer.addEventListener("change", update)
        return () => {
            finePointer.removeEventListener("change", update)
            anyFinePointer.removeEventListener("change", update)
        }
    }, [])

    useEffect(() => {
        if (!enabled) return

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

        const show = () => {
            // Hide the native cursor only once we know where the pointer is,
            // so we never leave the user with no cursor at all.
            if (!visibleRef.current) {
                visibleRef.current = true
                setVisible(true)
                document.body.classList.add("has-custom-cursor")
            }
        }

        const onMove = (e) => {
            // Ignore touch-only pointers to avoid weird jumps on hybrid devices.
            if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return
            pos.current = { x: e.clientX, y: e.clientY }
            show()
            if (dotRef.current) {
                dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
            }
            if (reduceMotion && ringRef.current) {
                ringRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
            }
        }

        const onOver = (e) => {
            const target = e.target
            if (!(target instanceof Element)) return
            const interactive = target.closest(
                "a, button, [role='button'], input, textarea, select, label, summary, [data-cursor='pointer']"
            )
            setHovering(Boolean(interactive))
        }

        const onDown = () => setDown(true)
        const onUp = () => setDown(false)
        const onLeaveWindow = () => {
            visibleRef.current = false
            setVisible(false)
            // Restore native cursor while pointer is outside the page.
            document.body.classList.remove("has-custom-cursor")
        }
        const onEnterWindow = (e) => {
            if (e && typeof e.clientX === "number") {
                onMove(e)
            }
        }

        const loop = () => {
            if (!reduceMotion) {
                ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.16
                ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.16
                if (ringRef.current) {
                    ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`
                }
            }
            raf.current = requestAnimationFrame(loop)
        }

        raf.current = requestAnimationFrame(loop)
        window.addEventListener("pointermove", onMove, { passive: true })
        window.addEventListener("mouseover", onOver, { passive: true })
        window.addEventListener("mousedown", onDown)
        window.addEventListener("mouseup", onUp)
        document.addEventListener("mouseleave", onLeaveWindow)
        document.addEventListener("mouseenter", onEnterWindow)

        return () => {
            document.body.classList.remove("has-custom-cursor")
            window.removeEventListener("pointermove", onMove)
            window.removeEventListener("mouseover", onOver)
            window.removeEventListener("mousedown", onDown)
            window.removeEventListener("mouseup", onUp)
            document.removeEventListener("mouseleave", onLeaveWindow)
            document.removeEventListener("mouseenter", onEnterWindow)
            cancelAnimationFrame(raf.current)
        }
    }, [enabled])

    if (!enabled) return null

    const stateClass = [
        "cursor-ring",
        hovering ? "is-hovering" : "",
        down ? "is-down" : "",
        visible ? "is-visible" : "",
    ]
        .filter(Boolean)
        .join(" ")

    const dotClass = [
        "cursor-dot",
        hovering ? "is-hovering" : "",
        down ? "is-down" : "",
        visible ? "is-visible" : "",
    ]
        .filter(Boolean)
        .join(" ")

    return (
        <>
            <div ref={ringRef} className={stateClass} aria-hidden="true">
                <span className="cursor-ring__arc cursor-ring__arc--tl" />
                <span className="cursor-ring__arc cursor-ring__arc--br" />
                <span className="cursor-ring__glow" />
            </div>
            <div ref={dotRef} className={dotClass} aria-hidden="true">
                <span className="cursor-dot__center" />
            </div>
        </>
    )
}
