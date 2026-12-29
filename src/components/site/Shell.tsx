import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { CustomCursor } from "@/components/CustomCursor";
import { fallbackFooterNav, fallbackHeader, fallbackLegal, fallbackSettings } from "@/lib/cms/fallback";
import { useNav, useSiteSettings } from "@/lib/cms/usePublic";
import { gsap, reducedMotion, ScrollTrigger, smooth, useGSAP } from "@/lib/motion";
import { Go } from "./Transition";
import { Wordmark } from "./Wordmark";
import "@/styles/site.css";

function useSmoothScroll() {
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const lenis = new Lenis({ lerp: 0.12 });
    smooth.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); smooth.current = null; };
  }, []);
}

function Header() {
  const edited = useNav("header", fallbackHeader);
  const links = edited.some((link) => link.href === "/") ? edited : [fallbackHeader[0], ...edited];
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [flat, setFlat] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      const under = Array.from(document.querySelectorAll<HTMLElement>("[data-head]")).filter((el) => { const box = el.getBoundingClientRect(); return box.top <= 40 && box.bottom > 40; }).pop();
      if (under) { setDark(under.dataset.head === "dark"); setFlat("flat" in under.dataset); }
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 160); last = y; }
      setSolid(y > 160);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(read); };
    read();
    const settle = window.setTimeout(read, 60);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.clearTimeout(settle); cancelAnimationFrame(frame); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
      if (event.key !== "Tab") return;
      const stops = [toggle.current!, ...Array.from(menu.current!.querySelectorAll<HTMLElement>("a"))];
      const at = stops.indexOf(document.activeElement as HTMLElement);
      if (event.shiftKey && at <= 0) { event.preventDefault(); stops[stops.length - 1].focus(); }
      else if (!event.shiftKey && at === stops.length - 1) { event.preventDefault(); stops[0].focus(); }
    };
    document.documentElement.style.overflow = "hidden";
    smooth.current?.stop();
    window.addEventListener("keydown", key);
    return () => { document.documentElement.style.overflow = ""; smooth.current?.start(); window.removeEventListener("keydown", key); };
  }, [open]);

  useGSAP(() => {
    const quick = reducedMotion();
    if (open) {
      gsap.set(menu.current, { visibility: "visible" });
      gsap.fromTo(".menu-disc", { scale: 0 }, { scale: 1, duration: quick ? 0 : 0.7, stagger: quick ? 0 : 0.08, ease: "power3.inOut" });
      gsap.fromTo(".menu-link", { yPercent: quick ? 0 : 110 }, { yPercent: 0, duration: quick ? 0 : 0.8, stagger: quick ? 0 : 0.05, delay: quick ? 0 : 0.35 });
    } else {
      gsap.to(".menu-disc", { scale: 0, duration: quick ? 0 : 0.45, stagger: quick ? 0 : { each: 0.05, from: "end" }, ease: "power3.in" });
      gsap.to(".menu-link", { yPercent: 110, duration: quick ? 0 : 0.25, ease: "power2.in" });
      gsap.set(menu.current, { visibility: "hidden", delay: quick ? 0 : 0.6 });
    }
  }, { dependencies: [open], scope: menu });

  return (
    <header className={`site-header${dark || open ? " on-dark" : ""}${flat && !open ? " on-colour" : ""}${hidden && !open ? " is-hidden" : ""}${solid && !open ? " is-solid" : ""}`}>
      <a className="skip" href="#main">Skip to content</a>
      <Go to="/" className="site-logo" aria-label="Tipple Works Co., home"><Wordmark /></Go>
      <nav className="site-nav" aria-label="Main">
        {links.map((link) => <Go key={link.id} to={link.href} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Go>)}
      </nav>
      <button ref={toggle} type="button" className="menu-button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((value) => !value)}>
        <span className="menu-dots" aria-hidden="true"><i /><i /><i /></span>{open ? "Close" : "Menu"}
      </button>
      <div ref={menu} id="site-menu" className="site-menu" style={{ visibility: "hidden" }}>
        <i className="menu-disc" /><i className="menu-disc" /><i className="menu-disc" />
        <nav aria-label="Menu">
          {links.map((link) => <span className="mask" key={link.id}><Go className="menu-link" to={link.href} onClick={() => setOpen(false)} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Go></span>)}
        </nav>
      </div>
    </header>
  );
}

function Footer({ invite }: { invite: boolean }) {
  const settings = useSiteSettings(fallbackSettings);
  const links = useNav("footer", fallbackFooterNav);
  const legal = useNav("legal", fallbackLegal);
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!invite || reducedMotion()) return;
    // The last two circles roll in from the sides and settle behind the words.
    gsap.from(".close-disc", { xPercent: (index) => [-130, 130][index], rotation: (index) => [-120, 120][index], ease: "none", scrollTrigger: { trigger: ".close", start: "top 85%", end: "bottom bottom", scrub: 0.6 } });
  }, { scope: root });

  return (
    <footer ref={root} className="site-footer">
      {invite && (
        <Go to="/contact" className="close" data-head="light" data-flat="">
          <span className="close-discs" aria-hidden="true"><i className="close-disc" /><i className="close-disc" /></span>
          <span className="close-text">Let’s talk</span>
          <span className="close-note">Tell us what you’re launching, fixing or dreaming up.</span>
        </Go>
      )}
      <div className="foot" data-head="dark">
        <Wordmark className="foot-logo" />
        <nav aria-label="Footer">{links.map((link) => <Go key={link.id} to={link.href}>{link.label}</Go>)}</nav>
        <address>
          <a href={`mailto:${settings.email}`}>{settings.email}</a>
          <a href={settings.phone_href}>{settings.phone}</a>
          <span>{settings.address}</span>
        </address>
        <div className="foot-social">
          <a href={settings.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={settings.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
      <div className="foot-legal"><span>{settings.copyright}</span>{legal.map((link) => <Go key={link.id} to={link.href}>{link.label}</Go>)}</div>
    </footer>
  );
}

export function Shell({ children, invite = true }: { children: ReactNode; invite?: boolean }) {
  useSmoothScroll();
  return (
    <div className="site">
      <CustomCursor />
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer invite={invite} />
    </div>
  );
}
