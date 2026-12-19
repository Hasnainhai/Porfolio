"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { filters, projects, type Project } from "@/Data/data";
import { Icon } from "./Icon";

function Artwork({ id }: { id: string }) {
  return (
    <svg
      className="art"
      aria-hidden="true"
      viewBox="0 0 360 260"
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {id === "gemini" && (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              transform={"translate(180,130) scale(" + (1 + i * 0.35) + ")"}
              opacity={i === 0 ? 1 : 0.22}
              strokeWidth={i === 0 ? 6 : 1}
              d="M0-84 73-53v53Q73 50 0 87Q-73 50-73 0v-53Z"
            />
          ))}
          <path d="m149 127 22 23 43-46" strokeWidth="10" />
        </>
      )}
      {id === "wave" && (
        <>
          {Array.from({ length: 18 }, (_, i) => (
            <path
              key={i}
              opacity={0.2 + (i % 9) / 12}
              d="M-20 0C120-112 220 120 380 0"
              transform={"translate(0," + (64 + i * 8) + ")"}
              strokeWidth={3}
            />
          ))}
          <circle cx="130" cy="92" r="38" stroke="none" fill="currentColor" />
          <path d="m114 99 19-27 9 38-13-14Z" fill="white" stroke="none" />
        </>
      )}
      {id === "sawari" && (
        <>
          {[-10, 15, 40, 65, 90, 115, 140, 165, 190].map((i) => (
            <path
              key={i}
              d={
                "M-20 " +
                (150 + i) +
                " 107 " +
                (20 + i) +
                " 196 " +
                (116 + i) +
                " 292 " +
                (5 + i) +
                " 400 " +
                (126 + i)
              }
              opacity=".2"
              strokeWidth="2"
            />
          ))}
          <path
            d="M34 187h98q20 0 20-20v-57q0-20 20-20h71"
            strokeDasharray="3 12"
          />
          <circle cx="34" cy="187" r="10" fill="currentColor" />
          <path
            d="M235 90a40 40 0 1 1 80 0c0 26-40 65-40 65s-40-39-40-65Z"
            fill="currentColor"
          />
          <circle cx="275" cy="89" r="16" stroke="none" fill="white" />
        </>
      )}
      {id === "carlo" && (
        <>
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              cx="180"
              cy="130"
              r={90 + 30 * i}
              strokeWidth="1.5"
              opacity=".35"
            />
          ))}
          <path d="m108 121 72-61 72 61m-129-11v85h114v-85m-82 36 17 17 34-35" />
        </>
      )}
    </svg>
  );
}

function Cover({ project }: { project: Project }) {
  return (
    <span className={"cover " + project.color} aria-hidden="true">
      {project.demo ? (
        <>
          <span className="phone">
            <Image
              src={"/previews/" + project.demo + ".webp"}
              alt=""
              width={448}
              height={996}
              unoptimized
            />
          </span>
          <span className="play">
            <svg width="15" height="15" viewBox="0 0 16 16">
              <path fill="currentColor" d="M4 2 14 8 4 14Z" />
            </svg>
          </span>
        </>
      ) : (
        <Artwork id={project.id} />
      )}
    </span>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>(filters[0]);
  const [all, setAll] = useState(false);
  const [active, setActive] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const section = useRef<HTMLElement>(null);
  const visible =
    filter === filters[0]
      ? projects.slice(0, all ? projects.length : 6)
      : projects.filter((p) => p.group === filter);
  const show = (p: Project) => {
    setActive(p);
    if (dialog.current) dialog.current.scrollTop = 0;
    dialog.current?.showModal();
  };
  return (
    <section
      id="project"
      className="wrap projects section"
      ref={section}
      aria-labelledby="work-title"
    >
      <div className="section-row">
        <h2 id="work-title">
          Selected work<span>.</span>
        </h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                setAll(false);
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="sr-only" role="status">
        Showing {visible.length} projects
      </div>
      <div className="work-grid" id="project-list">
        {visible.map((p) => (
          <article key={p.id} className="project-card">
            <button
              className="project-link"
              type="button"
              aria-haspopup="dialog"
              aria-label={
                "Open " +
                p.name +
                (p.demo ? " demo and details" : " project details")
              }
              onClick={() => show(p)}
            >
              <Cover project={p} />
              <span className="title-line">
                <span>{p.name}</span>
                <Icon name="diagonal" />
              </span>
            </button>
            <p>{p.summary}</p>
          </article>
        ))}
      </div>
      {filter === filters[0] && (
        <div className="more">
          <button
            type="button"
            className="button outline"
            aria-controls="project-list"
            aria-expanded={all}
            onClick={() => {
              if (all) section.current?.scrollIntoView();
              setAll(!all);
            }}
          >
            {all
              ? "Show fewer projects"
              : "View all " + projects.length + " projects"}
            <Icon name={all ? "minus" : "plus"} size={18} />
          </button>
        </div>
      )}
      <dialog
        className="project-dialog"
        ref={dialog}
        aria-labelledby="detail-title"
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="dialog-inner">
          <button
            className="close circle"
            aria-label="Close project"
            onClick={() => dialog.current?.close()}
          >
            <Icon name="close" />
          </button>
          {active && (
            <>
              <div className={"demo-pane " + active.color}>
                {active.demo ? (
                  <video
                    aria-label={active.name + " silent app walkthrough"}
                    aria-describedby="detail-description"
                    key={active.id}
                    autoPlay
                    muted
                    controls
                    playsInline
                    poster={"/previews/" + active.demo + ".webp"}
                    src={"/videos/project" + active.demo + ".mp4"}
                  >
                    Your browser does not support video.
                  </video>
                ) : (
                  <Artwork id={active.id} />
                )}
              </div>
              <div className="details">
                <div className="label">{active.type}</div>
                <h3 id="detail-title">{active.name}</h3>
                <p id="detail-description">{active.detail}</p>
                <ul className="tags">
                  {active.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
                {active.link && (
                  <a
                    className="text-link"
                    href={active.link.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {active.link.label} <Icon name="diagonal" size={17} />
                  </a>
                )}
              </div>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
