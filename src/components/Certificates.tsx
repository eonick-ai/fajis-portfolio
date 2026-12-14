import { useEffect, useRef } from "react";
import gsap from "gsap";
import { attachContainerParallax, revealOnScroll } from "./utils/useAnimations";
import "./styles/Certificates.css";

interface VisionStatement {
  num: string;
  heading: string;
  detail: string;
  accent: string;
}

const statements: VisionStatement[] = [
  {
    num: "01",
    heading: "Beyond Disconnected Tools",
    detail:
      "Digital marketing is evolving beyond individual tools and isolated activities towards integrated AI-powered marketing ecosystems.",
    accent: "Ecosystem Evolution",
  },
  {
    num: "02",
    heading: "Human Creativity × AI Agents",
    detail:
      "Combining marketing strategy, human creativity, and intelligent automation so specialized AI agents support research, SEO, content, advertising, lead generation, and analytics.",
    accent: "Core Architecture",
  },
  {
    num: "03",
    heading: "Responsible Efficiency",
    detail:
      "Using AI responsibly to reduce repetitive work, maintain brand quality, and create more space for strategic thinking and creative direction.",
    accent: "Long-Term Goal",
  },
];

const Certificates = () => {
  const visionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = visionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      revealOnScroll(".vision-left", root, { y: 40, duration: 0.85, start: "top 86%" });
      revealOnScroll(".vision-row", ".vision-right", {
        y: 36,
        duration: 0.8,
        stagger: 0.14,
        start: "top 85%",
      });
    }, root);

    const detachParallax = attachContainerParallax(root, [
      { target: ".vision-shift-pill", xRange: 14, yRange: 10, duration: 0.7 },
    ]);

    return () => {
      detachParallax();
      ctx.revert();
    };
  }, []);

  return (
    <section className="certificates-section vision-section" id="vision" ref={visionRef}>
      <div className="vision-split">
        <div className="vision-left">
          <span className="vision-eyebrow">Professional Approach</span>
          <h2>
            My <span>Vision</span>
          </h2>
          <p className="vision-lead">
            Moving modern marketing teams from fragmented manual tasks to cohesive
            AI-assisted growth systems — with human strategy always in the driver&apos;s
            seat.
          </p>

          <div className="vision-shift-pill">
            <span className="shift-from">Isolated Tools</span>
            <span className="shift-arrow">→</span>
            <span className="shift-to">Integrated AI Marketing OS</span>
          </div>
        </div>

        <div className="vision-right">
          {statements.map((item) => (
            <article className="vision-row" key={item.num}>
              <div className="vision-row-index">{item.num}</div>
              <div className="vision-row-body">
                <span className="vision-row-tag">{item.accent}</span>
                <h3>{item.heading}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
