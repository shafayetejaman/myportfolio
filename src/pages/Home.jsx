import { useState } from "react"
import Navbar from "../component/Navbar"
import Hero from "../component/Hero"
import Stats from "../component/Stats"
import Experience from "../component/Experience"
import Projects from "../component/Projects"
import Skills from "../component/Skills"
import Education from "../component/Education"
import Contact from "../component/Contact"
import Footer from "../component/Footer"
import ScrollIndicator from "../component/ScrollIndicator"
import CustomCursor from "../component/CustomCursor"
import PowerCable from "../component/PowerCable"

export default function Home() {
    const [coreAlert, setCoreAlert] = useState(false)

    return (
        <div className="min-h-screen bg-background">
            <CustomCursor />
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-background"
            >
                Skip to content
            </a>

            <Navbar alert={coreAlert} />
            <ScrollIndicator />

            <main id="main-content">
                <Hero coreAlert={coreAlert} onAlertChange={setCoreAlert} />
                <Stats alert={coreAlert} />
                <Experience />
                <Projects />
                <Skills />
                <PowerCable>
                    <Education />
                    <Contact />
                </PowerCable>
            </main>

            <Footer />
        </div>
    )
}
