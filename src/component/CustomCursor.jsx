import { useEffect, useRef, useState } from "react"

// How quickly the ring catches up to the pointer. Higher = snappier.
const RING_SMOOTHING = 0.25
// Clamp the delta time so a dropped frame doesn't make the ring jump.
const MAX_FRAME_STEP = 64

export default function CustomCursor() {
    const dotRef = useRef(null)
    const ringRef = useRef(null)
    const pos = useRef({ x: -120, y: -120 })
    const ringPos = useRef({ x: -120, y: -120 })
    const dotPainted = useRef({ x: Number.NaN, y: Number.NaN })
    const ringPainted = useRef({ x: Number.NaN, y: Number.NaN })
    const raf = useRef(0)
    const lastFrame = useRef(0)
    const visibleRef = useRef(false)
    const hoveringRef = useRef(false)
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

        // Fresh DOM nodes get fresh transforms; make the loop repaint them.
        dotPainted.current.x = Number.NaN
        dotPainted.current.y = Number.NaN
        ringPainted.current.x = Number.NaN
        ringPainted.current.y = Number.NaN
        ringPos.current.x = pos.current.x
        ringPos.current.y = pos.current.y

        const show = () => {
            // Hide the native cursor only once we know where the pointer is,
            // so we never leave the user with no cursor at all.
            if (!visibleRef.current) {
                visibleRef.current = true
                setVisible(true)
                document.body.classList.add("has-custom-cursor")
            }
        }

        // Only trigger a React render when the hover state actually flips.
        const setHover = (next) => {
            if (hoveringRef.current === next) return
            hoveringRef.current = next
            setHovering(next)
        }

        const paintDot = (x, y) => {
            if (dotPainted.current.x === x && dotPainted.current.y === y) return
            dotPainted.current.x = x
            dotPainted.current.y = y
            if (dotRef.current) {
                dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
            }
        }

        const onMove = (e) => {
            // Ignore touch-only pointers to avoid weird jumps on hybrid devices.
            if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return
            pos.current.x = e.clientX
            pos.current.y = e.clientY
            // The dot tracks the pointer 1:1, so paint it right away for zero latency.
            paintDot(e.clientX, e.clientY)
            if (reduceMotion) {
                ringPos.current.x = e.clientX
                ringPos.current.y = e.clientY
            }
            show()
        }

        let lastOverTarget = null
        const onOver = (e) => {
            if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return
            const target = e.target
            if (!(target instanceof Element) || target === lastOverTarget) return
            lastOverTarget = target
            const interactive = target.closest(
                "a, button, [role='button'], input, textarea, select, label, summary, [data-cursor='pointer']"
            )
            setHover(Boolean(interactive))
        }

        const onDown = () => setDown(true)
        const onUp = () => setDown(false)
        const onLeaveWindow = () => {
            visibleRef.current = false
            setVisible(false)
            setHover(false)
            lastOverTarget = null
            // Restore native cursor while pointer is outside the page.
            document.body.classList.remove("has-custom-cursor")
        }
        const onEnterWindow = (e) => {
            if (e && typeof e.clientX === "number") {
                onMove(e)
            }
        }

        const loop = (time) => {
            raf.current = requestAnimationFrame(loop)
            const dt = lastFrame.current
                ? Math.min(time - lastFrame.current, MAX_FRAME_STEP)
                : 16.667
            lastFrame.current = time
            if (!ringRef.current) return

            if (reduceMotion) {
                ringPos.current.x = pos.current.x
                ringPos.current.y = pos.current.y
            } else {
                // Frame-rate independent easing so the ring behaves the same
                // on 60Hz, 120Hz and 144Hz displays.
                const ease = 1 - Math.pow(1 - RING_SMOOTHING, dt / 16.667)
                ringPos.current.x += (pos.current.x - ringPos.current.x) * ease
                ringPos.current.y += (pos.current.y - ringPos.current.y) * ease
                // Snap when we're close enough, so it stops repainting subpixels.
                if (Math.abs(pos.current.x - ringPos.current.x) < 0.1) {
                    ringPos.current.x = pos.current.x
                }
                if (Math.abs(pos.current.y - ringPos.current.y) < 0.1) {
                    ringPos.current.y = pos.current.y
                }
            }

            const rx = ringPos.current.x
            const ry = ringPos.current.y
            if (Math.abs(rx - ringPainted.current.x) < 0.05 && Math.abs(ry - ringPainted.current.y) < 0.05) {
                return
            }
            ringPainted.current.x = rx
            ringPainted.current.y = ry
            ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
        }

        raf.current = requestAnimationFrame(loop)
        window.addEventListener("pointermove", onMove, { passive: true })
        window.addEventListener("pointerover", onOver, { passive: true })
        window.addEventListener("pointerdown", onDown, { passive: true })
        window.addEventListener("pointerup", onUp, { passive: true })
        document.addEventListener("mouseleave", onLeaveWindow)
        document.addEventListener("mouseenter", onEnterWindow)

        return () => {
            document.body.classList.remove("has-custom-cursor")
            cancelAnimationFrame(raf.current)
            window.removeEventListener("pointermove", onMove)
            window.removeEventListener("pointerover", onOver)
            window.removeEventListener("pointerdown", onDown)
            window.removeEventListener("pointerup", onUp)
            document.removeEventListener("mouseleave", onLeaveWindow)
            document.removeEventListener("mouseenter", onEnterWindow)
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
                <span className="cursor-ring__inner">
                    <span className="cursor-ring__arc cursor-ring__arc--tl" />
                    <span className="cursor-ring__arc cursor-ring__arc--br" />
                    <span className="cursor-ring__glow" />
                </span>
            </div>
            <div ref={dotRef} className={dotClass} aria-hidden="true">
                <span className="cursor-dot__center" />
            </div>
        </>
    )
}
