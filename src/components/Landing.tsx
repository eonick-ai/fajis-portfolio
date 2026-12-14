import { PropsWithChildren, useEffect, useRef, useState } from "react";
import "./styles/Landing.css";
import { useLoading } from "../context/LoadingProvider";
import { attachContainerParallax } from "./utils/useAnimations";

function useTypingEffect(text: string, delay: number, speed: number, enabled: boolean) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    if (!enabled) return;
    let i = 0;
    let interval: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length && interval) clearInterval(interval);
      }, speed);
    }, delay);
    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, delay, speed, enabled]);
  return displayed;
}

const Landing = ({ children }: PropsWithChildren) => {
  const { isLoading } = useLoading();
  const name = useTypingEffect("FAJIS N", 1200, 120, !isLoading);
  const landingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return attachContainerParallax(landingRef.current, [
      { target: ".landing-circle1", xRange: 34, yRange: 26, duration: 0.85 },
      { target: ".landing-circle2", xRange: -30, yRange: -22, duration: 0.85 },
      { target: ".landing-intro", xRange: 10, duration: 0.65 },
      { target: ".landing-info", xRange: -10, duration: 0.65 },
    ]);
  }, []);

  return (
    <>
      <div className="landing-section" id="landingDiv" ref={landingRef}>
        <div className="landing-circle1"></div>
        <div className="landing-circle2"></div>
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1 className="landing-typed-name" aria-label="FAJIS N">
              {name}<span className="typing-cursor">|</span>
            </h1>
          </div>
          <div className="landing-avatar-slot">
            {children}
          </div>
          <div className="landing-info">
            <h3>AI-Powered</h3>
            <h2 className="landing-info-h2" aria-label="Marketer, Automator">
              <div className="landing-h2-1">Marketer</div>
              <div className="landing-h2-2">Automator</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Marketer</div>
              <div className="landing-h2-info-1">Automator</div>
            </h2>
            <button
              className="landing-chat-cta"
              type="button"
              data-cursor="disable"
              onClick={() => {
                document
                  .getElementById("about")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span className="landing-chat-dot" />
              <span>Scroll to explore!</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Landing;
