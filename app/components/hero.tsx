"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { GoogleRating } from "../google-rating";
import { FreshOnShow } from "./fresh-on-show";
import { HandDrawnUnderline } from "./hand-drawn-underline";
import { HERO_INTRO, shouldPlayHeroIntro } from "./hero-intro";
import { NotchedCard } from "./notched-card";
import { RotatingPlace } from "./rotating-place";
import { TrustPill } from "./trust-pill";

// Fades up once the card has mostly faded in; each line passes its own delay. A CSS animation rather
// than state, so the copy never waits on the page's scripts.
const entrance =
  "animate-in fade-in-0 slide-in-from-bottom-3 fill-mode-both duration-700 ease-out motion-reduce:animate-none";

/** The homepage hero. Its intro plays every time the homepage is shown, not just on first load. */
export function Hero({ google }: { google: GoogleRating }) {
  return (
    <FreshOnShow>
      <HeroCard google={google} />
    </FreshOnShow>
  );
}

function HeroCard({ google }: { google: GoogleRating }) {
  const [settled, setSettled] = useState(false);
  const [pillOpen, setPillOpen] = useState(false);
  const [underlined, setUnderlined] = useState(false);
  const [playVideo, setPlayVideo] = useState(false);

  // The card and copy fade in with CSS, which starts at first paint. These cues then raise the trust
  // pill and, a beat after it all settles, underline the phone line.
  useEffect(() => {
    const reduced = !shouldPlayHeroIntro();
    const timers = [
      setTimeout(() => setSettled(true), reduced ? 0 : HERO_INTRO.copyAt),
      setTimeout(() => setPillOpen(true), reduced ? 0 : HERO_INTRO.pillAt),
      setTimeout(
        () => setUnderlined(true),
        reduced ? 0 : HERO_INTRO.underlineAt,
      ),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  // Hold the video until the page has loaded, so it can't take bandwidth from the poster, styles and
  // scripts. The poster is its first frame, so the swap doesn't show.
  useEffect(() => {
    const start = () => setPlayVideo(true);
    if (document.readyState === "complete") {
      const timer = setTimeout(start, 0);
      return () => clearTimeout(timer);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return (
    <section
      id="top"
      className="site-container shrink-0 grow pt-2 [--site-max:125rem]"
    >
      {/* Holds white for half a second, then fades in. In CSS, so the hold is the only wait. */}
      <div className="animate-in fade-in-0 fill-mode-backwards delay-500 duration-700 ease-out motion-reduce:animate-none">
        <NotchedCard
          notchOpen={pillOpen}
          notch={<TrustPill google={google} show={pillOpen} />}
          // Fill the viewport below the 5rem nav, leaving 1rem under the card; floor it for short screens.
          className="relative flex h-[calc(100svh-6.5rem)] min-h-[600px] flex-col rounded-[28px] bg-[#0b2440] sm:min-h-[520px]"
        >
          {/* The video's first frame, fetched first, showing through until the video can play. */}
          <Image
            src="/images/hero-video-poster.webp"
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            // A portrait card crops the wide frame to its height, so it is drawn far wider than the screen.
            sizes="(orientation: portrait) 160vw, 100vw"
            className="object-cover"
          />
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={playVideo ? "/videos/hero_video.webm" : undefined}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(1,20,45,0.82)_0%,rgba(1,20,45,0.55)_42%,rgba(1,20,45,0.05)_75%)]" />

          <div className="relative z-10 flex flex-1 flex-col justify-center gap-7 px-6 pt-12 pb-44 text-white sm:w-[724px] sm:px-16 sm:pb-24 2xl:w-[948px]">
            <h1
              className={cn(
                entrance,
                "delay-1150 text-[clamp(2.5rem,11vw,3rem)] leading-[1.02] font-extrabold tracking-[-0.025em] sm:w-[711px] sm:max-w-[calc(100vw-8rem)] sm:text-[55px] 2xl:w-[931px] 2xl:text-[72px]",
              )}
            >
              Pressure washing and soft washing{" "}
              {/* Kept together so the town never strands "in" on a line of its own. */}
              <span className="whitespace-nowrap">
                in <RotatingPlace running={settled} />
              </span>
            </h1>

            {/* Wrapped so the entrance timing doesn't slow the button's own hover transition. */}
            <div className={cn(entrance, "delay-1300")}>
              <Button
                variant="brand"
                size="xl"
                nativeButton={false}
                render={<Link href="/contact" />}
                className="w-fit"
              >
                Book a free estimate
              </Button>
            </div>

            <a
              href="tel:9035398960"
              className={cn(
                entrance,
                "relative w-fit pb-2 text-base font-semibold whitespace-nowrap text-white delay-1450",
              )}
            >
              Prefer to talk? (903) 539-8960
              <HandDrawnUnderline drawn={underlined} />
            </a>
          </div>
        </NotchedCard>
      </div>
    </section>
  );
}
