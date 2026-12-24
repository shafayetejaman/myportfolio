import { useEffect } from "react"

// Multiplier on each wheel delta. Lower = slower (1 = native speed).
const SCROLL_SPEED = 0.85
// Fraction of the remaining distance covered per frame. Lower = longer glide.
const SCROLL_EASE = 0.3
// Snap to the target once we're within a pixel, so rAF doesn't run forever.
const SETTLE_PX = 0.5

let cancelActive = null

// Call before a programmatic scroll (e.g. section navigation) so the wheel
// easing doesn't keep pulling the page toward its old target.
export function cancelScrollSpeed() {
    cancelActive?.()
}

// Skip wheel events aimed at nested scroll areas (e.g. the resume preview)
// unless that area is already at its scroll limit in the wheel's direction.
function isScrollableAncestor(target, deltaY) {
    let node = target instanceof Element ? target : null
    while (node && node !== document.documentElement) {
        const { overflowY } = window.getComputedStyle(node)
        if (
            (overflowY === "auto" ||
                overflowY === "scroll" ||
                overflowY === "overlay") &&
            node.scrollHeight > node.clientHeight
        ) {
            const atTop = node.scrollTop <= 0
            const atBottom =
                node.scrollTop + node.clientHeight >= node.scrollHeight - 1
            if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true
        }
        node = node.parentElement
    }
    return false
}

export default function useScrollSpeed() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return

        let target = window.scrollY
        let frame = 0
        let lastScroll = window.scrollY

        const maxScroll = () =>
            Math.max(
                0,
                document.documentElement.scrollHeight - window.innerHeight
            )

        // "instant" bypasses the CSS `scroll-behavior: smooth` on html, which
        // would otherwise fight the per-frame updates.
        const scrollInstant = (top) => {
            try {
                window.scrollTo({ top, behavior: "instant" })
            } catch {
                window.scrollTo(0, top)
            }
        }

        const stop = () => {
            cancelAnimationFrame(frame)
            frame = 0
            target = window.scrollY
            lastScroll = target
        }

        cancelActive = stop

        const tick = () => {
            const current = window.scrollY
            // Something else moved the page (a smooth anchor scroll, keyboard
            // scrolling, etc.) — hand control over instead of fighting it.
            if (Math.abs(current - lastScroll) > 2) {
                target = current
                lastScroll = current
                frame = 0
                return
            }
            const remaining = target - current
            if (Math.abs(remaining) <= SETTLE_PX) {
                lastScroll = target
                scrollInstant(target)
                frame = 0
                return
            }
            const next = Math.min(
                Math.max(current + remaining * SCROLL_EASE, 0),
                maxScroll()
            )
            lastScroll = next
            scrollInstant(next)
            frame = requestAnimationFrame(tick)
        }

        const onWheel = (event) => {
            // Ctrl/Meta + wheel is zoom (including the resume PDF zoom).
            if (event.ctrlKey || event.metaKey || event.defaultPrevented) return
            if (isScrollableAncestor(event.target, event.deltaY)) return

            // Firefox can report deltas in lines or pages instead of pixels.
            const unit =
                event.deltaMode === 1
                    ? 16
                    : event.deltaMode === 2
                      ? window.innerHeight
                      : 1
            const delta = event.deltaY * unit * SCROLL_SPEED
            if (!delta) return

            event.preventDefault()
            // Anchor smooth scrolls and keyboard scrolling move the page while
            // no frame is running; start from the real scroll position.
            if (!frame) {
                target = window.scrollY
                lastScroll = target
            }
            target = Math.min(Math.max(target + delta, 0), maxScroll())
            if (!frame) frame = requestAnimationFrame(tick)
        }

        const onScroll = () => {
            if (!frame) target = window.scrollY
        }

        window.addEventListener("wheel", onWheel, { passive: false })
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("hashchange", stop)
        window.addEventListener("resize", onScroll, { passive: true })
        return () => {
            cancelActive = null
            window.removeEventListener("wheel", onWheel)
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("hashchange", stop)
            window.removeEventListener("resize", onScroll)
            cancelAnimationFrame(frame)
        }
    }, [])
}
