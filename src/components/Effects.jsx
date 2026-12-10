import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaArrowUp } from "react-icons/fa";
import "./effects.css";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Thin progress bar at the top of the page ---------- */
export function ScrollProgress() {
  const ref = useRef(null);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? doc.scrollTop / max : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${progress})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <div className="scroll-progress" ref={ref} aria-hidden="true" />;
}

/* ---------- Back-to-top button with circular progress ring ---------- */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const circleRef = useRef(null);
  const RADIUS = 22;
  const CIRC = 2 * Math.PI * RADIUS;

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? doc.scrollTop / max : 0;
      setVisible(doc.scrollTop > 500);
      if (circleRef.current) {
        circleRef.current.style.strokeDashoffset = `${CIRC * (1 - progress)}`;
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [CIRC]);

  return (
    <button
      className={`back-to-top ${visible ? "is-visible" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
    >
      <svg viewBox="0 0 50 50" aria-hidden="true">
        <circle cx="25" cy="25" r={RADIUS} className="track" />
        <circle
          ref={circleRef}
          cx="25"
          cy="25"
          r={RADIUS}
          className="progress"
          strokeDasharray={CIRC}
          strokeDashoffset={CIRC}
        />
      </svg>
      <FaArrowUp />
    </button>
  );
}

/* ---------- Ring that smoothly follows the mouse (desktop only) ---------- */
export function CursorFollower() {
  const ringRef = useRef(null);
  const [enabled] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !prefersReducedMotion()
  );

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    let mx = -100, my = -100, rx = -100, ry = -100, raf;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      ring.classList.add("is-active");
    };
    const onOver = (e) => {
      const hit = e.target.closest(
        "a, button, input, textarea, .tilt, [data-cursor='hover']"
      );
      ring.classList.toggle("is-hover", !!hit);
    };
    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");
    const onLeave = () => ring.classList.remove("is-active");

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div className="cursor-ring" ref={ringRef} aria-hidden="true">
      <span />
    </div>
  );
}

/* ---------- Intro loader shown once on first load ---------- */
export function Preloader() {
  const [phase, setPhase] = useState("loading");
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setPhase("done");
      return;
    }
    document.body.style.overflow = "hidden";
    const t0 = performance.now();
    const DURATION = 1200;
    let raf;
    const tick = (now) => {
      const p = Math.min((now - t0) / DURATION, 1);
      setPercent(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const t1 = setTimeout(() => setPhase("leaving"), DURATION + 150);
    const t2 = setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = "";
    }, DURATION + 900);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div className={`preloader ${phase === "leaving" ? "is-leaving" : ""}`}>
      <div className="preloader-inner">
        <div className="preloader-name">
          {"Harish K".split("").map((ch, i) => (
            <span key={i} style={{ animationDelay: `${i * 60}ms` }}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </div>
        <div className="preloader-bar">
          <span style={{ transform: `scaleX(${percent / 100})` }} />
        </div>
        <div className="preloader-percent">{percent}%</div>
      </div>
    </div>
  );
}

/* ---------- Scroll to top whenever the route changes ---------- */
export function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
