import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import type { MutableRefObject } from "react";
import type * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

export const animateWithGsap = (
  target: gsap.DOMTarget,
  animationProps: gsap.TweenVars,
  scrollProps?: ScrollTrigger.Vars
): void => {
  gsap.utils.toArray<HTMLElement>(target).forEach((el) => {
    gsap.to(el, {
      ...animationProps,
      scrollTrigger: {
        trigger: el,
        toggleActions: "play none none reverse",
        start: "top 88%",
        ...scrollProps,
      },
    });
  });
};

/** Counts every `[data-count]` element matching `selector` up from 0 when it scrolls into view. */
export const animateCountUp = (selector: string): void => {
  gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
    const end = Number(el.dataset.count ?? 0);
    const counter = { v: 0 };
    gsap.to(counter, {
      v: end,
      duration: 1.6,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        toggleActions: "play none none none",
      },
      onUpdate: () => {
        el.textContent = String(Math.round(counter.v));
      },
    });
  });
};

export const animateWithGsapTimeline = (
  timeline: gsap.core.Timeline,
  rotationRef: MutableRefObject<THREE.Group>,
  rotationState: number,
  firstTarget: string,
  secondTarget: string,
  animationProps: gsap.TweenVars
): void => {
  gsap.killTweensOf([firstTarget, secondTarget, rotationRef.current.rotation]);

  timeline.clear();

  timeline.to(rotationRef.current.rotation, {
    y: rotationState,
    duration: 0.9,
    ease: "power2.inOut",
  });

  timeline.to(
    firstTarget,
    {
      ...animationProps,
      ease: "power3.inOut",
    },
    "<"
  );

  timeline.to(
    secondTarget,
    {
      ...animationProps,
      ease: "power3.inOut",
    },
    "<"
  );
};
