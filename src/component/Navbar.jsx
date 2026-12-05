import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { navigation } from "../data/navigation"
import { profile } from "../data/profile"
import ProfileLinks from "./ProfileLinks"

export default function Navbar({ alert = false }) {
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
    // Only tint the navbar while it sits over the hero at the very top.
    // Once scrolled down, keep the normal dark navbar.
    const themed = alert && !scrolled

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
                themed ? "hero-alert navbar-alert" : ""
            } ${
                isSolid
                    ? `border-b border-border/50 backdrop-blur-sm ${
                          themed ? "navbar-solid" : "bg-black/95"
                      }`
                    : "border-b border-transparent bg-transparent"
            }`}
        >
            <nav
                aria-label="Main navigation"
                className="relative mx-auto flex h-16 w-full max-w-6xl items-center px-5 sm:px-8"
            >
                <a
                    href="#about"
                    aria-label={`${profile.name} — About`}
                    className={`group flex min-h-11 shrink-0 items-center transition-all duration-500 ease-out ${
                        scrolled && !open
                            ? "max-w-[180px] opacity-100 md:pointer-events-none md:max-w-0 md:-translate-x-8 md:opacity-0"
                            : "max-w-[180px] translate-x-0 opacity-100"
                    }`}
                >
                    <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-surface/50 ring-1 ring-border/70 transition duration-300 group-hover:bg-surface/80 group-hover:shadow-glow-sm group-hover:ring-primary/50">
                        <span
                            aria-hidden="true"
                            className="monogram-ring absolute inset-0 rounded-full"
                        />
                        <span className="relative bg-gradient-to-br from-natural via-primary-alt to-primary bg-clip-text font-display text-[13px] font-bold tracking-[0.08em] text-transparent">
                            {profile.initials}
                        </span>
                    </span>
                </a>

                <div
                    className={`hidden items-center transition-all duration-500 ease-out md:absolute md:top-1/2 md:flex md:-translate-y-1/2 ${
                        scrolled
                            ? "md:left-1/2 md:-translate-x-1/2"
                            : "md:left-[calc(100%-2rem-11rem)] md:-translate-x-full"
                    }`}
                >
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
                </div>

                <div
                    className={`hidden items-center gap-3 transition-all duration-500 ease-out md:absolute md:right-8 md:top-1/2 md:flex md:-translate-y-1/2 ${
                        scrolled
                            ? "pointer-events-none translate-x-10 opacity-0"
                            : "translate-x-0 opacity-100"
                    }`}
                >
                    <span
                        aria-hidden="true"
                        className="h-5 w-px bg-border/80"
                    />
                    <ProfileLinks />
                </div>

                <button
                    type="button"
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    aria-controls="mobile-navigation"
                    onClick={() => setOpen((value) => !value)}
                    className="ml-auto flex h-11 w-11 items-center justify-center rounded-full border border-border/70 text-natural transition hover:border-primary/60 hover:text-primary-alt md:hidden"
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
                className={`navbar-menu ${open ? "block" : "hidden"} border-t border-border/50 md:hidden`}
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
