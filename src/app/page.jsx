import Image from "next/image";
import Shapes from "../components/Shapes";
import Focus from "../components/Focus";
import Nav from "../components/Nav";
import Motion from "../components/Motion";
import LiveName from "../components/LiveName";
import Fiber from "../components/Fiber";
import Studio from "../components/Studio";
import Gallery from "../components/Gallery";
import SkillSphere from "../components/SkillSphere";
import ContactForm from "../components/ContactForm";
import { Matrix, Impact } from "../components/Visuals";
import { certs, email, facts, featured, jobs, resume, socials, wins } from "../data/site";

const visuals = { fiber: Fiber, matrix: Matrix, impact: Impact };
const Out = (props) => <a target="_blank" rel="noreferrer" {...props} />;

export default function Home() {
  return (
    <>
      <a className="skip" href="#projects">Skip to content</a>
      <Nav />
      <Motion />

      <header id="top">
        <Shapes />
        <div className="wrap">
          <LiveName lines={["Atharv", "Kharmate"]} />
          <div className="intro">
            <div>
              <p className="pitch">I build AI products end to end: the models, the data behind them, and the apps people use.</p>
              <p className="now">AI & Data Engineer at Dataeaze Systems. Microsoft Azure AI and Databricks certified.</p>
              <Focus />
            </div>
            <p className="acts">
              <a className="btn" href="#projects">See projects</a>
              <Out className="btn line" href={resume}>View resume</Out>
            </p>
          </div>
        </div>
      </header>

      <main>
        <section id="projects" className="wrap">
          <h2>Projects</h2>
          <div className="stack">
          {featured.map((p) => {
            const Visual = visuals[p.visual];
            return (
              <article key={p.title} className="feature">
                <figure><div className="tilt"><Visual /></div></figure>
                <div>
                  <h3>{p.title}</h3>
                  <p className="meta">{p.when}</p>
                  <p>{p.text}</p>
                  <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                  <p className="meta">{p.stack}</p>
                </div>
              </article>
            );
          })}
          </div>
          <h3 className="sub">More projects</h3>
          <Gallery />
          <Studio />
        </section>

        <section id="experience" className="journey">
          <div className="wrap">
            <div className="path">
              <div className="lead">
                <h2>Experience</h2>
                <p>From React storefronts to production AI.</p>
              </div>
              <div className="jobs">
                <i className="track" aria-hidden="true" />
                {jobs.map((j) => (
                  <article key={j.role} className="job glow">
                    <p className="when">{j.when}</p>
                    <h3>{j.role}</h3>
                    <p className="org">{j.org}</p>
                    <ul>{j.points.map((x) => <li key={x}>{x}</li>)}</ul>
                  </article>
                ))}
              </div>
            </div>
            <h3 className="sub">Certifications and awards</h3>
            <div className="proof">
              {certs.map((c) => (
                <Out key={c.name} href={c.href} className="glow"><span>{c.by}</span><strong>{c.name}</strong><span>{c.when}</span><em>View credential</em></Out>
              ))}
              {wins.map((w) => <div key={w.name} className="glow"><span>Award</span><strong>{w.name}</strong><span>{w.text}</span></div>)}
            </div>
          </div>
        </section>

        <div className="band" aria-hidden="true">
          <p>Generative AI <i /> Data engineering <i /> Machine learning <i /> Generative AI</p>
          <p>Backend APIs <i /> Real-time systems <i /> Web apps <i /> Backend APIs</p>
        </div>

        <section id="skills" className="orbit">
          <div className="wrap">
            <h2>Skills</h2>
            <SkillSphere />
          </div>
        </section>

        <section id="about" className="about">
          <div className="wrap">
            <div className="portrait"><i /><i /><i /><Image src="/images/profile.png" alt="Atharv Kharmate" width={600} height={600} sizes="(max-width: 860px) 75vw, 480px" /></div>
            <div className="text">
              <h2>About</h2>
              <p className="big"><span>I’m an AI & Data Engineer at Dataeaze Systems in Pune. I take AI from idea to production, from LLM apps and semantic search to data pipelines, backend services and React frontends.</span></p>
              <p>I like systems that are clean, reliable and explainable: ones people can trust and other engineers can maintain. I’m always trying new tools, and I enjoy the step from a rough prototype to something people use every day.</p>
            </div>
            <ul className="facts">{facts.map(([n, t]) => <li key={n} className="glow"><strong>{n}</strong><span>{t}</span></li>)}</ul>
          </div>
        </section>

        <section id="contact" className="finale">
          <i className="planet" aria-hidden="true" />
          <div className="wrap">
            <h2>Let’s build something</h2>
            <p className="ask">Have a role, a project or a wild idea? Tell me about it.</p>
            <div className="reach">
              <div>
                <p>Write to me</p>
                <a className="mail" href={`mailto:${email}`}>{email}</a>
                <p>Find me</p>
                <p className="social">{socials.map((s) => <Out key={s.label} href={s.href}>{s.label}</Out>)}</p>
                <p>Based in</p>
                <p className="place">Pune, India</p>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
