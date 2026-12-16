"use client";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";
export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header"><div className="container nav-wrap">
    <Link href="/" className="brand" aria-label="NIMVION DIGITAL home"><span className="brand-mark">N</span><span className="brand-name">NIMVION<span>DIGITAL</span></span></Link>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}><span/><span/><span/></button>
    <nav className={open ? "nav-links open" : "nav-links"}>{site.nav.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}<Link className="button button-small" href="/contact" onClick={() => setOpen(false)}>Start a Project <span>↗</span></Link></nav>
  </div></header>;
}
