import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/Exploring.css";

gsap.registerPlugin(ScrollTrigger);

// ─── Lede Statement Data ───
const LEDE_LINES = [
  "Currently Exploring",
  "Ideas in active rotation and compact focus areas",
  "I keep returning to while building.",
];

const Exploring = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const ledeRef = useRef<HTMLDivElement>(null);

  // ─── Scroll-Triggered Lede Character Scrub Animation ───
  useEffect(() => {
    const ledeEl = ledeRef.current;
    if (!ledeEl) return;

    const chars = ledeEl.querySelectorAll<HTMLSpanElement>(".sasha-char");
    if (!chars.length) return;

    const ctx = gsap.context(() => {
      // Pin lede section for smooth scrub illumination
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ledeEl,
          start: "top top",
          end: "+=1200",
          pin: true,
          pinSpacing: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        chars,
        {
          opacity: 0.14,
          color: "rgba(255, 255, 255, 0.14)",
          y: "0.08em",
          textShadow: "0 0 0px rgba(255, 255, 255, 0)",
        },
        {
          opacity: 1,
          color: "#ffffff",
          y: "0em",
          textShadow: "0 0 24px rgba(255, 255, 255, 0.65)",
          stagger: {
            each: 0.025,
            ease: "linear",
          },
          ease: "none",
          duration: 0.85,
        }
      ).to(ledeEl, {
        opacity: 0.95,
        duration: 0.15,
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div className="sasha-exploring-wrapper" ref={sectionRef} id="exploring">
      {/* ─────────────────────────────────────────────────────────────
          Lede Section with GSAP Character Reveal Scrub
          ───────────────────────────────────────────────────────────── */}
      <section className="sasha-lede-section" ref={ledeRef}>
        <div className="sasha-lede-container">
          <h2 className="sasha-lede-statement">
            {LEDE_LINES.map((line, lIdx) => (
              <span key={lIdx} className="sasha-lede-line">
                {line.split(" ").map((word, wIdx, arr) => (
                  <span key={wIdx} className="sasha-lede-word">
                    {word.split("").map((char, cIdx) => (
                      <span key={cIdx} className="sasha-char">
                        {char}
                      </span>
                    ))}
                    {wIdx < arr.length - 1 && (
                      <span className="sasha-space">&nbsp;</span>
                    )}
                  </span>
                ))}
              </span>
            ))}
          </h2>
        </div>
      </section>
    </div>
  );
};

export default Exploring;
