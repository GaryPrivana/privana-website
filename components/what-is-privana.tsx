"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./what-is-privana.module.css";

export function WhatIsPrivana() {
  const model = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = model.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add(styles.arrived);
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="what-is-privana" className={styles.section}>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <h2 id="what-is-privana">What is Privana?</h2>
          <p>Privana brings membership, sport, hospitality and finance together in one operating system for private clubs.</p>
          <p>Meet <strong>Privana Assist</strong>, your club’s AI employee. Ask it how dining sales compare with last week, or hand it Saturday’s event brief and get a running order back.</p>
        </div>
        <div ref={model} className={styles.model}>
          <Image
            src="/assets/marketing/club-model.webp"
            width={1100}
            height={819}
            sizes="(max-width: 760px) 92vw, (max-width: 1440px) 51vw, 720px"
            alt="Architectural model of a private club with a putting green, clay court and clubhouse dining terrace."
          />
          <svg viewBox="0 0 770 573" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path
              className={styles.light}
              pathLength="100"
              d="M202 401 C238 390 279 380 301 368 C310 359 306 350 323 342 C347 329 383 320 402 307 C424 292 427 280 417 270 Q410 263 409 261 C416 274 436 280 457 282 C494 284 519 286 544 290 Q564 294 594 287"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
