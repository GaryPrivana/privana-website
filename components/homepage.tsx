import Link from "next/link";
import localFont from "next/font/local";
import { Manrope } from "next/font/google";
import { ContactFormSection } from "./contact-form-section";
import { HeroScrollPrompt } from "./hero-scroll-prompt";
import { HomepageHeader } from "./homepage-header";
import { PrivanaLogo } from "./privana-logo";
import { PrivanaAssistInteractiveDemo } from "./privana-assist-interactive-demo";
import { WhatIsPrivana } from "./what-is-privana";
import { navItems } from "./site-data";

import { ClubDepartments, ClubFilms } from "./marketing-sections";
import styles from "./marketing-sections.module.css";
import mobile from "./homepage-mobile.module.css";

const marketingFont = localFont({ src: "./marketing-manrope.woff2", weight: "400 800", display: "swap" });
const demoLink = "#demo";
const footerLinks = [...navItems, { label: "Book a demo", href: demoLink }];
const heroFont = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});
const sharedDemoCtaClass =
  "inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-xs font-semibold tracking-[0.1em] text-[#10131a] transition duration-300 hover:bg-white/92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

export function Homepage() {
  return (
    <>
      <HomepageHeader
        demoLink={demoLink}
        heroFontClassName={heroFont.className}
        heroDemoCtaClass={sharedDemoCtaClass}
      />

      <main id="top" className="bg-[#f5f3f8]">
        <section
          id="hero"
          className={`relative isolate flex min-h-screen overflow-hidden bg-[#020304] px-6 pb-16 pt-36 text-white sm:pb-20 sm:pt-44 ${heroFont.className} ${mobile.hero}`}
        >
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="https://privana-website-images.s3.eu-north-1.amazonaws.com/website_hero_background_video.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="pointer-events-none absolute inset-0 bg-black/70" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(101,215,206,0.16),transparent_42%),radial-gradient(circle_at_85%_22%,rgba(142,106,198,0.14),transparent_38%),linear-gradient(180deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.68)_100%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-[-18rem] h-[28rem] bg-[radial-gradient(ellipse_at_center,rgba(101,215,206,0.08),transparent_65%)]" />

          <div className={`container-shell relative z-10 flex flex-1 items-center ${mobile.heroShell}`}>
            <div className="mx-auto w-full max-w-6xl text-center">
              <div className={`mx-auto h-[clamp(15rem,34vw,24rem)] w-full max-w-[1800px] ${mobile.heroLogo}`}>
                <PrivanaLogo
                  variant="white"
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 95vw, 1800px"
                  scale={2.45}
                />
              </div>
              <p className={`hero-editorial-line mx-auto mt-11 max-w-4xl text-balance text-lg font-normal leading-[1.24] tracking-[-0.008em] text-white/84 sm:text-[1.65rem] lg:max-w-none lg:text-[2.08rem] lg:whitespace-nowrap ${mobile.headline}`}>
                Built for the World’s Most <span className="signature-emphasis">Exceptional</span> Clubs
              </p>
              <div className={`mt-16 ${mobile.heroAction}`}>
                <Link href={demoLink} className={sharedDemoCtaClass}>
                  BOOK A DEMO
                </Link>
              </div>
            </div>
          </div>

          <HeroScrollPrompt
            targetId="hero-showcase"
            className={`${heroFont.className} ${mobile.explore}`}
          />
        </section>

        <div id="hero-showcase" className={`${styles.marketing} ${marketingFont.className}`}>
          <WhatIsPrivana />
          <PrivanaAssistInteractiveDemo />
          <ClubDepartments />
          <ClubFilms />
        </div>
      </main>

      <ContactFormSection />

      <footer id="contact" className="relative -mt-4 border-t border-white/10 bg-black py-4 text-white sm:py-6">
        <div className="container-shell grid gap-y-2 md:grid-cols-[1fr_auto] md:gap-x-6">
          <Link
            href="#top"
            aria-label="Privana — back to top"
            className="block h-11 w-36 justify-self-start rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <PrivanaLogo variant="white" sizes="144px" className="[&_img]:object-cover" />
          </Link>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-4 sm:gap-x-6">
              {footerLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex min-h-11 items-center rounded-sm text-sm text-white/75 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-xs text-white/55">© {new Date().getFullYear()} Privana</p>
        </div>
      </footer>
    </>
  );
}
