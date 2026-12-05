import { Github, Linkedin, Mail } from "lucide-react"
import { profile } from "../data/profile"

const icons = {
    github: Github,
    linkedin: Linkedin,
    mail: Mail,
}

const variants = {
    icon: "flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/40 text-subtitle transition duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-surface/50 hover:text-primary-alt hover:shadow-glow-sm",
    text: "flex min-h-11 items-center gap-2 rounded-full border border-border/70 bg-background/30 px-4 py-2 text-sm font-medium text-subtitle transition duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-surface/50 hover:text-primary-alt hover:shadow-glow-sm",
}

export default function ProfileLinks({
    items = profile.socials,
    variant = "icon",
    className = "",
}) {
    return (
        <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
            {items.map((item) => {
                const Icon = icons[item.icon]
                const external = item.href.startsWith("http")

                return (
                    <li key={item.label}>
                        <a
                            href={item.href}
                            {...(external
                                ? {
                                      target: "_blank",
                                      rel: "noopener noreferrer",
                                  }
                                : {})}
                            className={variants[variant]}
                            aria-label={
                                variant === "icon" ? item.label : undefined
                            }
                        >
                            <Icon size={18} aria-hidden="true" />
                            {variant === "text" && <span>{item.label}</span>}
                        </a>
                    </li>
                )
            })}
        </ul>
    )
}
