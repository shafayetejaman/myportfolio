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
        onVisible,
        children,
        style,
        ...props
    },
    forwardedRef
) {
    const localRef = useRef(null)
    const [visible, setVisible] = useState(false)

    const setRef = (node) => {
        localRef.current = node
        if (typeof forwardedRef === "function") forwardedRef(node)
        else if (forwardedRef) forwardedRef.current = node
    }

    useEffect(() => {
        const node = localRef.current
        if (!node) return

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setVisible(true)
            onVisible?.()
            return
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true)
                    onVisible?.()
                    if (once) observer.unobserve(node)
                } else if (!once) {
                    setVisible(false)
                }
            },
            { threshold, rootMargin }
        )

        observer.observe(node)
        return () => observer.disconnect()
    }, [once, onVisible, rootMargin, threshold])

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
