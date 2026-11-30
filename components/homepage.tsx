import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import { Manrope } from "next/font/google";
import { ContactFormSection } from "./contact-form-section";
import { HeroScrollPrompt } from "./hero-scroll-prompt";
import { HomepageHeader } from "./homepage-header";
import { PrivanaLogo } from "./privana-logo";
import { PrivanaAssistInteractiveDemo } from "./privana-assist-interactive-demo";

import { ClubDepartments, ClubFilms } from "./marketing-sections";
import styles from "./marketing-sections.module.css";
import mobile from "./homepage-mobile.module.css";

const marketingFont = localFont({ src: "./marketing-manrope.woff2", weight: "400 800", display: "swap" });
const demoLink = "#demo";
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
          <PrivanaAssistInteractiveDemo />
          <ClubDepartments />
          <ClubFilms />
        </div>
      </main>

      <ContactFormSection />

      <footer id="contact" className="bg-black pb-20 pt-16 text-white">
        <div className="container-shell grid gap-12 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.55fr)_repeat(4,minmax(0,1fr))] lg:gap-x-14">
          <div className="max-w-[420px] text-left justify-self-start">
            <div className="relative h-[5.5rem] w-[800px] max-w-full">
              <Image
                src="https://privana-website-images.s3.amazonaws.com/Privana%20Logo%20-%20White%20Text%20%28Transparent%20BG%29.png"
                alt="Privana"
                fill
                sizes="420px"
                className="object-contain object-left"
              />
            </div>
            <p className="mt-5 max-w-[34ch] text-sm leading-relaxed text-white/55">
              Premium operations infrastructure for modern member-led clubs.
            </p>
          </div>
          <FooterColumn
            title="Information"
            links={[
              { label: "Club Operations", href: "#solutions" },
              { label: "CRM", href: "#solutions" },
              { label: "Reservations", href: "#solutions" },
              { label: "Membership", href: "#solutions" },
              { label: "Hotel", href: "#solutions" },
              { label: "Inventory", href: "#solutions" },
            ]}
          />
          <FooterColumn
            title="Company"
            links={[
              { label: "About", href: "#privana-assist-demo" },
              { label: "Team", href: "#privana-assist-demo" },
              { label: "Careers", href: "#contact" },
              { label: "Partners", href: "#contact" },
            ]}
          />
          <FooterColumn
            title="Accreditations"
            links={[
              { label: "GDPR Compliant", href: "#contact" },
              { label: "SOC 2 Ready", href: "#contact" },
              { label: "ISO 27001", href: "#contact" },
            ]}
          />
          <div>
            <h4 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/55">
              Follow Us
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://www.linkedin.com/company/privana"
                  className="text-sm text-white/68 transition hover:text-white"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/privana"
                  className="text-sm text-white/68 transition hover:text-white"
                >
                  X
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/privana"
                  className="text-sm text-white/68 transition hover:text-white"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}

type FooterColumnProps = {
  title: string;
  links: { label: string; href: string }[];
};

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div>
      <h4 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/55">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-white/68 transition hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
