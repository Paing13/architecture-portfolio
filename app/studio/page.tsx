import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";

export default function StudioPage() { return <>
  <section className="page-hero studio-hero"><div><p className="eyebrow">The studio</p><h1>Architecture with a strong sense of <em>belonging.</em></h1></div><p>Form & Field is an independent practice working across architecture, interiors, and the public realm.</p></section>
  <section className="studio-image-wide" role="img" aria-label="A sculptural modern building" />
  <section className="editorial-section studio-intro"><SectionLabel index="01" label="Our point of view" /><Reveal><h2>We believe a building should feel inevitable in its place, yet open new possibilities for how people live.</h2></Reveal></section>
  <section className="values-grid"><article><span>01</span><h3>Listen first</h3><p>Every brief begins by understanding the people, climate, culture, and particular character of a site.</p></article><article><span>02</span><h3>Work together</h3><p>We bring clients, consultants, makers, and communities into the conversation early and often.</p></article><article><span>03</span><h3>Make it last</h3><p>We pursue useful, adaptable, low-impact architecture built for a long and generous life.</p></article></section>
  <section className="team-section"><SectionLabel index="02" label="People" /><div><h2>A small studio with a wide field of expertise.</h2><p>Our team brings together architects, interior designers, planners, and collaborators with a shared care for the built environment.</p><Link href="/contact" className="text-link">Work with us <ArrowUpRight size={15} /></Link></div></section>
</> }
