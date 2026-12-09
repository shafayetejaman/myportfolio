import { forwardRef, useEffect, useRef, useState } from "react"

const Reveal = forwardRef(function Reveal(
    {
        as: Tag = "div",
        className = "",
        delay = 0,
        duration,
        threshold = 0.15,
        rootMargin = "0px 0px -14% 0px",
        once = true,
        ready = true,
        revealOnReady = false,
        onVisible,
        children,
        style,
        ...props
    },
    forwardedRef
) {
    const localRef = useRef(null)
    const [intersecting, setIntersecting] = useState(false)
    const onVisibleRef = useRef(onVisible)
    onVisibleRef.current = onVisible
    const firedRef = useRef(false)

    // `ready` lets a parent hold a card back even though it is already in the
    // viewport (used by PowerCable to sequence cards after their cable).
    // `revealOnReady` lets a gated card appear the moment it unlocks, without
    // waiting to scroll into view.
    const visible = ready && (intersecting || revealOnReady)

    const setRef = (node) => {
        localRef.current = node
        if (typeof forwardedRef === "function") forwardedRef(node)
        else if (forwardedRef) forwardedRef.current = node
    }

    useEffect(() => {
        const node = localRef.current
        if (!node) return

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setIntersecting(true)
            return
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIntersecting(true)
                    if (once) observer.unobserve(node)
                } else if (!once) {
                    setIntersecting(false)
                }
            },
            { threshold, rootMargin }
        )

        observer.observe(node)
        return () => observer.disconnect()
    }, [once, rootMargin, threshold])

    // Fire `onVisible` only once the card is actually shown, so a gated card
    // doesn't start the next cable before it has appeared.
    useEffect(() => {
        if (visible && !firedRef.current) {
            firedRef.current = true
            onVisibleRef.current?.()
        } else if (!visible && !once) {
            firedRef.current = false
        }
    }, [visible, once])

    return (
        <Tag
            ref={setRef}
            className={`reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
            style={{
                "--reveal-delay": `${delay}ms`,
                ...(duration ? { "--reveal-duration": `${duration}ms` } : {}),
                ...style,
            }}
            {...props}
        >
            {children}
        </Tag>
    )
})

export default Reveal
