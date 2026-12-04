"use client";
import Image from "next/image";
import {useState } from "react";


export default function Home() {
  const [openAboutMe, setOpenAboutMe] = useState(false);

  return (
   <section id="projects" className="flex w-full flex-col items-center px-4 pt-24 pb-20 sm:px-8">
  {/* Main Section Header */}
  <div className="mb-12 text-center">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
      Portfolio
    </p>
    <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
      Projects
    </h1>
    <p className="mt-2 max-w-md text-sm text-gray-400">
      A mix of personal builds, experiments, and AI-assisted web apps.
    </p>
  </div>

  <div className="w-full max-w-3xl space-y-12">
    {/* Self Projects */}
    <div>
      <div className="mb-5 flex items-center gap-3">
        <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
        <h2 className="text-xl font-bold tracking-wide text-gray-100">
          Self Projects
        </h2>
        <div className="h-px flex-1 bg-gray-800" />
      </div>

      <ul className="space-y-4">
        <li className="rounded-xl border border-blue-500/30 bg-gray-800/90 p-5 shadow-md transition duration-200 hover:-translate-y-0.5 hover:border-blue-400/60 hover:shadow-lg">
          <h3 className="text-xl font-semibold text-white">NewsBy10Tacles</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-300">
            A news website with subscriptions, categories, and subscription expiration.
          </p>
          <a
            href="https://fullstackprojects-bay.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-blue-400 transition hover:text-blue-300 hover:underline"
          >
            Start reading news <span aria-hidden="true">→</span>
          </a>
        </li>

        <li className="rounded-xl border border-rose-500/30 bg-gray-800/90 p-5 shadow-md transition duration-200 hover:-translate-y-0.5 hover:border-rose-400/60 hover:shadow-lg">
          <h3 className="text-xl font-semibold text-white">Baby Prediction Poll</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-300">
            A website built for my brother used for predicting baby features from both parents, guessing a date from a range, and playing baby shower games with a hidden admin panel.
          </p>
          <a
            href="https://personal-projects-u6zd.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-rose-400 transition hover:text-rose-300 hover:underline"
          >
            Check it out <span aria-hidden="true">→</span>
          </a>
        </li>

        <li className="rounded-xl border border-emerald-500/30 bg-gray-800/90 p-5 shadow-md transition duration-200 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:shadow-lg">
          <h3 className="text-xl font-semibold text-white">ATM Simulation</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-300">
            An ATM simulation for a single user originally built with plain HTML, CSS, and JavaScript, and later refined with Tailwind CSS.
          </p>
          <a
            href="https://atm-simulation-neon.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-emerald-400 transition hover:text-emerald-300 hover:underline"
          >
            Check it out <span aria-hidden="true">→</span>
          </a>
        </li>
      </ul>
    </div>

    {/* AI Projects */}
    <div>
      <div className="mb-5 flex items-center gap-3">
        <span className="h-2.5 w-2.5 rounded-full bg-purple-400" />
        <h2 className="text-xl font-bold tracking-wide text-gray-100">
          AI Projects
        </h2>
        <div className="h-px flex-1 bg-gray-800" />
      </div>

      <ul className="space-y-4">
        <li className="rounded-xl border border-yellow-500/30 bg-gray-800/90 p-5 shadow-md transition duration-200 hover:-translate-y-0.5 hover:border-yellow-400/60 hover:shadow-lg">
          <h3 className="text-xl font-semibold text-white">Paws Connect</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-300">
            A website built for an animal shelter to connect potential adopters and donors.
          </p>
          <a
            href="https://pawsconnect-silk.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-yellow-400 transition hover:text-yellow-300 hover:underline"
          >
            Check it out <span aria-hidden="true">→</span>
          </a>
        </li>

        <li className="rounded-xl border border-purple-500/30 bg-gray-800/90 p-5 shadow-md transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/60 hover:shadow-lg">
          <h3 className="text-xl font-semibold text-white">Echo</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-300">
            A campus connect platform that brings institutional communication into one place—supporting institutions, class scheduling, classroom availability, announcements, campus news, multi-department facilities, and events.
          </p>
          <a
            href="https://echo-psi-green.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-purple-500 transition hover:text-purple-300 hover:underline"
          >
            Check it out <span aria-hidden="true">→</span>
          </a>
        </li>
      </ul>
    </div>
  </div>
  <div className="flex w-full items-center justify-center gap-3 pt-12 sm:gap-6">
  <div className="h-px flex-1 bg-gray-800" />
  </div>
  <div
   className="mt-12 text-center">
    <p className="mt-1 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">About Me</p>
     <p className="mt-2 max-w-md text-sm text-gray-400">
      A bit about the person behind the code.
    </p>
    </div>
    <div className="mt-6 max-w-3xl text-center text-sm text-gray-300">
      <p>
        I'm a passionate web developer with a love for creating innovative and user-friendly web applications. I enjoy exploring new technologies and continuously improving my skills. When I'm not coding, I like to read about the latest trends in tech and contribute to open-source projects.
      </p>
     <ul>
        <li className="mt-4">
          <strong className="text-white">Email:</strong> <a href="mailto:udaypshetye@gmail.com" target="_blank" className="text-blue-400 hover:underline">
            udaypshetye@gmail.com
          </a>
        </li>
        <li className="mt-2">
          <strong className="text-white">LinkedIn:</strong> <a href="https://www.linkedin.com/in/uday-shetye-659095221/" target="_blank" className="text-blue-400 hover:underline">
            linkedin.com/in/udaypshetye
          </a>
        </li>
        <li className="mt-2">
          <strong className="text-white">GitHub:</strong> <a href="https://github.com/WindBrew" target="_blank" className="text-blue-400 hover:underline">
            github.com/WindBrew
          </a>
          </li>
      <li className="mt-2">
          <strong className="text-white">Phone:</strong> <a href="tel:+91 9987649678" className="text-blue-400 hover:underline">
            +91 9987649678
          </a>
        </li>
        <li className="mt-2">
          <strong className="text-white">Location:</strong> <span className="text-gray-300">
            Mumbai, India
          </span>
        </li>
        <li className="mt-2">
          <strong className="text-white">Skills:</strong> <span className="text-gray-300">
            JavaScript, React, Node.js, Python, HTML, CSS, Tailwind CSS, Next.js, Git, SQL, MongoDB,PostgreSQL, Express.js, RESTful APIs.
          </span>
        </li>
      </ul>
     

      </div>
</section>
  );
}
