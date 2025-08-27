import { Metadata } from "next"
import { Machinery } from "@/components/sections/Machinery"

export const metadata: Metadata = {
  title: "Machinery",
  description: "Our state-of-the-art Haas CNC machines and precision inspection equipment for high-quality manufacturing.",
}

export default function MachineryPage() {
  return <Machinery />
}
