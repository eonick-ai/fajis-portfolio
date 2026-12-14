import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLoading } from "../../context/LoadingProvider";
import { setProgress } from "../Loading";
import { setCharTimeline, setAllTimeline } from "../utils/GsapScroll";
import { isFinePointer, prefersReducedMotion } from "../utils/useAnimations";

gsap.registerPlugin(ScrollTrigger);

const AVATAR_IMAGE = "/models/avatar.png";

const Scene = () => {
  const avatarStageRef = useRef<HTMLDivElement | null>(null);
  const avatarTiltRef = useRef<HTMLDivElement | null>(null);
  const { setLoading } = useLoading();
  const [imageReady, setImageReady] = useState(false);

  useEffect(() => {
    const progress = setProgress((value) => setLoading(value));
    let cancelled = false;

    const finishLoad = () => {
      if (cancelled) return;
      progress.setPercent(95);
      progress.loaded().then(() => {
        if (cancelled) return;
        setImageReady(true);
        gsap.to(".character-rim", {
          y: "55%",
          opacity: 1,
          delay: 0.2,
          duration: 1.8,
          ease: "power2.out",
        });
      });
    };

    const img = new Image();
    img.src = AVATAR_IMAGE;
    if (img.complete) {
      finishLoad();
    } else {
      img.onload = finishLoad;
      img.onerror = finishLoad;
    }

    const ctx = gsap.context(() => {
      setCharTimeline(avatarStageRef.current);
      setAllTimeline();
    });

    const onResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    // Subtle mouse-tracking parallax on fine pointers
    let detachMouse = () => {};
    if (isFinePointer() && !prefersReducedMotion() && avatarTiltRef.current) {
      const el = avatarTiltRef.current;
      const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3.out" });
      const ryTo = gsap.quickTo(el, "rotateY", { duration: 0.7, ease: "power3.out" });
      const rxTo = gsap.quickTo(el, "rotateX", { duration: 0.7, ease: "power3.out" });

      const onMouseMove = (e: MouseEvent) => {
        if (window.scrollY > window.innerHeight * 1.4) return;
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        xTo(nx * 14);
        yTo(ny * 8);
        ryTo(nx * 6);
        rxTo(-ny * 4);
      };

      const onMouseLeave = () => {
        xTo(0);
        yTo(0);
        ryTo(0);
        rxTo(0);
      };

      document.addEventListener("mousemove", onMouseMove, { passive: true });
      document.addEventListener("mouseleave", onMouseLeave);
      detachMouse = () => {
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseleave", onMouseLeave);
      };
    }

    return () => {
      cancelled = true;
      detachMouse();
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, [setLoading]);

  return (
    <div className="character-container">
      <div
        className={`character-model ${imageReady ? "character-loaded" : ""}`}
      >
        <div className="character-rim"></div>
        <div className="character-avatar-stage" ref={avatarStageRef}>
          <div className="character-avatar-tilt" ref={avatarTiltRef}>
            <img
              src={AVATAR_IMAGE}
              alt="Fajis N — AI-Powered Digital Marketing Specialist"
              className="character-avatar-img"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scene;
