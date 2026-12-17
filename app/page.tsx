"use client";

import { useState } from "react";

const existingWorks = [
  {
    number: "01",
    title: "Work title goes here",
    type: "EXISTING WORK / AVAILABLE FOR HIRE",
    description: "A short, evocative line about the work. Replace this with your own words.",
    image: "project-one.jpg",
    tag: "AVAILABLE FOR HIRE",
    visual: "visual-one",
  },
  {
    number: "02",
    title: "Another lighting piece",
    type: "EXISTING WORK / AVAILABLE FOR HIRE",
    description: "A concise description of the atmosphere, scale or experience.",
    image: "project-two.jpg",
    tag: "AVAILABLE FOR HIRE",
    visual: "visual-two",
  },
];

const developingWorks = [
  {
    number: "03",
    title: "A proposal in progress",
    type: "CONCEPT / OPEN FOR DEVELOPMENT",
    description: "An idea with room to respond to a space, brief or collaborator.",
    image: "proposal-one.jpg",
    tag: "OPEN FOR COMMISSION",
    visual: "visual-three",
  },
  {
    number: "04",
    title: "A new direction",
    type: "CONCEPT / OPEN FOR DEVELOPMENT",
    description: "A developing proposal available to be realised with the right partner.",
    image: "proposal-two.jpg",
    tag: "OPEN FOR COMMISSION",
    visual: "visual-four",
  },
];

function ProjectCard({ item, onEnquire }: { item: (typeof existingWorks)[number]; onEnquire: (title: string) => void }) {
  return (
    <article className="project">
      <button className={`artwork ${item.visual}`} onClick={() => onEnquire(item.title)} aria-label={`Enquire about ${item.title}`}>
        <span className="artwork-mark">IMAGE PLACEHOLDER</span>
        <span className="artwork-number">{item.number}</span>
      </button>
      <div className="project-meta">
        <div>
          <p className="eyebrow">{item.type}</p>
          <h3>{item.title}</h3>
          <p className="description">{item.description}</p>
        </div>
        <button className="text-link" onClick={() => onEnquire(item.title)}>
          ENQUIRE ↗
        </button>
      </div>
      <span className="status">{item.tag}</span>
    </article>
  );
}

export default function Home() {
  const [selectedPiece, setSelectedPiece] = useState("");
  const [sent, setSent] = useState(false);

  function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const message = String(form.get("message") || "");
    const subject = encodeURIComponent(`Enquiry: ${selectedPiece || "Lighting work"}`);
    const body = encodeURIComponent(`Piece: ${selectedPiece || "General enquiry"}\nName: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#top">YOUR NAME<span> / LIGHTING WORKS</span></a>
        <nav>
          <a href="#existing">EXISTING WORKS</a>
          <a href="#developing">IN DEVELOPMENT</a>
          <a href="#contact">CONTACT</a>
        </nav>
        <a className="menu-link" href="#contact">ENQUIRE ↗</a>
      </header>

      <section className="hero" id="top">
        <p className="eyebrow">LIGHTING ARTIST / SELECTED WORKS & PROPOSALS</p>
        <h1>Light shapes<br /><em>the experience.</em></h1>
        <div className="hero-bottom">
          <p>A collection of lighting works available for hire<br />and new ideas open for development.</p>
          <a href="#existing" className="circle-link">EXPLORE<br />THE WORK ↓</a>
        </div>
        <div className="hero-image visual-hero">
          <span>YOUR HERO IMAGE / VIDEO</span>
          <span className="image-caption">SELECTED LIGHTING WORKS — 2026</span>
        </div>
      </section>

      <section className="intro-strip">
        <span>01 — THE COLLECTION</span>
        <p>Two ways to bring a lighting idea into the world.</p>
      </section>

      <section className="collection-section" id="existing">
        <div className="section-heading">
          <div><p className="eyebrow">01 / EXISTING WORKS</p><h2>Ready to be<br /><em>experienced.</em></h2></div>
          <p className="section-note">Completed pieces and developed concepts available to hire and present in new contexts.</p>
        </div>
        <div className="project-grid">
          {existingWorks.map((item) => <ProjectCard key={item.number} item={item} onEnquire={setSelectedPiece} />)}
        </div>
      </section>

      <section className="collection-section developing-section" id="developing">
        <div className="section-heading">
          <div><p className="eyebrow">02 / IN DEVELOPMENT</p><h2>Ideas waiting<br />to <em>take form.</em></h2></div>
          <p className="section-note">New proposals, experiments and unrealised ideas available to develop and realise in collaboration.</p>
        </div>
        <div className="project-grid">
          {developingWorks.map((item) => <ProjectCard key={item.number} item={item} onEnquire={setSelectedPiece} />)}
        </div>
      </section>

      <section className="statement">
        <p className="eyebrow">A NOTE ON THE WORK</p>
        <h2>Not simply to illuminate.<br /><em>To create an atmosphere.</em></h2>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="eyebrow">03 / CONTACT</p>
          <h2>Have a space<br />or idea in mind?</h2>
          <p className="contact-copy">For hire enquiries, commissions and collaborations.</p>
          <a className="email-link" href="mailto:YOUR_EMAIL@example.com">YOUR_EMAIL@example.com ↗</a>
        </div>
        <form className="enquiry-form" onSubmit={submitEnquiry}>
          <label>I'm interested in
            <select value={selectedPiece} onChange={(e) => setSelectedPiece(e.target.value)}>
              <option value="">Select a work or proposal</option>
              {[...existingWorks, ...developingWorks].map((item) => <option key={item.number} value={item.title}>{item.title}</option>)}
              <option value="A new collaboration">A new collaboration</option>
            </select>
          </label>
          <label>Your name<input name="name" required placeholder="Name" /></label>
          <label>Your email<input name="email" type="email" required placeholder="Email address" /></label>
          <label>Tell me a little about it<textarea name="message" rows={4} required placeholder="Your project, venue, dates or idea..." /></label>
          <button className="submit-button" type="submit">PREPARE ENQUIRY ↗</button>
          <p className="form-note">{sent ? "Your email app should open with the enquiry prepared. Replace the placeholder email address before publishing." : "This starter form opens an email draft. We'll connect a proper online form when your email and details are ready."}</p>
        </form>
      </section>

      <footer>
        <a className="wordmark" href="#top">YOUR NAME<span> / LIGHTING WORKS</span></a>
        <span>INDEPENDENT LIGHTING PRACTICE</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}