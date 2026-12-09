import { Mail } from "lucide-react"
import { contact } from "../data/contact"
import { profile } from "../data/profile"
import { usePowerCableCard } from "./powerCableContext"
import Button from "./ui/Button"
import Reveal from "./ui/Reveal"

function WhatsAppIcon({ size = 18 }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    )
}

export default function Contact() {
    const contactCard = usePowerCableCard(2)

    return (
        <section
            id="contact"
            aria-labelledby="contact-title"
            className="scroll-mt-24 pb-16 pt-16 sm:pt-20 lg:pb-24"
        >
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                <Reveal
                    data-cable-anchor="0.5"
                    ready={contactCard.ready}
                    revealOnReady={contactCard.revealOnReady}
                    onVisible={contactCard.onVisible}
                    className="relative overflow-hidden rounded-3xl border border-border/70 bg-contact-gradient p-6 shadow-glow sm:p-10 lg:p-14"
                >
                    <div className="relative flex flex-col items-center gap-9 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
                        <div className="max-w-xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-alt">
                                Contact
                            </p>
                            <h2
                                id="contact-title"
                                className="mt-3 font-display text-3xl font-semibold tracking-tight text-natural sm:text-4xl"
                            >
                                {contact.heading}
                            </h2>
                            <p className="mt-4 text-base leading-7 text-subtitle">
                                {contact.message}
                            </p>
                        </div>

                        <div className="flex w-full flex-col items-center gap-3 sm:w-auto lg:items-end">
                            <Button
                                href={`mailto:${profile.email}`}
                                variant="outline"
                                className="w-full max-w-full px-4 text-xs sm:w-auto sm:px-6 sm:text-sm !bg-primary-alt/[0.16] backdrop-blur-md !border-primary/55 text-primary-alt"
                            >
                                <Mail
                                    size={18}
                                    aria-hidden="true"
                                    className="shrink-0"
                                />
                                <span className="min-w-0 break-all">
                                    {profile.email}
                                </span>
                            </Button>
                            <a
                                href={profile.whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex min-h-11 w-fit items-center gap-2 rounded-full border border-border/70 bg-background/30 px-4 py-2 text-sm font-medium text-subtitle transition duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-surface/50 hover:text-primary-alt lg:ml-auto"
                                aria-label={`Chat on WhatsApp: ${profile.phoneDisplay}`}
                            >
                                <WhatsAppIcon />
                                {profile.phoneDisplay}
                            </a>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}
