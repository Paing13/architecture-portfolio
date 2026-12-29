"use client";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
const links = [["Studio", ["About", "Approach", "Journal"]], ["Explore", ["Projects", "Services", "Contact"]], ["Connect", ["Instagram ↗", "LinkedIn ↗", "hello@formandfield.studio"]]];
export function SiteFooter() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true, margin: "-15%" });
  const hrefFor = (item: string) => item.includes("@") ? "mailto:hello@formandfield.studio" : item === "Projects" ? "/projects" : item === "Services" ? "/services" : item === "Contact" ? "/contact" : "/studio";
  return <footer ref={ref} className="site-footer"><div className="footer-link-grid">{links.map(([title, items]) => <div key={title as string}><p>{title}</p>{(items as string[]).map((item) => <Link key={item} href={hrefFor(item)}>{item}</Link>)}</div>)}</div><motion.div className="footer-wordmark" initial={{ opacity: 0, y: 35, letterSpacing: "-.2em" }} animate={visible ? { opacity: 1, y: 0, letterSpacing: "-.105em" } : {}} transition={{ duration: 1.1, ease: [0.16,1,.3,1] }}><span>FORM</span><i>&amp;</i><span>FIELD</span></motion.div><div className="footer-base"><span>© {new Date().getFullYear()} Form &amp; Field</span><span>Privacy policy&nbsp;&nbsp; Terms of use</span></div></footer>;
}
