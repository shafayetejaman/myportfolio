import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { navigation } from "../data/navigation"
import { profile } from "../data/profile"
import ProfileLinks from "./ProfileLinks"

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        if (!open) return

        const onKeyDown = (event) => {
            if (event.key === "Escape") setOpen(false)
        }

        document.addEventListener("keydown", onKeyDown)
        return () => document.removeEventListener("keydown", onKeyDown)
    }, [open])

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    const isSolid = scrolled || open

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
                isSolid
                    ? "border-b border-border/50 bg-black"
                    : "border-b border-transparent bg-transparent"
            }`}
        >
            <nav
                aria-label="Main navigation"
                className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
            >
                <a
                    href="#about"
                    className="flex min-h-11 items-center font-display text-lg font-semibold tracking-tight text-natural transition hover:text-primary-alt"
                >
                    {profile.firstName}
                </a>

                <div className="hidden items-center gap-1 md:flex">
                    <ul className="flex items-center gap-1">
                        {navigation.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    className="flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-subtitle transition duration-200 hover:bg-surface/40 hover:text-natural"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <span
                        aria-hidden="true"
                        className="mx-2 h-5 w-px bg-border/80"
                    />
                    <ProfileLinks />
                </div>

                <button
                    type="button"
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    aria-controls="mobile-navigation"
                    onClick={() => setOpen((value) => !value)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border/70 text-natural transition hover:border-primary/60 hover:text-primary-alt md:hidden"
                >
                    {open ? (
                        <X size={20} aria-hidden="true" />
                    ) : (
                        <Menu size={20} aria-hidden="true" />
                    )}
                </button>
            </nav>

            <div
                id="mobile-navigation"
                className={`${open ? "block" : "hidden"} border-t border-border/50 bg-background/95 md:hidden`}
            >
                <div className="mx-auto w-full max-w-6xl px-5 py-4 sm:px-8">
                    <ul className="flex flex-col gap-1">
                        {navigation.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-subtitle transition duration-200 hover:bg-surface/40 hover:text-natural"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 border-t border-border/50 pt-4">
                        <ProfileLinks />
                    </div>
                </div>
            </div>
        </header>
    )
}
