"use client";

import { FormEvent, useState } from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

export default function Contact() {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const contactData = {
      name: formData.get("name")?.toString().trim(),
      email: formData.get("email")?.toString().trim(),
      subject: formData.get("subject")?.toString().trim(),
      message: formData.get("message")?.toString().trim(),
    };

    try {
      setIsSubmitting(true);
      setMessage("");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contactData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send the message.");
      }

      setMessage("Your message has been sent successfully.");
      form.reset();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="section-container">
        <h2 className="section-title">Contact Me</h2>

        <p className="section-subtitle">
          I am open to full-stack, frontend, and MERN stack developer
          opportunities.
        </p>

        <div className="mt-10 grid gap-7 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="card p-7">
            <h3 className="text-2xl font-bold text-white">
              Let&apos;s Connect
            </h3>

            <p className="mt-3 leading-7 text-slate-400">
              Contact me for job opportunities, freelance projects, or
              professional collaborations.
            </p>

            <div className="mt-7 space-y-5">
              <a
                href="mailto:nijasbinabbaz@gmail.com"
                className="flex items-center gap-3 text-slate-300 transition hover:text-primary"
              >
                <Mail size={20} />
                nijasbinabbaz@gmail.com
              </a>

              <a
                href="tel:+919846795505"
                className="flex items-center gap-3 text-slate-300 transition hover:text-primary"
              >
                <Phone size={20} />
                +91 98467 95505
              </a>

              <a
                href="https://github.com/nijas12345"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-300 transition hover:text-primary"
              >
                <Github size={20} />
                github.com/nijas12345
              </a>

              <a
                href="https://www.linkedin.com/in/nijas-m-a-2218401a9/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-300 transition hover:text-primary"
              >
                <Linkedin size={20} />
                LinkedIn Profile
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="card p-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm text-slate-300">
                Name
                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-primary"
                  placeholder="Your name"
                />
              </label>

              <label className="text-sm text-slate-300">
                Email
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-primary"
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <label className="mt-5 block text-sm text-slate-300">
              Subject
              <input
                type="text"
                name="subject"
                required
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-primary"
                placeholder="Job opportunity or project"
              />
            </label>

            <label className="mt-5 block text-sm text-slate-300">
              Message
              <textarea
                name="message"
                required
                rows={6}
                className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-primary"
                placeholder="Write your message..."
              />
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-5 rounded-xl bg-primary px-6 py-3 font-bold text-slate-950 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>

            {message && (
              <p className="mt-4 text-sm text-primary" role="status">
                {message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}