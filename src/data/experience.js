export const experience = [
    {
        role: "Assistant Programmer",
        company: "ICON Information System LTD.",
        period: "September 2026 – Present",
        projects: [
            {
                title: "Biometric attendance app",
                icon: "fingerprint",
                description:
                    "Python and Qt desktop application with a modular architecture that supports multiple hardware brands.",
                tools: ["Python", "PySide6", "Laravel"],
            },
            {
                title: "Digital e-paper for Nikhad Khobor",
                icon: "newspaper",
                description:
                    "Interactive online newspaper viewer with an automated cutting section tool.",
                link: {
                    label: "View e-paper",
                    href: "https://www.nikhadkhobor.com/e-paper",
                },
                tools: ["Python", "Django", "React", "TypeScript", "MySQL"],
            },
            {
                title: "AI chatbot",
                icon: "bot",
                description:
                    "Built for the RoshBD Flutter app and the ICON ISL website; answers FAQs and account data based on role.",
                // TODO: This looks like a test site, swap for the live address if there is one.
                link: {
                    label: "View chatbot",
                    href: "https://test.iconisl.com",
                },
                tools: ["Laravel", "React", "TypeScript"],
            },
        ],
    },
]
