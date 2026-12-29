import { createContext, forwardRef, useCallback, useContext, useEffect, useLayoutEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { Link, useLocation, useNavigate, type LinkProps } from "react-router-dom";
import { gsap, reducedMotion, ScrollTrigger, smooth } from "@/lib/motion";

type Go = (to: string, x: number, y: number) => void;
const TransitionContext = createContext<Go>(() => undefined);

/** Three circles open from the pointer, the page changes, and they return to the logo. */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const layer = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const discs = () => Array.from(layer.current?.children || []);
  const reach = (x: number, y: number) => (Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 2.1) / 100;

  const go = useCallback<Go>((to, x, y) => {
    if (busy.current) return;
    if (reducedMotion()) return navigate(to);
    busy.current = true;
    gsap.set(layer.current, { autoAlpha: 1 });
    gsap.fromTo(discs(), { x, y, scale: 0 }, { scale: reach(x, y), duration: 0.6, stagger: 0.09, ease: "power3.inOut", onComplete: () => navigate(to) });
  }, [navigate]);

  useLayoutEffect(() => {
    if (window.location.hash) return;
    if (smooth.current) smooth.current.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    if (busy.current) {
      const box = document.querySelector(".site-header .mark-disc")?.getBoundingClientRect();
      const x = box ? box.left + box.width / 2 : 40;
      const y = box ? box.top + box.height / 2 : 40;
      gsap.set(discs(), { x, y, scale: reach(x, y) });
      gsap.to(discs(), { scale: 0, duration: 0.75, stagger: { each: 0.08, from: "end" }, ease: "power3.inOut", delay: 0.05, onComplete: () => { busy.current = false; gsap.set(layer.current, { autoAlpha: 0 }); } });
    }
    return () => window.clearTimeout(refresh);
  }, [pathname]);

  return (
    <TransitionContext.Provider value={go}>
      {children}
      <div ref={layer} className="page-discs" aria-hidden="true"><i /><i /><i /></div>
    </TransitionContext.Provider>
  );
}

export const Go = forwardRef<HTMLAnchorElement, LinkProps & { to: string }>(function Go({ to, onClick, ...props }, ref) {
  const go = useContext(TransitionContext);
  const { pathname } = useLocation();
  const click = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || props.target || !to.startsWith("/") || to.includes("#")) return;
    event.preventDefault();
    if (to === pathname) return window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
    const box = event.currentTarget.getBoundingClientRect();
    const keyboard = event.detail === 0;
    go(to, keyboard ? box.left + box.width / 2 : event.clientX, keyboard ? box.top + box.height / 2 : event.clientY);
  };
  return <Link ref={ref} to={to} onClick={click} {...props} />;
});
