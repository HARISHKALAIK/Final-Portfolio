import { useState } from "react";
import { flushSync } from "react-dom";
import { FaSun, FaMoon } from "react-icons/fa";
import "./ThemeToggle.css";

const getTheme = () =>
  document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

/** Light/Dark switch with a circular reveal animation from the click point. */
function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState(getTheme);

  const toggle = (e) => {
    const next = theme === "dark" ? "light" : "dark";

    const apply = () => {
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (err) {
        /* storage unavailable: theme still switches for this visit */
      }
      setTheme(next);
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) {
      apply();
      return;
    }

    // Origin of the circle: the click point (or the button centre for keyboard use)
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => flushSync(apply));
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 700,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={`theme-toggle ${isDark ? "is-dark" : ""} ${className}`}
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      <span className="theme-icon sun">
        <FaSun />
      </span>
      <span className="theme-icon moon">
        <FaMoon />
      </span>
    </button>
  );
}

export default ThemeToggle;
