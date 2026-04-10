export const dynamic = "force-dynamic";

import { readFile } from "node:fs/promises";
import path from "node:path";

async function getPortfolioData() {
  const filePath = path.join(process.cwd(), "src", "data", "portfolio.json");
  const raw = await readFile(filePath, "utf-8");
  return JSON.parse(raw);
}

export default async function Home() {
  const portfolio = await getPortfolioData();
  const renderedAt = new Date().toLocaleString();

  return (
    <main className="portfolio-page">
      <section className="hero">
        <p className="eyebrow">Portfolio</p>
        <h1>Hi, I am {portfolio.profile.name}.</h1>
        <p>{portfolio.profile.bio}</p>
        <a href="#projects" className="cta-link">
          View Projects
        </a>
        <p className="profile-role">{portfolio.profile.role}</p>
        <p className="rendered-at">Server rendered at: {renderedAt}</p>
      </section>

      <section id="projects" className="card-grid">
        {portfolio.projects.map((project) => (
          <article className="card" key={project.id}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
          </article>
        ))}
      </section>

      <section className="contact">
        <h2>Let us work together</h2>
        <p>Email: {portfolio.profile.email}</p>
      </section>
    </main>
  );
}
