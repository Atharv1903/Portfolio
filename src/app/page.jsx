import Image from "next/image";
import FiberField from "../components/FiberField";
import Nav from "../components/Nav";
import Motion from "../components/Motion";
import LiveName from "../components/LiveName";
import Waterfall from "../components/Waterfall";
import ContactForm from "../components/ContactForm";
import { Matrix, Impact } from "../components/Visuals";
import { certs, email, featured, jobs, more, resume, skills, socials, wins } from "../data/site";

const visuals = { fiber: Waterfall, matrix: Matrix, impact: Impact };
const Out = (props) => <a target="_blank" rel="noreferrer" {...props} />;

export default function Home() {
  return (
    <>
      <a className="skip" href="#projects">Skip to content</a>
      <Nav />
      <Motion />

      <header id="top">
        <FiberField />
        <div className="wrap">
          <LiveName lines={["Atharv", "Kharmate"]} />
          <div className="intro">
            <p>AI & Data Engineer. I turn dense regulatory documents and raw fiber-optic signals into answers people can act on.</p>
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
                <figure><div className="tilt"><Visual /></div><figcaption>Illustration, not client data</figcaption></figure>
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

        <section id="experience" className="light">
          <div className="wrap">
            <h2>Experience</h2>
            {jobs.map((j) => (
              <article key={j.role} className="job">
                <p className="meta">{j.when}</p>
                <div><h3>{j.role}</h3><p>{j.org}</p></div>
                <ul>{j.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
            <div className="proof">
              {certs.map((c) => (
                <Out key={c.name} href={c.href}><span>{c.by}</span><strong>{c.name}</strong><span>{c.when}. View credential</span></Out>
              ))}
              {wins.map((w) => <div key={w.name}><span>Award</span><strong>{w.name}</strong><span>{w.text}</span></div>)}
            </div>
          </div>
        </section>

        <div className="band" aria-hidden="true">
          <p>Document intelligence <i /> Semantic search <i /> Audit-ready AI <i /> Document intelligence</p>
          <p>Real-time inference <i /> Fiber sensing <i /> Data pipelines <i /> Real-time inference</p>
        </div>

        <section id="skills" className="wrap">
          <h2>Skills</h2>
          <dl>{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.map((s) => <span key={s}>{s}</span>)}</dd></div>)}</dl>
        </section>

        <section id="about" className="wrap about">
          <div className="portrait"><i /><i /><i /><Image src="/images/profile.png" alt="Atharv Kharmate" width={600} height={600} sizes="(max-width: 800px) 70vw, 420px" /></div>
          <div>
            <h2>About</h2>
            <p>I’m an AI & Data Engineer at Dataeaze Systems in Pune, with more than a year and a half of experience building document intelligence for compliance and audit teams.</p>
            <p>I like systems that are clean, reliable and explainable: ones that show where an answer came from. Lately that also means running ML inference in real time on NVIDIA Jetson.</p>
            <p>I studied Information Technology at Pune Institute of Computer Technology (2021–2025), graduating with a CGPA of 8.09.</p>
          </div>
        </section>

        <section id="contact" className="hot">
          <div className="wrap">
            <div>
              <h2>Let’s build something</h2>
              <p><a href={`mailto:${email}`}>{email}</a></p>
              <p>Pune, India</p>
              <p className="links">{socials.map((s) => <Out key={s.label} href={s.href}>{s.label}</Out>)}</p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
    </>
  );
}
