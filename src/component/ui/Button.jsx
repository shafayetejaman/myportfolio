import { classNameJoin } from "../../utils"

const variants = {
    primary:
        "bg-gradient-to-r from-primary to-primary-alt text-background shadow-glow-sm hover:-translate-y-1 hover:shadow-glow hover:brightness-110",
    outline:
        "border border-border bg-background/40 text-natural hover:-translate-y-1 hover:border-primary/60 hover:bg-surface/50 hover:text-primary-alt hover:shadow-glow-sm",
}

export default function Button({
    href,
    variant = "primary",
    className = "",
    children,
    ...props
}) {
    const classes = classNameJoin(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-200 will-change-transform",
        variants[variant],
        className
    )

    if (href) {
        return (
            <a href={href} className={classes} {...props}>
                {children}
            </a>
        )
    }

    return (
        <button type="button" className={classes} {...props}>
            {children}
        </button>
    )
}
