import React, { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";
import Reveal from "../components/Reveal";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaGithub,
  FaLinkedinIn,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaArrowRight,
  FaRegCopy,
  FaCheck,
} from "react-icons/fa";

const CONTACT_METHODS = [
  {
    key: "email",
    label: "Email me",
    value: "kharish23k@gmail.com",
    href: "mailto:kharish23k@gmail.com",
    icon: FaEnvelope,
    copied: "Email address copied to clipboard",
  },
  {
    key: "phone",
    label: "Call me",
    value: "+91 6369564771",
    href: "tel:+916369564771",
    icon: FaPhoneAlt,
    copied: "Phone number copied to clipboard",
  },
];

function ContactCard({ method, index, onCopied }) {
  const [copied, setCopied] = useState(false);
  const Icon = method.icon;

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(method.value);
      setCopied(true);
      onCopied(method.copied);
    } catch (err) {
      onCopied(null);
    }
  };

  return (
    <div className="contact-card" style={{ "--i": index }}>
      <span className="cc-icon">
        <Icon />
      </span>

      <div className="cc-body">
        <small className="cc-label">{method.label}</small>
        <a href={method.href} className="cc-value">
          {method.value}
        </a>
      </div>

      <div className="cc-actions">
        <button
          type="button"
          className={`cc-btn ${copied ? "is-copied" : ""}`}
          onClick={copy}
          aria-label={`Copy ${method.key}`}
          title={copied ? "Copied!" : "Copy"}
        >
          {copied ? <FaCheck /> : <FaRegCopy />}
        </button>
        <a
          href={method.href}
          className="cc-btn cc-go"
          aria-label={method.key === "email" ? "Send an email" : "Call now"}
          title={method.key === "email" ? "Send email" : "Call"}
        >
          <FaArrowRight />
        </a>
      </div>
    </div>
  );
}

const FIELDS = [
  { name: "user_name", label: "Your Name", type: "text" },
  { name: "user_email", label: "Your Email", type: "email" },
  { name: "subject", label: "Subject", type: "text" },
];

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [toast, setToast] = useState(null); // { type, text }

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const sendEmail = (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    emailjs
      .sendForm("service_h7cn5f3", "template_a6wlscb", form.current, "QW4WMAYSICUghyOeI")
      .then(
        () => {
          setStatus("sent");
          setToast({ type: "success", text: "Message sent successfully! I'll get back to you soon." });
          form.current.reset();
          setTimeout(() => setStatus("idle"), 2500);
        },
        (error) => {
          console.log("FULL ERROR:", error);
          setStatus("idle");
          setToast({ type: "error", text: error?.text || "Something went wrong. Please try again." });
        }
      );
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        {/* LEFT SIDE */}
        <Reveal className="contact-left" variant="left">
          <h1>Contact Me</h1>

          <p className="contact-desc">
            Let’s build something amazing together. Whether you have a project idea, freelance
            work, or just want to connect, feel free to send me a message.
          </p>

          <form ref={form} onSubmit={sendEmail} className="contact-form">
            {FIELDS.map((f) => (
              <div className="field" key={f.name}>
                <input id={f.name} type={f.type} name={f.name} placeholder=" " required />
                <label htmlFor={f.name}>{f.label}</label>
              </div>
            ))}

            <div className="field">
              <textarea id="message" name="message" placeholder=" " rows="6" required />
              <label htmlFor="message">Your Message</label>
            </div>

            <button
              type="submit"
              className={`submit-btn is-${status}`}
              disabled={status === "sending"}
            >
              {status === "sending" && (
                <>
                  <span className="spinner" /> Sending...
                </>
              )}
              {status === "sent" && (
                <>
                  <FaCheckCircle /> Sent!
                </>
              )}
              {status === "idle" && (
                <>
                  Get In Touch <FaPaperPlane className="plane" />
                </>
              )}
            </button>
          </form>
        </Reveal>

        {/* RIGHT SIDE */}
        <Reveal className="contact-right" variant="right" delay={150}>
          <h2 className="contact-title">
            Let's <span>talk</span>
            <br />
            Something special
          </h2>

          <p className="right-desc">
            I'm open to new opportunities, collaborations, and exciting projects. Feel free to
            reach out anytime!
          </p>

          <div className="contact-cards">
            {CONTACT_METHODS.map((m, i) => (
              <ContactCard
                key={m.key}
                method={m}
                index={i}
                onCopied={(text) =>
                  setToast(
                    text
                      ? { type: "success", text }
                      : { type: "error", text: "Couldn't copy. Please copy it manually." }
                  )
                }
              />
            ))}
          </div>

          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/harish2002/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://github.com/HARISHKALAIK"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
          </div>
        </Reveal>
      </div>

      {/* TOAST */}
      <div
        className={`toast ${toast ? "is-visible" : ""} ${toast?.type || ""}`}
        role="status"
        aria-live="polite"
      >
        {toast?.type === "error" ? <FaExclamationCircle /> : <FaCheckCircle />}
        <span>{toast?.text}</span>
      </div>
    </section>
  );
}

export default Contact;
