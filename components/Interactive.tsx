"use client";
import { useRef, useState, useEffect } from "react";
import { profile } from "@/Data/data";
import { Icon, Monogram } from "./Icon";

const navigation = [
  ["project", "Projects"],
  ["research", "Research"],
  ["experience", "Experience"],
  ["about", "About"],
];
export function Header() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const dismiss = (e: Event) => {
      if (e.target instanceof Element && !e.target.closest("header"))
        setOpen(false);
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("click", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("click", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);
  return (
    <header>
      <div className="wrap nav-row">
        <a
          href="#top"
          className="logo"
          aria-label="Hassnain Haider, home"
          onClick={() => setOpen(false)}
        >
          <Monogram />
        </a>
        <button
          className="hamburger circle"
          aria-label={open ? "Close menu" : "Open menu"}
          ref={trigger}
          aria-controls="sections"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav id="sections" aria-label="Main" className={open ? "expanded" : ""}>
          {navigation.map(([id, title]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
              {title}
            </a>
          ))}
        </nav>
        <a
          className="button contact-nav"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Get in touch <Icon name="diagonal" size={17} />
        </a>
      </div>
    </header>
  );
}

export function ContactEmail() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Email copied");
    } catch {
      setStatus("Select the email address above to copy it.");
    }
  }
  return (
    <div className="email-wrap">
      <div className="email-line">
        <a href={"mailto:" + profile.email}>{profile.email}</a>
        <button
          type="button"
          className="circle"
          aria-label="Copy email address"
          title="Copy email address"
          onClick={copy}
        >
          <Icon name={status === "Email copied" ? "check" : "copy"} size={19} />
        </button>
      </div>
      <span role="status">{status}</span>
    </div>
  );
}

const modes = [
  {
    label: "Mean latency",
    values: [4.44, 9.28],
    max: 10,
    unit: " ms",
    description:
      "100 timed runs per device after 20 warm-up runs. Compilation time was excluded.",
  },
  {
    label: "Deadline misses",
    values: [4, 1],
    max: 5,
    unit: " / 100",
    description:
      "A separate run of 100 jobs per device, released every 25 ms with a 20 ms deadline.",
  },
];
export function Benchmark() {
  const [mode, setMode] = useState(0);
  const series = modes[mode];
  return (
    <figure className="benchmark">
      <figcaption>CPU vs. integrated GPU</figcaption>
      <div className="switcher" role="group" aria-label="Benchmark metric">
        {modes.map(({ label }, index) => (
          <button
            key={label}
            aria-pressed={index === mode}
            onClick={() => setMode(index)}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {["CPU", "GPU"].map((label, i) => (
          <div key={label} className="measure">
            <div>
              <span>{label}</span>
              <strong>
                {series.values[i]}
                {series.unit}
              </strong>
            </div>
            <div className="track">
              <div
                style={{ width: (100 * series.values[i]) / series.max + "%" }}
              />
            </div>
          </div>
        ))}
        <p>{series.description}</p>
      </div>
    </figure>
  );
}
