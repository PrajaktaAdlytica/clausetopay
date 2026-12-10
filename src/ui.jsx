import { CompanyContact, pressPath } from "./Press";
import { Glyph, Instrument } from "./FieldMarks";
import React, { useEffect, useState, useRef } from "react";
import { products } from "./data";
export const img = (key) => "/assets/" + key + ".webp";
export function Pic({ art, alt = "", className = "", eager = false }) {
  return (
    <img
      className={"illustration " + className}
      src={img(art)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
export function CTA({
  href = "/pilot",
  children = "Request a paid evaluation",
  light = false,
  plain = false,
}) {
  return (
    <a
      className={plain ? "textlink" : "button " + (light ? "light" : "")}
      href={href}
      onClick={() => {
        if (href.startsWith("/pilot"))
          track("pilot_cta", {
            placement: location.pathname.split("/")[1] || "home",
          });
      }}
    >
      <Glyph name={href}/>
      {children}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
export function Brand({ inverse = false }) {
  return (
    <a href="/" className="brand" aria-label="ClauseToPay home">
      <img src={inverse ? "/brand/logo-ivory.svg" : "/brand/logo-pine.svg"} alt="ClauseToPay" />
    </a>
  );
}
export function Header() {
  const [open, set] = useState(false),
    [menu, show] = useState(false);
  const nav = useRef(null),
    toggle = useRef(null);
  useEffect(() => {
    const esc = (e) => {
      if (e.key === "Escape") {
        set(false);
        show(false);
        toggle.current?.focus();
      }
    };
    const outside = (e) => {
      if (!nav.current?.contains(e.target)) {
        show(false);
        set(false);
      }
    };
    document.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", esc);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header ref={nav}>
        <div className="navinner">
          <Brand />
          <button
            ref={toggle}
            className="mobile-menu"
            onClick={() => set(!open)}
            aria-expanded={open}
          >
            <Glyph name="menu"/> Menu {open ? "−" : "+"}
          </button>
          <nav className={open ? "open" : ""}>
            <button onClick={() => show(!menu)} aria-expanded={menu}>
              <Glyph name="suite"/>Products <small>⌄</small>
            </button>
            <a href="/platform"><Glyph name="platform"/>Platform</a>
            <a href="/solutions"><Glyph name="solutions"/>Use cases</a>
            <a href="/pricing"><Glyph name="pricing"/>Pricing</a>
            <a href="/team/">Team</a>
            <a className="signin" href="/sign-in">
              <Glyph name="signin"/>Sign in
            </a>
            <CTA />
          </nav>
        </div>
        {menu && (
          <div className="meg">
            <a href="/products"><Glyph name="suite"/>Explore the suite ↗</a>
            {products.map((p) => (
              <a key={p.slug} href={"/products/" + p.slug}>
                <Pic art={p.art} />
                <span>
                  <Glyph name={p.art}/>{p.name}
                  <small>{p.job}</small>
                </span>
              </a>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
export function Footer() {
  const groups = [
    ["Product", ...products.map((p) => [p.name, "/products/" + p.slug])],
    [
      "Explore",
      ["Platform", "/platform"],
      ["Use cases", "/solutions"],
      ["Fictional walkthrough", "/demo"],
      ["Evaluation scorecard", "/results"],
    ],
    [
      "Company",
      ["About", "/about"],
      ["Team", "/team/"],
      ["Contact", "/contact"],
      ["News", pressPath],
      ["Privacy", "/privacy"],
      ["Sources", "/sources"],
    ],
    [
      "Evaluation",
      ["Pricing", "/pricing"],
      ["Request a pilot", "/pilot"],
      ["Guided demo", "/request-demo"],
      ["Sign in", "/sign-in"],
    ],
  ];
  return (
    <footer id="footer">
      <div className="footerinner">
        <div><Brand inverse /><CompanyContact /></div>
        <div className="footgroups">
          {groups.map(([g, ...links]) => (
            <div key={g}>
              <b>{g}</b>
              {links.map(([a, b]) => (
                <a key={a} href={b}>
                  <Glyph name={b}/>{a}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="footlast">
        <span>© 2026 ClauseToPay</span>
        <span>Research-stage product · Fictional preview</span>
        <a href="#main"><Glyph name="platform"/>Back to top ↑</a>
      </div>
    </footer>
  );
}
export function End() {
  return (
    <section className="end split">
      <div data-reveal="left">
        <small className="eyebrow">Paid evaluation</small>
        <h2>
          Which premium takes longest to <em>explain?</em>
        </h2>
        <p>Start with one team, one rule and three closed pay periods.</p>
        <CTA />
      </div>
    </section>
  );
}
export function track(event, fields = {}) {
  try {
    const k = "ctp.events";
    let list = JSON.parse(sessionStorage.getItem(k) || "[]");
    list.push({ event, ...fields });
    sessionStorage.setItem(k, JSON.stringify(list.slice(-180)));
    window.dispatchEvent(
      new CustomEvent("clausetopay:event", { detail: { event, ...fields } }),
    );
  } catch {}
}
export function download(name, obj) {
  const u = URL.createObjectURL(
    new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = u;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
}
export function CardGrid() {
  return (
    <div className="productgrid">
      {products.map((p, i) => (
        <a
          className={"productcard tone" + i}
          data-reveal="up"
          href={"/products/" + p.slug}
          key={p.slug}
        >
          <div className="cardart">
            <Pic art={p.art} /><span className="stamp"><Glyph name={p.art}/></span>
          </div>
          <div className="cardcopy">
            <small className="eyebrow">{p.role}</small>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <Instrument kind={p.art}/>
            <span className="textlink">
              Explore module <span>↗</span>
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
export function Motion() {
  useEffect(() => {
    const { gsap: g, ScrollTrigger: S, Lenis: L } = window;
    if (!g || !S || !L) return;
    g.registerPlugin(S);
    const mm = g.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new L({
        duration: 0.95,
        anchors: { offset: -85 },
        smoothWheel: true,
      });
      window.ctpScroll = lenis;
      lenis.on("scroll", S.update);
      const tick = (t) => lenis.raf(t * 1000);
      g.ticker.add(tick);
      g.ticker.lagSmoothing(0);
      let frame = requestAnimationFrame(() => S.refresh());
      document.fonts.ready.then(() => S.refresh());
      const ctx = g.context(() => {
        if (document.querySelector(".hero-line"))
          g.from(".hero-line > span", {
            yPercent: 105,
            opacity: 0.2,
            duration: 1.08,
            stagger: 0.105,
            ease: "power4.out",
            clearProps: "all",
          });
        if (document.querySelector(".floor-art"))
          g.fromTo(
            ".floor-art",
            { clipPath: "inset(0 0 0 98%)", scale: 1.05 },
            {
              clipPath: "inset(0 0 0 0%)",
              scale: 1,
              duration: 1.45,
              ease: "power3.inOut",
              clearProps: "all",
            },
          );
        g.utils
          .toArray(
            ".sectionhead,.section > .eyebrow,.subhero > img,.footgroups > div,.faq details",
          )
          .forEach((el, i) =>
            g.from(el, {
              y: i % 2 ? 24 : -20,
              opacity: 0,
              duration: 0.7,
              ease: "power2.out",
              clearProps: "all",
              scrollTrigger: { trigger: el, start: "top 97%", once: true },
            }),
          );
        g.utils.toArray("[data-reveal]").forEach((el) => {
          const v = el.dataset.reveal;
          g.from(el, {
            x: v === "left" ? -42 : v === "right" ? 42 : 0,
            y: v === "up" ? 35 : v === "down" ? -30 : 0,
            opacity: 0,
            duration: 0.74,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: { trigger: el, start: "top 97%", once: true },
          });
        });
        const chart = document.querySelector(".chartmain");
        if (chart) {
          g.timeline({scrollTrigger: {trigger: chart, start: "top 88%", once: true}})
            .from(chart.querySelectorAll(".bar"), {scaleX: 0, transformOrigin: "left", duration: .85, stagger: .18, ease: "power3.out", clearProps: "transform"})
            .from(chart.querySelector(".charttotal"), {y: 9, opacity: .2, duration: .36, clearProps: "all"}, "-=.25");
        }
        const review = document.querySelector("#review");
        if (review) {
          g.from(review.querySelector("figure img"), {scale: 1.09, duration: 1.2, ease: "power2.out", clearProps: "transform", scrollTrigger: {trigger: review, start: "top 88%", once: true}});
          const stats = review.querySelector(".stats");
          g.timeline({scrollTrigger: {trigger: stats, start: "top 90%", once: true}})
            .from(stats.querySelectorAll("strong"), {clipPath: "inset(0 0 100% 0)", y: 10, duration: .55, stagger: .16, clearProps: "all"})
            .from(review.querySelector(".status"), {opacity: 0, duration: .3, clearProps: "opacity"}, "-=.1");
        }
        if (document.querySelector(".hero-scene"))
          g.to(".floor-art img", {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero-scene",
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          });
      });
      return () => {
        cancelAnimationFrame(frame);
        ctx.revert();
        lenis.destroy();
        g.ticker.remove(tick);
        window.ctpScroll = null;
      };
    });
    return () => mm.revert();
  }, []);
  return null;
}
