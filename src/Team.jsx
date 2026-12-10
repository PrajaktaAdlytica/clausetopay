import React, { useEffect } from "react";
import { introduction, people } from "./team-data.js";
import "./team.css";

const teamHref = "/team/";
const headline = "The people behind payroll review.";
const notice = "The team profiles and portraits are illustrative.";

function Portrait({ image }) {
  return (
    <div className="portrait">
      <img src={image} alt="" width="384" height="480" loading="lazy" decoding="async" />
    </div>
  );
}

export function TeamHome() {
  return (
    <div className="portfolio-team clause">
      <section className="layout home" id="meet-the-team" aria-labelledby="team-home-title">
        <div className="heading">
          <p className="location">Vysočina Region, Czechia</p>
          <h2 id="team-home-title">{headline}</h2>
          <p className="intro">{introduction}</p>
          <a className="jump" href={teamHref}>Meet the team <span aria-hidden="true">↗</span></a>
        </div>
        <div className="people">
          {people.map(person => (
            <a key={person.id} className="person" href={teamHref + "#" + person.id}>
              <Portrait image={person.image} />
              <div className="identity">
                <h3>{person.name}</h3>
                <p className="role">{person.role}</p>
              </div>
              <span className="person-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

export function TeamPage({ activeId = window.location.hash.slice(1) }) {
  useEffect(() => {
    if (!activeId) return;
    const profile = document.getElementById(activeId);
    profile?.focus({ preventScroll: true });
    profile?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [activeId]);

  return (
    <div className="portfolio-team clause">
      <section className="layout team" aria-labelledby="team-page-title">
        <div className="heading">
          <p className="location">Vysočina Region, Czechia</p>
          <h1 id="team-page-title">{headline}</h1>
          <p className="intro">{introduction}</p>
          <a className="jump" href="/#meet-the-team"><span aria-hidden="true">←</span> Homepage section</a>
        </div>
        <div className="people">
          {people.map(person => (
            <article key={person.id} id={person.id} className="person" tabIndex={-1}>
              <Portrait image={person.image} />
              <div className="identity">
                <h2>{person.name}</h2>
                <p className="role">{person.role}</p>
                <p className="bio">{person.bio}</p>
                <details>
                  <summary>What {person.name.split(" ")[0]} works on</summary>
                  <p>{person.focus}</p>
                </details>
              </div>
            </article>
          ))}
        </div>
        <p className="notice">{notice}</p>
      </section>
    </div>
  );
}
