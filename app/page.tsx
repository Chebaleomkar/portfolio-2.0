import { Hero } from "@/components/Hero"
import { Services } from "@/components/Services"
import { Skills } from "@/components/Skills"
import { FeaturedWork } from "@/components/FeaturedWork"
import { StatsSection } from "@/components/StatsSection"
import { Testimonials } from "@/components/Testimonials"
import { ProfilePageStructuredData } from "@/components/StructuredData"

export default function Home() {
  return (
    <>
      <ProfilePageStructuredData />
      <Hero />
      <Services />
      <Skills />
      <FeaturedWork />
      <StatsSection />
      <Testimonials />
    </>
  )
}
