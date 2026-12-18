"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

.cinematic-footer-wrapper {
  font-family: 'Plus Jakarta Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  background: #0C0C0E;
  color: #FAFAF9;
}

@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes footer-heartbeat {
  0%, 100% { transform: scale(1); }
  15%, 45% { transform: scale(1.2); }
  30% { transform: scale(1); }
}

.animate-footer-scroll-marquee {
  animation: footer-scroll-marquee 38s linear infinite;
}

.animate-footer-heartbeat {
  animation: footer-heartbeat 2s cubic-bezier(0.25, 1, 0.5, 1) infinite;
}

.footer-glass-pill {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 10px 25px -10px rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.footer-glass-pill:hover {
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.28);
  transform: translateY(-2px);
}
`;

export type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: React.ElementType;
  };

const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLElement>(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const element = localRef.current;
      if (!element) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const h = rect.width / 2;
          const w = rect.height / 2;
          const x = e.clientX - rect.left - h;
          const y = e.clientY - rect.top - w;

          gsap.to(element, {
            x: x * 0.25,
            y: y * 0.25,
            scale: 1.03,
            ease: "power2.out",
            duration: 0.35,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            scale: 1,
            ease: "elastic.out(1, 0.35)",
            duration: 0.9,
          });
        };

        element.addEventListener("mousemove", handleMouseMove as any);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove as any);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    }, []);

    return (
      <Component
        ref={(node: HTMLElement) => {
          (localRef as any).current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) (forwardedRef as any).current = node;
        }}
        className={cn("cursor-pointer", className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

const MarqueeItem = () => (
  <div className="flex items-center space-x-10 px-5 text-white/75">
    <span>Soft &amp; Thick Premium Cotton</span> <span className="text-white/35">✦</span>
    <span>Fast Nationwide Delivery</span> <span className="text-white/35">✦</span>
    <span>7-Day Easy Size Exchange</span> <span className="text-white/35">✦</span>
    <span>Direct WhatsApp Ordering</span> <span className="text-white/35">✦</span>
    <span>Cash on Delivery Available</span> <span className="text-white/35">✦</span>
  </div>
);

export interface CinematicFooterProps {
  onNavigate?: (path: string) => void;
  whatsappUrl?: string;
}

export function CinematicFooter({
  onNavigate,
  whatsappUrl = "https://wa.me/923001234567?text=Hi%20VELOX%2C%20I%20would%20like%20to%20place%20an%20order.",
}: CinematicFooterProps = {}) {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !footerRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 88%",
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLink = (e: React.MouseEvent, path: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      <footer
        ref={footerRef}
        className="relative w-full overflow-hidden cinematic-footer-wrapper border-t border-white/10"
      >
        {/* Top Trust Marquee Strip */}
        <div className="w-full overflow-hidden border-b border-white/10 bg-white/[0.03] py-3.5">
          <div className="flex w-max animate-footer-scroll-marquee text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase">
            <MarqueeItem />
            <MarqueeItem />
          </div>
        </div>

        {/* Main Footer Content */}
        <div
          ref={contentRef}
          className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-12 sm:pt-16 pb-10 flex flex-col items-center text-center"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-white/55 mb-3">
            VELOX CLOTHING STORE
          </span>
          <h2
            className="text-3xl sm:text-5xl font-semibold tracking-tight text-white mb-4"
            style={{ fontFamily: "var(--font-display, 'Cormorant Garamond', Georgia, serif)" }}
          >
            Ready to Pick Your Next Favorite Outfit?
          </h2>
          <p className="text-xs sm:text-sm text-white/65 max-w-md mb-8 leading-relaxed">
            Shop online in seconds or message our team directly on WhatsApp for quick size advice and instant ordering.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap justify-center gap-3.5 w-full mb-7">
            <MagneticButton
              as="a"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full bg-white text-[#0A0A0A] font-bold text-xs sm:text-sm flex items-center gap-2.5 shadow-lg hover:bg-neutral-100 transition"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              Order on WhatsApp
            </MagneticButton>

            <MagneticButton
              as="a"
              href="/collections"
              onClick={(e: React.MouseEvent) => handleLink(e, "/collections")}
              className="footer-glass-pill px-7 py-3.5 rounded-full text-white font-semibold text-xs sm:text-sm flex items-center gap-2.5"
            >
              Browse All Clothes
            </MagneticButton>
          </div>

          {/* Quick Category Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 w-full pb-10 border-b border-white/10">
            <MagneticButton
              as="a"
              href="/collections?category=T-Shirts"
              onClick={(e: React.MouseEvent) => handleLink(e, "/collections?category=T-Shirts")}
              className="footer-glass-pill px-4.5 py-2.5 rounded-full text-white/80 hover:text-white font-medium text-xs"
            >
              T-Shirts
            </MagneticButton>
            <MagneticButton
              as="a"
              href="/collections?category=Hoodies"
              onClick={(e: React.MouseEvent) => handleLink(e, "/collections?category=Hoodies")}
              className="footer-glass-pill px-4.5 py-2.5 rounded-full text-white/80 hover:text-white font-medium text-xs"
            >
              Hoodies
            </MagneticButton>
            <MagneticButton
              as="a"
              href="/collections/new-arrivals"
              onClick={(e: React.MouseEvent) => handleLink(e, "/collections/new-arrivals")}
              className="footer-glass-pill px-4.5 py-2.5 rounded-full text-white/80 hover:text-white font-medium text-xs"
            >
              New Arrivals
            </MagneticButton>
            <MagneticButton
              as="a"
              href="/collections/best-sellers"
              onClick={(e: React.MouseEvent) => handleLink(e, "/collections/best-sellers")}
              className="footer-glass-pill px-4.5 py-2.5 rounded-full text-white/80 hover:text-white font-medium text-xs"
            >
              Best Sellers
            </MagneticButton>
            <MagneticButton
              as="a"
              href="/login"
              onClick={(e: React.MouseEvent) => handleLink(e, "/login")}
              className="footer-glass-pill px-4.5 py-2.5 rounded-full text-white/80 hover:text-white font-medium text-xs"
            >
              Member Sign In
            </MagneticButton>
          </div>

          {/* Bottom Copyright & Back to Top Bar */}
          <div className="w-full pt-8 grid grid-cols-1 md:grid-cols-3 items-center gap-4 text-center">
            {/* Column 1: Copyright on left (desktop) or center (mobile) */}
            <div className="text-white/55 text-[11px] font-medium tracking-wider uppercase order-2 md:order-1 md:text-left">
              © 2026 VELOX. All rights reserved.
            </div>

            {/* Column 2: 100% Dead-Centered "Made with ❤ by VELOX" Pill */}
            <div className="flex justify-center order-1 md:order-2">
              <div className="footer-glass-pill px-5 py-2 rounded-full inline-flex items-center justify-center gap-1.5 whitespace-nowrap flex-nowrap select-none">
                <span className="text-white/70 text-[10px] font-semibold uppercase tracking-widest">Made with</span>
                <span className="animate-footer-heartbeat text-xs text-red-400 inline-block px-0.5">❤</span>
                <span className="text-white/70 text-[10px] font-semibold uppercase tracking-widest">by</span>
                <span className="text-white font-bold text-xs tracking-wider ml-0.5">VELOX</span>
              </div>
            </div>

            {/* Column 3: Back to top button on right (desktop) */}
            <div className="flex justify-center md:justify-end order-3">
              <MagneticButton
                as="button"
                onClick={scrollToTop}
                aria-label="Scroll to top"
                className="w-10 h-10 rounded-full footer-glass-pill flex items-center justify-center text-white/80 hover:text-white group"
              >
                <svg className="w-4 h-4 transform group-hover:-translate-y-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </MagneticButton>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default CinematicFooter;
