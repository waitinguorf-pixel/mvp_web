import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { Features } from "@/components/landing/features"
import { Pricing } from "@/components/landing/pricing"
import { Testimonials } from "@/components/landing/testimonials"
import { Footer } from "@/components/landing/footer"
import { AnimatePresence } from "framer-motion"

export function LandingPage() {
    return (
        <AnimatePresence>
            <div className="min-h-screen">
                <Header />
                <Hero />
                <Features />
                <Pricing />
                <Testimonials />
                <Footer />
            </div>
        </AnimatePresence>
    )
}