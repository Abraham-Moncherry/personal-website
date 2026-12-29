"use client";

import Image from "next/image";
import { BriefcaseBusiness, Plus } from "lucide-react";
import { useState } from "react";

function WorkRow({
  name,
  url,
  logo,
  role,
  date,
  description,
}: {
  name: string;
  url: string;
  logo: string;
  role: string;
  date?: string;
  description?: string[];
}) {
  const [expanded, setExpanded] = useState(false);
  const id = logo.split(".")[0] + "-description";
  return (
    <div
      className="experience"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setExpanded(false);
        }
      }}
    >
      <div className="job">
        <a href={url} target="_blank" rel="noopener noreferrer">
          <Image src={"/" + logo} alt="" width={48} height={48} />
          {name}
        </a>
        <span>{role}</span>
        {date && <small>{date}</small>}
        {description && (
          <button
            type="button"
            aria-controls={id}
            aria-expanded={expanded}
            aria-label={"Details for " + name}
            onClick={() => {
              setExpanded(!expanded);
            }}
          >
            <Plus size={16} />
          </button>
        )}
      </div>
      {description && (
        <ul id={id} hidden={!expanded}>
          {description.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Work() {
  return (
    <section id="about">
      <h2>Work</h2>
      <WorkRow
        name="KPMG Australia"
        url="https://kpmg.com/au/en.html"
        logo="kpmg.svg"
        role="Graduate Software Engineer"
        date="Incoming"
      />
      <WorkRow
        name="Heya Voice AI"
        url="https://heya.au/"
        logo="heya.png"
        role="AI Software Engineer"
        date="Apr 2025 – Aug 2026"
        description={[
          "Led end-to-end development of client-facing software.",
          "Designed AI voice agents and automated client workflows.",
          "Designed and led Heya’s capstone for RMIT Master of Data Science students, reviewing and marking their work.",
        ]}
      />
      <div className="freelance">
        <h3>
          <BriefcaseBusiness size={19} strokeWidth={1.5} />
          Freelancing
          <small className="font-normal">Ongoing</small>
        </h3>
        <WorkRow
          name="Meir"
          url="https://www.meir.com.au/"
          logo="meir-wordmark.png"
          role="AI and Automation Specialist"
          description={[
            "Built an AI chat widget for Meir’s website.",
            "Automated repetitive steps in the team’s workflows.",
            "Developed custom software for the team’s internal use.",
          ]}
        />
      </div>
    </section>
  );
}
