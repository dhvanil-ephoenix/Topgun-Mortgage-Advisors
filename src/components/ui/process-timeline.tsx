"use client";

// Adapted from the 21st.dev "Timeline" (built using Hyperiux Vault,
// https://vault.hyperiux.com). TGMA changes: data comes in through `items`
// (alternating above and below the line automatically), scroll positions are
// computed from the item count, colors and type follow the site tokens, text
// has readable minimum sizes on tablets, and phones and reduced motion get a
// static vertical list (a side-scrolling track leaves cards half off-screen).

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

export interface TimelineItem {
  id: string;
  label: string;
  title: string;
  body: string;
}

export interface ProcessTimelineProps {
  id?: string;
  eyebrow?: React.ReactNode;
  title: string;
  period: string;
  items: TimelineItem[];
  image: { src: string; alt: string; width: number; height: number };
  className?: string;
}

/** Scroll windows (in % of the section) for each milestone's reveal. */
function positions(count: number, mobile: boolean): Array<[number, number]> {
  const [first, last, span] = mobile ? [22, 69, 10] : [6, 65, 20];
  const step = count > 1 ? (last - first) / (count - 1) : 0;
  return Array.from({ length: count }, (_, i) => {
    const start = first + i * step;
    return [start, start + span];
  });
}

export function ProcessTimeline(props: ProcessTimelineProps) {
  const reducedMotion = usePrefersReducedMotion();
  const phone = useMediaQuery("(max-width: 767px)");
  return reducedMotion || phone ? <StaticTimeline {...props} /> : <ScrollTimeline {...props} />;
}

function ScrollTimeline({ id, eyebrow, title, period, items, image, className }: ProcessTimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const top = items.filter((_, i) => i % 2 === 0);
  const bottom = items.filter((_, i) => i % 2 === 1);
  const isTop = new Set(top.map((item) => item.id));

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const splits: SplitText[] = [];

    const ctx = gsap.context(() => {
      const mobile = window.innerWidth < 600;

      // The whole track slides left while the section is pinned (CSS sticky).
      gsap.fromTo(
        sliderRef.current,
        { xPercent: 0 },
        {
          xPercent: mobile ? -57 : -65,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: mobile ? "82% 50%" : "92% bottom",
            scrub: true,
          },
        },
      );

      gsap.to("[data-journey-line]", {
        width: mobile ? "65%" : "98%",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: mobile ? "top 30%" : "top 25%",
          end: mobile ? "80% 50%" : "92% bottom",
          scrub: true,
        },
      });

      const windows = positions(items.length, mobile);
      items.forEach((item, index) => {
        const stem = `[data-stem="${item.id}"]`;
        const dot = `[data-dot="${item.id}"]`;
        gsap.set(stem, { scaleY: 0, transformOrigin: isTop.has(item.id) ? "bottom" : "top" });
        gsap.set(dot, { scale: 0 });

        const titleSplit = new SplitText(`[data-title="${item.id}"]`, { type: "lines", mask: "lines" });
        const bodySplit = new SplitText(`[data-body="${item.id}"]`, { type: "lines", mask: "lines" });
        splits.push(titleSplit, bodySplit);

        const [start, end] = windows[index];
        gsap
          .timeline({
            scrollTrigger: {
              trigger: section,
              start: `${start}% 30%`,
              end: `${end}% 50%`,
              scrub: true,
            },
          })
          .to(stem, { scaleY: 1, duration: 0.5 })
          .to(dot, { scale: 1, duration: 0.5 }, "<")
          .fromTo(titleSplit.lines, { yPercent: 110 }, { yPercent: 0, stagger: 0.02, ease: "power2.out", duration: 1 }, "-=0.3")
          .fromTo(bodySplit.lines, { yPercent: 110 }, { yPercent: 0, stagger: 0.02, ease: "power2.out", duration: 1 }, "<");
      });
    }, section);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("resize", refresh);
    return () => {
      window.removeEventListener("resize", refresh);
      splits.forEach((split) => split.revert());
      ctx.revert();
    };
    // `items` is static per render of the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length]);

  const milestone = (item: TimelineItem) => (
    <>
      <p className="mono-data text-accent-text">{item.label}</p>
      <h3 data-title={item.id} className="headline mt-2 text-[max(2.4vw,1.4rem)] max-[600px]:text-[6.4vw]">
        {item.title}
      </h3>
      <p
        data-body={item.id}
        className="mt-[0.8vw] w-[92%] text-[max(1.15vw,0.95rem)] leading-snug text-muted-foreground max-[600px]:mt-3 max-[600px]:text-[4.2vw]"
      >
        {item.body}
      </p>
    </>
  );

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cn("relative h-[200vw] w-full bg-night text-bone max-[600px]:h-[400vh]", className)}
    >
      <div className="sticky top-0 flex h-svh w-full items-center overflow-hidden pt-16 max-[600px]:pt-20">
        <div
          ref={sliderRef}
          className="mr-[2vw] flex h-[30vw] min-h-[22rem] w-[240vw] items-center gap-[5vw] px-[5vw] max-[600px]:h-[80svh] max-[600px]:w-[800vw] max-[600px]:px-[7vw]"
        >
          <div className="raised-soft h-full w-[30vw] shrink-0 rounded-[var(--radius-card)] p-2 max-[600px]:h-[65vw] max-[600px]:w-[85vw]">
            <div className="relative size-full overflow-hidden rounded-[calc(var(--radius-card)-0.5rem)]">
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 600px) 85vw, 40vw" quality={90} className="object-cover" />
            </div>
          </div>

          <div className="relative h-full w-full">
            <div className="absolute top-1/2 left-0 flex h-fit w-full -translate-y-1/2 items-center">
              <span className="size-[0.8vw] min-h-2 min-w-2 rounded-full bg-gold-500 max-[600px]:size-[2vw]" />
              <span data-journey-line className="h-px w-0 rounded-full bg-gold-500" />
              <span className="size-[0.8vw] min-h-2 min-w-2 rounded-full bg-gold-500 max-[600px]:size-[2vw]" />
            </div>

            <div className="flex h-1/2 w-full items-center justify-start gap-[0.5vw]">
              <div className="h-full w-[20%] shrink-0 pt-[1vw] max-[600px]:h-fit max-[600px]:w-[60vw]">
                {eyebrow}
                <h2 className="headline mt-3 w-[90%] text-[max(3.4vw,2.2rem)] max-[600px]:text-[9vw]">{title}</h2>
              </div>
              <div className="flex h-full w-full gap-x-[15vw] max-[600px]:gap-x-[40vw]">
                {top.map((item) => (
                  <div key={item.id} className="relative h-full w-[30vw] shrink-0 px-[3vw] max-[600px]:w-[70vw] max-[600px]:px-[7vw]">
                    <div className="absolute inset-y-0 left-0 w-full">
                      <span data-dot={item.id} className="relative block size-[1vw] min-h-2.5 min-w-2.5 -translate-x-1/2 rounded-full bg-gold-500 max-[600px]:size-[2.5vw]" />
                      <span data-stem={item.id} className="block h-[94%] w-px rounded-full bg-gold-500" />
                    </div>
                    <div className="-mt-[0.6vw] max-[600px]:-mt-2">{milestone(item)}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex h-1/2 w-full items-center justify-start">
              <div className="h-full w-[34%] shrink-0 pt-[2vw] max-[600px]:w-[30%] max-[600px]:pt-[5vw]">
                <p className="label text-muted-foreground">{period}</p>
              </div>
              <div className="ml-[7vw] flex h-full w-full gap-x-[20vw] max-[600px]:gap-x-[40vw]">
                {bottom.map((item) => (
                  <div key={item.id} className="relative h-full w-[25vw] shrink-0 px-[3vw] max-[600px]:w-[70vw] max-[600px]:px-[7vw]">
                    <div className="absolute -bottom-[1%] left-0 h-full w-full">
                      <span data-stem={item.id} className="block h-[94%] w-px rounded-full bg-gold-500 max-[600px]:h-full" />
                      <span data-dot={item.id} className="relative block size-[1vw] min-h-2.5 min-w-2.5 -translate-x-1/2 rounded-full bg-gold-500 max-[600px]:size-[2.5vw]" />
                    </div>
                    <div className="flex h-full w-full flex-col justify-end pb-[1vw]">{milestone(item)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StaticTimeline({ id, eyebrow, title, period, items, image, className }: ProcessTimelineProps) {
  return (
    <section id={id} className={cn("bg-night py-24 text-bone", className)}>
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          {eyebrow}
          <h2 className="headline mt-4 text-5xl md:text-6xl">{title}</h2>
          <p className="label mt-4 text-muted-foreground">{period}</p>
          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-md">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 40vw, 92vw" quality={90} className="object-cover" />
          </div>
        </div>
        <ol className="border-l border-gold-500/60">
          {items.map((item) => (
            <li key={item.id} className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute top-1.5 -left-[5px] size-2.5 rounded-full bg-gold-500" />
              <p className="mono-data text-accent-text">{item.label}</p>
              <h3 className="headline mt-2 text-3xl">{item.title}</h3>
              <p className="mt-2 text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
