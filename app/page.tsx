import Link from "next/link";
import { ArrowUpRight, MoveDownRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ProjectCard } from "@/components/project-card";
import { SectionLabel } from "@/components/section-label";
import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      <section className="hero-shell">
        <div className="hero-backdrop" />
        <div className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">Independent architecture studio</p>
            <h1>Spaces shaped by <em>place</em>, people, and possibility.</h1>
            <div className="hero-bottom">
              <p>We create considered environments that belong to their landscape and enrich daily life.</p>
              <Link className="round-link" href="/projects">View selected work <ArrowUpRight size={17} /></Link>
            </div>
          </div>
          <div className="hero-image image-grain scroll-parallax" role="img" aria-label="Modern concrete house beside a landscape" />
        </div>
        <div className="scroll-cue"><MoveDownRight size={16} /> Scroll to explore</div>
      </section>

      <section className="editorial-section intro-section">
        <SectionLabel index="01" label="What we do" />
        <Reveal className="intro-statement"><h2>We design enduring places at every scale.</h2></Reveal>
        <Reveal delay={0.08} className="intro-description"><p>From homes and hospitality to ambitious masterplans, our work starts with close observation and grows through collaboration.</p><Link className="text-link" href="/services">Explore our services <ArrowUpRight size={15} /></Link></Reveal>
      </section>

      <section className="services-strip" aria-label="Services">
        {[["01", "Architecture"], ["02", "Interior design"], ["03", "Master planning"]].map(([number, label]) => <Link href="/services" className="service-tile" key={number}><span>{number}</span><b>{label}</b><ArrowUpRight size={18} /></Link>)}
      </section>

      <section className="projects-section">
        <div className="section-topline"><SectionLabel index="02" label="Selected work" /><Link className="text-link" href="/projects">All projects <ArrowUpRight size={15} /></Link></div>
        <Reveal><h2 className="section-title">Projects grounded in their setting.</h2></Reveal>
        <div className="home-project-grid">
          <ProjectCard project={projects[0]} featured />
          <div className="project-stack"><ProjectCard project={projects[1]} /><ProjectCard project={projects[2]} /></div>
        </div>
      </section>

      <section className="approach-section">
        <div><SectionLabel index="03" label="Studio approach" /><Reveal><h2>Thoughtful process.<br />Lasting impact.</h2></Reveal></div>
        <div className="approach-copy"><p>We bring curiosity, technical rigor, and an open working process to every partnership.</p><div className="approach-list"><span><i>01</i> Discover</span><span><i>02</i> Define</span><span><i>03</i> Deliver</span></div><Link className="text-link" href="/studio">Inside the studio <ArrowUpRight size={15} /></Link></div>
      </section>

      <section className="journal-section"><div className="journal-image scroll-parallax" /><div className="journal-copy"><SectionLabel index="04" label="From the journal" /><h2>On building with the landscape, not over it.</h2><p>A conversation about quieter materials, local weather, and the long life of a building.</p><Link className="text-link" href="/studio">Read our point of view <ArrowUpRight size={15} /></Link></div></section>

      <section className="contact-cta"><p className="eyebrow">Start a conversation</p><h2>Have a place<br />in mind?</h2><Link className="light-pill" href="/contact">Get in touch <ArrowUpRight size={17} /></Link></section>
    </>
  );
}
