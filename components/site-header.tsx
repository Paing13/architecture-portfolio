"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const menus = {
  Studio: { image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=900&q=80", links: [["About the studio", "/studio"], ["Our approach", "/studio"], ["Journal", "/studio"]] },
  Services: { image: "https://images.unsplash.com/photo-1542621334-a254cf47733d?auto=format&fit=crop&w=900&q=80", links: [["Architecture", "/services"], ["Interior design", "/services"], ["Master planning", "/services"]] },
  Projects: { image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80", links: [["All projects", "/projects"], ["Residential", "/projects"], ["Hospitality", "/projects"]] },
} as const;
type MenuKey = keyof typeof menus;

export function SiteHeader() {
  const [active, setActive] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>("Studio");
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollEndTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const supportsScrollEnd = "onscrollend" in window;
    const handleScrollEnd = () => {
      if (scrollEndTimer.current) clearTimeout(scrollEndTimer.current);
      setIsScrolling(false);
    };
    const handleScroll = () => {
      if (mobileOpen) return;
      setIsScrolling(true);
      // Modern browsers report the true end of Lenis' inertial scroll.
      // A debounce remains only for browsers without scrollend support.
      if (!supportsScrollEnd) {
        if (scrollEndTimer.current) clearTimeout(scrollEndTimer.current);
        scrollEndTimer.current = setTimeout(handleScrollEnd, 260);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    if (supportsScrollEnd) window.addEventListener("scrollend", handleScrollEnd);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (supportsScrollEnd) window.removeEventListener("scrollend", handleScrollEnd);
      if (scrollEndTimer.current) clearTimeout(scrollEndTimer.current);
    };
  }, [mobileOpen]);

  return <motion.header className="site-header" animate={isScrolling && !mobileOpen ? { y: -106, opacity: 0 } : { y: 0, opacity: 1 }} transition={isScrolling ? { duration: 0.18, ease: "easeOut" } : { duration: 0.52, ease: [0.16, 1, 0.3, 1] }}><div className="header-wrap" onMouseLeave={() => setActive(null)}>
    <Link href="/" className="brand" aria-label="Form and Field home"><span>FORM</span><span>&amp; FIELD</span></Link>
    <nav className="desktop-nav" aria-label="Primary navigation">{(Object.keys(menus) as MenuKey[]).map((item) => <button key={item} onMouseEnter={() => setActive(item)} onFocus={() => setActive(item)} className={active === item ? "active" : ""}>{item}</button>)}</nav>
    <Link className="header-contact" href="/contact">Contact <ArrowUpRight size={14} /></Link>
    <button className="menu-button" aria-label="Open navigation" onClick={() => { setMobileSection("Studio"); setMobileOpen(true); }}><Menu size={20} /></button>
    <AnimatePresence>{active && <motion.div className="nav-mega" initial={{ opacity: 0, y: -8, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: .98 }} transition={{ duration: .23, ease: [0.16,1,.3,1] }}>
      <div className="mega-image" style={{ backgroundImage: `linear-gradient(90deg, rgba(17,18,16,.72), rgba(17,18,16,.1)), url(${menus[active].image})` }}><p>{active}</p></div>
      <div className="mega-links">{menus[active].links.map(([label, href], i) => <Link key={label} href={href} onClick={() => setActive(null)}><span>0{i + 1}</span>{label}<ArrowUpRight size={15} /></Link>)}</div>
    </motion.div>}</AnimatePresence>
  </div><AnimatePresence>{mobileOpen && <motion.div className="mobile-menu" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: .45, ease: [0.77,0,.18,1] }}><div className="mobile-menu-head"><Link href="/" className="brand" onClick={() => setMobileOpen(false)}><span>FORM</span><span>&amp; FIELD</span></Link><button aria-label="Close navigation" onClick={() => setMobileOpen(false)}><X size={22} /></button></div><nav className="mobile-menu-nav">{(Object.keys(menus) as MenuKey[]).map((item, index) => <div className={`mobile-menu-group ${mobileSection === item ? "is-open" : ""}`} key={item}><button type="button" aria-expanded={mobileSection === item} onClick={() => setMobileSection(mobileSection === item ? null : item)}><span>0{index + 1}</span>{item}<ChevronDown size={20} /></button><AnimatePresence initial={false}>{mobileSection === item && <motion.div className="mobile-submenu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .28, ease: [0.16,1,.3,1] }}>{menus[item].links.map(([label, href]) => <Link href={href} key={label} onClick={() => setMobileOpen(false)}>{label}<ArrowUpRight size={16} /></Link>)}</motion.div>}</AnimatePresence></div>)}<Link className="mobile-contact" href="/contact" onClick={() => setMobileOpen(false)}><span>Start a project</span><ArrowUpRight size={18} /></Link><p className="mobile-menu-note">Form &amp; Field · Architecture Studio</p></nav></motion.div>}</AnimatePresence></motion.header>;
}
