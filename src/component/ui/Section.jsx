import Reveal from "./Reveal"

export default function Section({ id, title, children, className = "" }) {
    return (
        <section
            id={id}
            aria-labelledby={`${id}-title`}
            className={`scroll-mt-24 py-16 sm:py-20 lg:py-24 ${className}`}
        >
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                <Reveal className="flex items-center gap-3 sm:gap-5">
                    {/* On mobile the title is centred with a rule on each side. */}
                    <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-gradient-to-r from-transparent to-border sm:hidden"
                    />
                    <h2
                        id={`${id}-title`}
                        className="text-center font-display text-3xl font-semibold tracking-tight text-natural sm:text-left sm:text-4xl"
                    >
                        {title}
                    </h2>
                    <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-gradient-to-r from-border to-transparent"
                    />
                </Reveal>
                <div className="mt-8 sm:mt-10">{children}</div>
            </div>
        </section>
    )
}
