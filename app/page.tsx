"use client";
import { Work } from "@/components/work";
import Image from "next/image";
import { ArrowUpRight, ArrowUp, Plus, Download } from "lucide-react";
import { MediumFeedWrapper } from "@/components/MediumFeedWrapper";
import { track } from "@/lib/analytics";
interface Project {
  title: string;
  image: string;
  alt: string;
  description: string;
  codeUrl: string;
  demoUrl: string;
}

const projects: Project[] = [
  {
    title: "Caissa",
    image: "/caissa.png",
    alt: "Caissa chess analysis board",
    description:
      "An open-source chess analysis and coaching web app. Import a PGN, replay the game on an interactive board, inspect Stockfish's key moments, and ask an AI coach what you should have played and how to improve.",
    codeUrl: "https://github.com/Abraham-Moncherry/caissa",
    demoUrl: "https://github.com/Abraham-Moncherry/caissa",
  },
  {
    title: "Gitty",
    image: "/gitty.png",
    alt: "Gitty Chrome extension",
    description:
      "A Chrome extension for developers that tracks your commits, builds streaks, and lets you compete with friends. Consistency has never felt this good.",
    codeUrl: "https://github.com/Abraham-Moncherry/gitty",
    demoUrl: "https://www.getgitty.dev/",
  },
  {
    title: "Mental Health Chatbot",
    image: "/mch.png",
    alt: "Mental Health Chatbot interface",
    description:
      "An intelligent RAG-powered chatbot system that provides accurate mental health services information and support through continuous, context-aware conversation.",
    codeUrl: "https://github.com/IT-Project-5F/mental-health-chat-bot",
    demoUrl: "https://mch-staging.mooo.com/",
  },
];

const links = [
  [
    "Email",
    "mailto:abraham.m.moncherry+portfolio@gmail.com?subject=Portfolio%20enquiry",
  ],
  ["GitHub", "https://github.com/Abraham-Moncherry"],
  ["LinkedIn", "https://linkedin.com/in/abrahammoncherry"],
  ["Résumé", "/resume?source=about"],
];
export default function Home() {
  return (
    <main id="top">
      <header>
        <nav>
          <a href="#about">Work</a>
          <a href="#projects">Projects</a>
          <a href="#blogs">Writing</a>
        </nav>
      </header>
      <section id="hero">
        <h1>Abraham Moncherry</h1>
        <p>
          I’m a software engineer based in Melbourne. I’m curious about the
          world around me and hungry to build things that make everyday life
          better for people.
        </p>
        <div className="links">
          {links.map(([label, url]) => (
            <a
              key={label}
              href={url}
              onClick={() =>
                track("social_link_clicked", { platform: label.toLowerCase() })
              }
            >
              {label}
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </section>
      <Work />
      <section id="projects">
        <h2>Projects</h2>
        {projects.map((p, i) => (
          <details className="project" key={p.title}>
            <summary>
              <Image src={p.image} alt="" width={112} height={64} />
              <strong>{p.title}</strong>
              <span>
                {["Chess analysis", "Chrome extension", "Conversational AI"][i]}
              </span>
              <Plus />
            </summary>
            <div className="info">
              <p>{p.description}</p>
              <div className="links">
                {[
                  ["Code", p.codeUrl],
                  ["Live demo", p.demoUrl],
                ].map(([label, url], j) =>
                  j && url === p.codeUrl ? null : (
                    <a
                      key={label}
                      href={url}
                      onClick={() =>
                        track("project_link_clicked", {
                          project: p.title,
                          link_type: label,
                        })
                      }
                    >
                      {label}
                      <ArrowUpRight />
                    </a>
                  ),
                )}
              </div>
              <Image
                src={p.image}
                alt={p.alt}
                width={1400}
                height={760}
                sizes="(max-width: 800px) 94vw, 740px"
              />
            </div>
          </details>
        ))}
      </section>
      <section id="blogs">
        <h2>Writing</h2>
        <MediumFeedWrapper />
      </section>
      <section className="contact">
        <div>
          <h2>Get in touch</h2>
          <a href={links[0][1]} onClick={() => track("cta_email_clicked")}>
            abraham.m.moncherry+portfolio@gmail.com <ArrowUpRight />
          </a>
        </div>
      </section>
      <footer>
        © {new Date().getFullYear()} Abraham Moncherry
        <a
          href="/resume?source=footer&action=download"
          download="Abraham-Moncherry-Resume.pdf"
        >
          Résumé <Download />
        </a>
        <a href="#top">
          Top <ArrowUp />
        </a>
      </footer>
    </main>
  );
}
