export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="section-container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          A full-stack developer focused on creating practical applications
          that solve real business problems.
        </p>

        <div className="card mt-10 grid gap-8 p-7 md:grid-cols-[1.4fr_0.6fr] md:p-10">
          <div>
            <p className="leading-8 text-slate-300">
              I am a MERN Stack Developer with experience building frontend and
              backend applications using React, Next.js, Node.js, Express.js,
              TypeScript and MongoDB. I enjoy developing clean user interfaces,
              scalable REST APIs, secure authentication systems and real-time
              features.
            </p>
            <p className="mt-4 leading-8 text-slate-400">
              I have worked on project management, e-commerce, consultation and
              business website projects. I also have experience with Redux
              Toolkit, React Query, Socket.IO, repository architecture, Vercel,
              Render and AWS fundamentals.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              ["6+", "Major Projects"],
              ["Full Stack", "Development"],
              ["Next.js", "Specialisation"],
              ["Open", "To Opportunities"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-xl bg-white/5 p-5">
                <div className="text-xl font-black text-primary">{value}</div>
                <div className="mt-1 text-sm text-slate-400">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
