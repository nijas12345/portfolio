import { projects } from "@/data/portfolio";
import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="section-container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          Selected projects demonstrating frontend development, backend
          architecture, real-time features, authentication and deployment.
        </p>

        <div className="mt-10 grid gap-7 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="card group flex flex-col p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
            >
              <h3 className="text-2xl font-black text-white">
                {project.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                {project.description}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span className="text-primary">•</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex gap-4 pt-7">
                {project.liveUrl !== "#" && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
                  >
                    Live Demo <ExternalLink size={16} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-slate-300 hover:text-white"
                  >
                    GitHub <Github size={16} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
