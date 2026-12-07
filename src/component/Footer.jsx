import { ArrowUp, MapPin } from "lucide-react"
import { profile } from "../data/profile"

export default function Footer() {
    return (
        <footer className="border-t border-border/50 py-8">
            <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-5 text-center text-sm text-subtitle sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:text-left">
                <p className="flex min-h-11 items-center justify-center gap-2 sm:justify-start">
                    <MapPin size={16} aria-hidden="true" />
                    {profile.location}
                </p>
                <a
                    href="#about"
                    className="flex min-h-11 w-fit items-center gap-2 font-medium text-subtitle transition hover:text-primary-alt"
                >
                    Back to top
                    <ArrowUp size={16} aria-hidden="true" />
                </a>
            </div>
        </footer>
    )
}
