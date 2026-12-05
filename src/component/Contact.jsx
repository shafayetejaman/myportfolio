import { Mail } from "lucide-react"
import { contact } from "../data/contact"
import { profile } from "../data/profile"
import Button from "./ui/Button"
import ProfileLinks from "./ProfileLinks"
import Reveal from "./ui/Reveal"

const socialLinks = profile.socials.filter((social) => social.icon !== "mail")

export default function Contact() {
    return (
        <section
            id="contact"
            aria-labelledby="contact-title"
            className="scroll-mt-24 pb-16 pt-16 sm:pt-20 lg:pb-24"
        >
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                <Reveal className="relative overflow-hidden rounded-3xl border border-border/70 bg-contact-gradient p-6 shadow-glow sm:p-10 lg:p-14">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 bg-hero-glow"
                    />

                    <div className="relative flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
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

                        <div className="flex flex-col gap-3">
                            <Button
                                href={`mailto:${profile.email}`}
                                className="w-full sm:w-auto"
                            >
                                <Mail size={18} aria-hidden="true" />
                                {profile.email}
                            </Button>
                            <ProfileLinks
                                items={socialLinks}
                                variant="text"
                                className="sm:justify-end"
                            />
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}
