import Image from "next/image";
import { experience, profile, researchURL } from "@/Data/data";
import { Icon, Monogram } from "@/components/Icon";
import { Projects } from "@/components/Projects";
import { Benchmark, ContactEmail, Header } from "@/components/Interactive";

function Portrait() {
  return (
    <div className="portrait">
      <div className="portrait-photo">
        <Image
          src="/images/hero1.png"
          alt="Hassnain Haider"
          width={800}
          height={800}
          sizes="(max-width: 700px) 70vw, 420px"
          preload
        />
      </div>
      <svg viewBox="0 0 500 500" className="orbit" aria-hidden="true">
        <ellipse
          cx="250"
          cy="250"
          rx="250"
          ry="98"
          stroke="currentColor"
          fill="none"
          strokeWidth="1.5"
          transform="rotate(-27 250 250)"
        />
        <circle cx="70" cy="397" r="9" fill="var(--accent)" />
      </svg>
      <span className="asterisk" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          {Array.from({ length: 6 }, (_, i) => (
            <rect
              key={i}
              x="45"
              y="0"
              width="10"
              height="100"
              transform={"rotate(" + (i * 30 + 8) + " 50 50)"}
              fill="currentColor"
            />
          ))}
        </svg>
      </span>
      <div className="location">
        <Icon name="pin" size={16} />
        {profile.location}
      </div>
    </div>
  );
}

function Socials() {
  return (
    <div className="socials">
      <a
        href={profile.github}
        aria-label="GitHub profile"
        className="circle"
        rel="noreferrer"
        target="_blank"
      >
        <Icon name="github" size={20} />
      </a>
      <a
        href={profile.linkedin}
        aria-label="LinkedIn profile"
        className="circle"
        rel="noreferrer"
        target="_blank"
      >
        <Icon name="linkedin" size={20} />
      </a>
    </div>
  );
}

export default function Portfolio() {
  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section className="wrap hero" aria-labelledby="name">
          <div className="intro">
            <div className="label kicker">
              <i /> Flutter developer
            </div>
            <h1 id="name">
              Hassnain <br />
              Haider<span>.</span>
            </h1>
            <p>
              I build Android and iOS apps with Flutter and study how embedded
              AI systems respond under tight deadlines.
            </p>
            <div className="hero-actions">
              <a className="button dark" href="#project">
                View my work <Icon name="down" size={18} />
              </a>
              <a className="button outline" href={profile.cv} download>
                Download CV <Icon name="download" size={18} />
              </a>
            </div>
          </div>
          <Portrait />
        </section>
        <Projects />
        <section
          id="research"
          className="research section"
          aria-labelledby="research-title"
        >
          <div className="wrap research-inner">
            <div>
              <div className="label kicker">
                <i /> Research · October 2026
              </div>
              <h2 id="research-title">
                Embedded AI &amp; real-time systems<span>.</span>
              </h2>
              <p>
                Which processor would you choose? On my laptop, the CPU ran
                MobileNetV2 faster on average. In a separate test with a 20 ms
                deadline, it missed four deadlines while the GPU missed one.
              </p>
              <p>
                For Professor Maolin Yang at UESTC, I ran the full model on
                Linux with OpenVINO and sent the results to FreeRTOS in QEMU.
                Testing one convolution channel on the emulated ARM Cortex-M3, I
                saved 1,024 bytes of static RAM. All 49 outputs still matched
                the reference.
              </p>
              <p className="note">
                These measurements describe this test setup. They cannot
                establish worst-case timing on a physical board.
              </p>
              <div className="resource-links">
                <a
                  className="text-link"
                  href={researchURL}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub repository <Icon name="diagonal" size={16} />
                </a>
                <a
                  className="text-link"
                  href={researchURL + "/blob/main/RESEARCH_NOTE.md"}
                  target="_blank"
                  rel="noreferrer"
                >
                  Research notes <Icon name="diagonal" size={16} />
                </a>
              </div>
            </div>
            <Benchmark />
          </div>
        </section>
        <section id="experience" className="section wrap split">
          <h2>
            Experience<span>.</span>
          </h2>
          <div className="history">
            {experience.map(([date, title, org, detail]) => (
              <details key={org}>
                <summary>
                  <span>
                    <strong>{org}</strong>
                    <span>{title}</span>
                  </span>
                  <span className="date">{date}</span>
                  <Icon name="plus" />
                </summary>
                <p>{detail}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="section wrap split about" id="about">
          <div>
            <h2>
              About me<span>.</span>
            </h2>
            <Socials />
          </div>
          <div>
            <p>
              I’m Hassnain, a Flutter developer based in Gilgit, Pakistan. I
              graduated from Karakoram International University in 2024 with a
              BS in Computer Science.
            </p>
            <p>
              My final-year project, Sawari.pk, got me thinking about time. A
              location can be accurate when a driver sends it and already out of
              date when the passenger sees it. That question now shapes my work
              on embedded systems.
            </p>
            <div id="service">
              <h3>What I work on</h3>
              <ul className="tags">
                {[
                  "Flutter & Dart",
                  "Figma to Flutter",
                  "Firebase",
                  "REST APIs",
                  "WebSockets",
                  "App releases",
                  "Python",
                  "ONNX",
                  "OpenVINO",
                  "FreeRTOS",
                ].map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
            <a className="text-link" href={profile.cv} download>
              Download my CV <Icon name="download" size={18} />
            </a>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <h2>
            Get in touch<span>.</span>
          </h2>
          <p>
            For Flutter projects, research collaborations or questions about my
            work.
          </p>
          <ContactEmail />
          <div className="bottom">
            <a href="#top" className="logo" aria-label="Back to top">
              <Monogram />
            </a>
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <Socials />
            <a href="#top" className="circle" aria-label="Scroll to top">
              <Icon name="up" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
