import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { PowerCableContext } from "./powerCableContext"

// Adds up an element's offset within `ancestor`. Unlike
// getBoundingClientRect this ignores transforms, so Reveal's slide/scale
// entrance doesn't throw off the cable anchors mid-animation.
function offsetWithin(element, ancestor) {
    let x = 0
    let y = 0
    let node = element

    while (node && node !== ancestor) {
        x += node.offsetLeft
        y += node.offsetTop
        node = node.offsetParent
    }

    return { x, y }
}

function parseRatios(value) {
    const ratios = (value || "0.5")
        .split(",")
        .map((part) => Number(part.trim()))
        .filter((ratio) => Number.isFinite(ratio))

    return ratios.length ? ratios : [0.5]
}

// Draws decorative power lines behind its children, linking every element
// marked with `data-cable-anchor`. Anchors sit on each card's right edge; the
// value is one or more vertical positions (0–1) on that edge. Adjacent cards
// are joined by a separate cable, and the middle card exposes one anchor per
// cable so the two cables meet it as independent connections. Desktop only.
//
// The cables also sequence the cards: the first card reveals, then its cable
// draws, then the next card is released, and so on.
export default function PowerCable({ children, className = "" }) {
    const rootRef = useRef(null)
    const [geometry, setGeometry] = useState(null)
    const [drawnCount, setDrawnCount] = useState(0)
    const [shownCount, setShownCount] = useState(0)
    const [enabled, setEnabled] = useState(() => {
        if (typeof window === "undefined") return false
        return (
            window.matchMedia("(min-width: 1024px)").matches &&
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
    })

    const notifyShown = useCallback((index) => {
        setShownCount((current) => Math.max(current, index + 1))
    }, [])

    const handleCableEnd = useCallback((index) => {
        setDrawnCount((count) => (index >= count ? index + 1 : count))
    }, [])

    // Turn the sequence on/off with the viewport and motion preference.
    useEffect(() => {
        const desktop = window.matchMedia("(min-width: 1024px)")
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        )

        const update = () =>
            setEnabled(desktop.matches && !reducedMotion.matches)

        update()
        desktop.addEventListener("change", update)
        reducedMotion.addEventListener("change", update)

        return () => {
            desktop.removeEventListener("change", update)
            reducedMotion.removeEventListener("change", update)
        }
    }, [])

    // Pause the infinite cable pulses while the section is off-screen. Their
    // dash-offset + drop-shadow repaint runs every frame and otherwise keeps
    // stealing frames from other animations (including the custom cursor).
    useEffect(() => {
        const root = rootRef.current
        if (!root) return
        if (typeof IntersectionObserver === "undefined") {
            root.removeAttribute("data-cable-paused")
            return
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                // Use an attribute React doesn't own, so later re-renders
                // don't strip the paused state from the DOM.
                root.toggleAttribute("data-cable-paused", !entry.isIntersecting)
            },
            { rootMargin: "200px 0px" }
        )

        observer.observe(root)
        return () => observer.disconnect()
    }, [])

    // If someone jumps straight to a later card (e.g. the navbar Contact
    // link) the earlier cards never enter view, so release the whole chain
    // instead of leaving the target hidden behind an unattended gate.
    useEffect(() => {
        if (!enabled) return
        const root = rootRef.current
        if (!root) return

        const cards = Array.from(root.querySelectorAll("[data-cable-anchor]"))
        if (cards.length < 2) return

        let frame

        const check = () => {
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(() => {
                const viewportHeight = window.innerHeight

                for (let i = 1; i < cards.length; i++) {
                    const rect = cards[i].getBoundingClientRect()
                    const inView = rect.top < viewportHeight && rect.bottom > 0
                    if (!inView) continue

                    const earlierAbove = cards
                        .slice(0, i)
                        .every(
                            (card) => card.getBoundingClientRect().bottom < 0
                        )
                    if (earlierAbove) {
                        setDrawnCount(cards.length - 1)
                        break
                    }
                }
            })
        }

        check()
        window.addEventListener("scroll", check, { passive: true })
        window.addEventListener("resize", check)

        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener("scroll", check)
            window.removeEventListener("resize", check)
        }
    }, [enabled])

    // Measure the anchors and build the cable paths.
    useEffect(() => {
        const root = rootRef.current
        if (!root) return

        const desktop = window.matchMedia("(min-width: 1024px)")
        let frame
        let disposed = false

        const measure = () => {
            if (!desktop.matches) {
                setGeometry(null)
                return
            }

            const cards = Array.from(
                root.querySelectorAll("[data-cable-anchor]")
            )
            if (cards.length < 2) return

            const cardsWithAnchors = cards.map((card) => {
                const { x, y } = offsetWithin(card, root)
                return {
                    left: x,
                    right: x + card.offsetWidth,
                    top: y,
                    height: card.offsetHeight,
                    ratios: parseRatios(card.getAttribute("data-cable-anchor")),
                }
            })

            const width = root.offsetWidth
            const height = root.offsetHeight
            const laneX = Math.min(
                Math.max(...cardsWithAnchors.map((card) => card.right)) + 44,
                width - 12
            )

            const cables = []

            for (let i = 0; i < cardsWithAnchors.length - 1; i++) {
                const fromCard = cardsWithAnchors[i]
                const toCard = cardsWithAnchors[i + 1]
                // The middle card carries two anchors, so the cable above it
                // uses its upper one and the cable below uses its lower one.
                const fromRatio =
                    fromCard.ratios[Math.min(i, fromCard.ratios.length - 1)]
                const toRatio =
                    toCard.ratios[Math.min(i, toCard.ratios.length - 1)]

                const from = {
                    x: fromCard.right,
                    y: fromCard.top + fromCard.height * fromRatio,
                }
                const to = {
                    x: toCard.right,
                    y: toCard.top + toCard.height * toRatio,
                }

                cables.push(
                    `M ${from.x} ${from.y} C ${laneX} ${from.y}, ${laneX} ${to.y}, ${to.x} ${to.y}`
                )
            }

            setGeometry({ width, height, cables })
        }

        const schedule = () => {
            if (disposed) return
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(measure)
        }

        schedule()

        const observer = new ResizeObserver(schedule)
        observer.observe(root)
        window.addEventListener("resize", schedule)
        desktop.addEventListener("change", schedule)
        document.fonts?.ready.then(schedule)

        return () => {
            disposed = true
            cancelAnimationFrame(frame)
            observer.disconnect()
            window.removeEventListener("resize", schedule)
            desktop.removeEventListener("change", schedule)
        }
    }, [])

    const cableCount = geometry?.cables.length ?? 0

    // The cable waiting to draw: the one leading away from the latest card to
    // have appeared, as long as it hasn't drawn yet.
    const pendingCable =
        enabled && drawnCount < cableCount && shownCount > drawnCount
            ? drawnCount
            : null

    // Fallback in case the mask's `animationend` doesn't fire (some browsers
    // don't dispatch it for content inside <mask>). The guard in the handler
    // makes this idempotent when the event works normally.
    useEffect(() => {
        if (pendingCable === null) return
        const timer = setTimeout(
            () => handleCableEnd(pendingCable),
            200 + 1600 + 400
        )
        return () => clearTimeout(timer)
    }, [pendingCable, handleCableEnd])

    const contextValue = useMemo(
        () => ({ enabled, drawnCount, notifyShown }),
        [enabled, drawnCount, notifyShown]
    )

    return (
        <PowerCableContext.Provider value={contextValue}>
            <div
                ref={rootRef}
                data-cable-paused=""
                className={`power-cable relative isolate ${className}`}
            >
                {geometry ? (
                    <svg
                        aria-hidden="true"
                        focusable="false"
                        className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-visible"
                        viewBox={`0 0 ${geometry.width} ${geometry.height}`}
                    >
                        <defs>
                            <mask id="power-cable-mask">
                                {geometry.cables.map((d, index) => (
                                    <path
                                        key={index}
                                        className={`cable-mask-line ${
                                            index < drawnCount ||
                                            index === pendingCable
                                                ? "is-active"
                                                : ""
                                        }`}
                                        d={d}
                                        pathLength="100"
                                        onAnimationEnd={() =>
                                            handleCableEnd(index)
                                        }
                                    />
                                ))}
                            </mask>
                        </defs>

                        <g mask="url(#power-cable-mask)">
                            {geometry.cables.map((d, index) => (
                                <g key={index}>
                                    <path
                                        className="cable-path cable-stripe"
                                        d={d}
                                    />
                                    <path
                                        className="cable-path cable-flow"
                                        d={d}
                                        pathLength="100"
                                    />
                                </g>
                            ))}
                        </g>
                    </svg>
                ) : null}
                {children}
            </div>
        </PowerCableContext.Provider>
    )
}
