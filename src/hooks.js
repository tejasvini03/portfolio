import { useEffect, useRef, useState } from "react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Adds the class "in" to every [data-reveal] element once it scrolls into view.
export function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          // also reveal anything already above the screen (e.g. after jumping to a #link)
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// Writes scroll progress (0 to 1) to CSS variables: --page on the root, --line on the timeline.
export function useScrollProgress() {
  useEffect(() => {
    let frame = 0;
    const root = document.documentElement;
    const update = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--page", max > 0 ? window.scrollY / max : 0);
      const line = document.querySelector(".timeline");
      if (line) {
        const box = line.getBoundingClientRect();
        const done = (window.innerHeight * 0.65 - box.top) / box.height;
        line.style.setProperty("--line", Math.min(1, Math.max(0, done)));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
}

// Id of the section currently in the middle of the screen, for the menu highlight.
export function useActiveSection(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

// Counts from 0 to `target` the first time the element is seen.
export function useCountUp(target) {
  const ref = useRef(null);
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (reducedMotion()) return;
    let frame = 0;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, Math.max(0, (now - start) / 1100));
        setValue(target * (1 - (1 - t) ** 3));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    obs.observe(ref.current);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);
  return [ref, value];
}

// Steps through a list every `ms` milliseconds.
export function useRotatingIndex(length, ms) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reducedMotion()) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % length), ms);
    return () => clearInterval(id);
  }, [length, ms]);
  return index;
}
