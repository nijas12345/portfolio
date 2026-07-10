import { experiences } from "@/data/portfolio";
import { BriefcaseBusiness } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="section-container">
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">
          Professional and internship experience in full-stack web application
          development.
        </p>

        <div className="mt-10 space-y-6">
          {experiences.map((experience) => (
            <article key={experience.role} className="card p-7 md:p-9">
              <div className="flex flex-col gap-5 md:flex-row md:items-start">
                <div className="w-fit rounded-xl bg-primary/10 p-3 text-primary">
                  <BriefcaseBusiness size={26} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {experience.role}
                  </h3>
                  <p className="mt-1 font-semibold text-primary">
                    {experience.company}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {experience.period}
                  </p>
                  <p className="mt-5 max-w-4xl leading-8 text-slate-400">
                    {experience.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
