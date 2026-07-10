import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="section-container">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">
          Technologies and tools I use to design, build and deploy full-stack
          web applications.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {Object.entries(skills).map(([category, items]) => (
            <article key={category} className="card p-6">
              <h3 className="text-xl font-bold text-white">{category}</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
