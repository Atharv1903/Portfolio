import Image from "next/image";
import Shapes from "../components/Shapes";
import Focus from "../components/Focus";
import Nav from "../components/Nav";
import Motion from "../components/Motion";
import LiveName from "../components/LiveName";
import Fiber from "../components/Fiber";
import ContactForm from "../components/ContactForm";
import { Matrix, Impact } from "../components/Visuals";
import { certs, email, featured, jobs, more, resume, skills, socials, wins } from "../data/site";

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
          <div className="more">
            {more.map((p) => (
              <article key={p.title}>
                <div className="shot tilt"><Image src={`/images/${p.image}.png`} alt="" fill sizes="(max-width: 700px) 92vw, 45vw" /></div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <p className="links">
                  {p.live && <Out href={p.live} aria-label={`${p.title} live site`}>Live site</Out>}
                  <Out href={p.code} aria-label={`${p.title} source code`}>Source code</Out>
                </p>
              </article>
            ))}
          </div>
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

        <section id="skills" className="wrap">
          <h2>Skills</h2>
          <dl>{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.map((s) => <span key={s}>{s}</span>)}</dd></div>)}</dl>
        </section>

        <section id="about" className="wrap about">
          <div className="portrait"><i /><i /><i /><Image src="/images/profile.png" alt="Atharv Kharmate" width={600} height={600} sizes="(max-width: 800px) 70vw, 420px" /></div>
          <div>
            <h2>About</h2>
            <p>I’m an AI & Data Engineer at Dataeaze Systems in Pune, with more than a year and a half of experience taking AI from idea to production. My work runs from LLM apps and semantic search to data pipelines, backend services and React frontends.</p>
            <p>I like systems that are clean, reliable and explainable: ones people can trust and other engineers can maintain. I’m always trying new tools, and I enjoy the step from a rough prototype to something people use every day.</p>
            <p>I studied Information Technology at Pune Institute of Computer Technology (2021–2025), graduating with a CGPA of 8.09.</p>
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
