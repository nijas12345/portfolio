"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="flex min-h-screen items-center pt-16">
      <div className="section-container py-20">
        {/* Hero Content */}
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 font-semibold text-primary">Hello, I am</p>

            <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              Nijas M A
            </h1>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              <span className="gradient-text">MERN Stack Developer</span>
            </h2>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-400">
              I build responsive, scalable and user-friendly web applications
              using React, Next.js, Node.js, Express.js, TypeScript, MongoDB and
              PostgreSQL.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-xl bg-primary px-6 py-3 font-bold text-slate-950 transition duration-300 hover:scale-105"
              >
                View Projects
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/15 px-6 py-3 font-bold text-white transition duration-300 hover:border-primary hover:text-primary"
              >
                View Resume
              </a>
            </div>

            {/* Social Media */}
            <div className="mt-8 flex gap-4">
              <a
                href="https://github.com/nijas12345"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-white/10 p-3 transition duration-300 hover:border-primary hover:text-primary"
              >
                <Github size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/nijas-m-a-2218401a9/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-white/10 p-3 transition duration-300 hover:border-primary hover:text-primary"
              >
                <Linkedin size={20} />
              </a>

              <a
                href="mailto:nijasbinabbaz@gmail.com"
                aria-label="Send an email to Nijas"
                title="Email me"
                className="inline-flex items-center justify-center rounded-full border border-white/10 p-3 transition duration-300 hover:border-primary hover:text-primary"
              >
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          {/* Right Side Profile Image */}
          {/* Right Side Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.2,
            }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Background Glow */}
              <div className="absolute inset-0 rounded-[2rem] bg-primary/25 blur-3xl" />

              {/* Image Border */}
              <div className="relative overflow-hidden rounded-[2rem] border-2 border-primary/40 bg-surface p-3 shadow-glow">
                <Image
                  src="/NijasExecutive.png"
                  alt="Nijas M A - MERN Stack Developer"
                  width={500}
                  height={650}
                  priority
                  className="h-[440px] w-[340px] rounded-[1.5rem] object-cover object-top sm:h-[520px] sm:w-[400px] lg:h-[560px] lg:w-[430px]"
                />
              </div>

              {/* Available Badge */}
              <div className="absolute bottom-6 left-[-20px] rounded-xl border border-white/10 bg-surface/90 px-5 py-3 shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
                  </span>

                  <div>
                    <p className="text-xs text-slate-400">Currently</p>

                    <p className="text-sm font-semibold text-white">
                      Open to opportunities
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Explore Portfolio */}
        <a
          href="#about"
          aria-label="Scroll to about"
          className="mt-16 inline-flex animate-bounce items-center gap-2 text-sm text-slate-500"
        >
          Explore portfolio
          <ArrowDown size={17} />
        </a>
      </div>
    </section>
  );
}
