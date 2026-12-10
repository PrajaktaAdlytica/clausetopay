import React, { useEffect, useRef } from "react";
import { country, company, introduction, people } from "./team-data.js";
import "./team.css";

const teamHref = "/team/";
const notice = "Fictional team profiles and AI-generated portraits for this concept.";

function Portrait({ image }) {
  return (
    <span className="portfolio-team-photo">
      <img src={image} alt="" width="384" height="480" loading="lazy" decoding="async" />
    </span>
  );
}

export function TeamHome() {
  return (
    <section className="portfolio-team portfolio-team-home" id="meet-the-team" aria-labelledby="team-home-title">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-head">
          <div>
            <h2 id="team-home-title">Meet the team</h2>
            <p className="portfolio-team-note">{notice}</p>
          </div>
          <a className="portfolio-team-link" href={teamHref}>
            View the Team page <span className="portfolio-team-arrow" aria-hidden="true">↗</span>
          </a>
        </header>
        <ul className="portfolio-team-list" role="list">
          {people.map(person => (
            <li key={person.id}>
              <a className="portfolio-team-card" href={teamHref + "#" + person.id}>
                <Portrait image={person.image} />
                <span>
                  <strong>{person.name}</strong>
                  <span className="portfolio-team-role">{person.role}</span>
                </span>
                <span className="portfolio-team-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TeamPage({ activeId = window.location.hash.slice(1) }) {
  const profiles = useRef(null);
  useEffect(() => {
    if (!activeId) return;
    const profile = [...profiles.current.children].find(item => item.id === activeId);
    if (!profile) return;
    profile.focus({ preventScroll: true });
    profile.scrollIntoView({ block: "start", behavior: "instant" });
  }, [activeId]);

  return (
    <section className="portfolio-team portfolio-team-page" aria-labelledby="team-page-title">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-title">
          <p className="portfolio-team-country">{country}</p>
          <h1 id="team-page-title">The {company} team</h1>
          <p>{introduction}</p>
          <p className="portfolio-team-note">{notice}</p>
        </header>
        <div ref={profiles}>
          {people.map(person => (
            <article key={person.id} id={person.id} className="portfolio-team-profile"
              aria-labelledby={person.id + "-name"} tabIndex={-1}>
              <Portrait image={person.image} />
              <div>
                <h2 id={person.id + "-name"}>{person.name}</h2>
                <p className="portfolio-team-role">{person.role}</p>
                <p className="portfolio-team-bio">{person.bio}</p>
                <details open={person.id === activeId ? true : undefined}>
                  <summary>What {person.name.split(" ")[0]} works on</summary>
                  <p>{person.focus}</p>
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
