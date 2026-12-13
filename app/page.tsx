import { Hero } from "@/components/Hero"
import { Practice } from "@/components/Practice"
import { SelectedWork } from "@/components/SelectedWork"
import { Experience } from "@/components/Experience"
import { ClientWork } from "@/components/ClientWork"
import { Skills } from "@/components/Skills"
import { Contact } from "@/components/Contact"
import { ProfilePageStructuredData } from "@/components/StructuredData"

export default function Home() {
  return (
    <>
      <ProfilePageStructuredData />
      <Hero />
      <Practice />
      <SelectedWork />
      <Experience />
      <ClientWork />
      <Skills />
      <Contact />
    </>
  )
}
