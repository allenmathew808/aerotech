import { Hero } from "@/components/sections/Hero"
import { Pillars } from "@/components/sections/Pillars"
import { Capabilities } from "@/components/sections/Capabilities"
import { Machinery } from "@/components/sections/Machinery"
import { Quality } from "@/components/sections/Quality"
import { Industries } from "@/components/sections/Industries"
import { RfqBand } from "@/components/sections/RfqBand"
import { RfqForm } from "@/components/sections/RfqForm"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pillars />
      <Capabilities />
      <Machinery />
      <Quality />
      <Industries />
      <RfqBand />
      <RfqForm />
    </>
  )
}
