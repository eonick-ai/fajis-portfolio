import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function isFinePointer(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine)").matches
  );
}

export interface RevealOptions {
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
}

/**
 * Smoothly reveals target elements as their trigger enters the viewport.
 */
export function revealOnScroll(
  targets: gsap.TweenTarget,
  trigger: gsap.DOMTarget,
  options: RevealOptions = {}
) {
  if (prefersReducedMotion()) return;
  const {
    y = 42,
    duration = 0.85,
    stagger = 0,
    start = "top 88%",
  } = options;

  return gsap.fromTo(
    targets,
    { autoAlpha: 0, y },
    {
      autoAlpha: 1,
      y: 0,
      duration,
      stagger,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger,
        start,
        once: true,
      },
    }
  );
}

export interface ParallaxLayer {
  target: gsap.DOMTarget;
  xRange?: number;
  yRange?: number;
  duration?: number;
}

/**
 * Attaches smooth mouse-driven parallax to layered elements within a container.
 */
export function attachContainerParallax(
  container: HTMLElement | null,
  layers: ParallaxLayer[]
): () => void {
  if (!container || prefersReducedMotion() || !isFinePointer()) {
    return () => {};
  }

  const controllers = layers
    .map((layer) => {
      const el =
        typeof layer.target === "string"
          ? container.querySelector(layer.target)
          : (layer.target as Element | null);
      if (!el) return null;
      const dur = layer.duration ?? 0.75;
      return {
        xRange: layer.xRange ?? 0,
        yRange: layer.yRange ?? 0,
        xTo: layer.xRange ? gsap.quickTo(el, "x", { duration: dur, ease: "power3.out" }) : null,
        yTo: layer.yRange ? gsap.quickTo(el, "y", { duration: dur, ease: "power3.out" }) : null,
      };
    })
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  if (controllers.length === 0) return () => {};

  const onMouseMove = (e: MouseEvent) => {
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    controllers.forEach((ctrl) => {
      ctrl.xTo?.(nx * ctrl.xRange);
      ctrl.yTo?.(ny * ctrl.yRange);
    });
  };

  const onMouseLeave = () => {
    controllers.forEach((ctrl) => {
      ctrl.xTo?.(0);
      ctrl.yTo?.(0);
    });
  };

  container.addEventListener("mousemove", onMouseMove, { passive: true });
  container.addEventListener("mouseleave", onMouseLeave);

  return () => {
    container.removeEventListener("mousemove", onMouseMove);
    container.removeEventListener("mouseleave", onMouseLeave);
  };
}

/**
 * Handles subtle 3D mouse-parallax tilt and inner image shift on a card element.
 */
export function handleCardParallaxMove(
  e: React.MouseEvent<HTMLElement>,
  innerSelector: string
) {
  if (prefersReducedMotion() || !isFinePointer()) return;
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const nx = (e.clientX - rect.left) / rect.width - 0.5;
  const ny = (e.clientY - rect.top) / rect.height - 0.5;

  gsap.to(card, {
    rotateY: nx * 5,
    rotateX: -ny * 5,
    transformPerspective: 900,
    duration: 0.45,
    ease: "power2.out",
  });

  const inner = card.querySelector(innerSelector);
  if (inner) {
    gsap.to(inner, {
      x: -nx * 14,
      y: -ny * 10,
      scale: 1.04,
      duration: 0.45,
      ease: "power2.out",
    });
  }
}

export function handleCardParallaxLeave(
  e: React.MouseEvent<HTMLElement>,
  innerSelector: string
) {
  if (prefersReducedMotion() || !isFinePointer()) return;
  const card = e.currentTarget;

  gsap.to(card, {
    rotateY: 0,
    rotateX: 0,
    duration: 0.55,
    ease: "power3.out",
    clearProps: "transform",
  });

  const inner = card.querySelector(innerSelector);
  if (inner) {
    gsap.to(inner, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.55,
      ease: "power3.out",
      clearProps: "transform",
    });
  }
}
