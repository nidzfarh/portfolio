export default function PortfolioWebsite() {
  const projects = [
    {
      title: "Hospital Management System",
      description:
        "Built a Django-based healthcare appointment portal with secure authentication, doctor-patient role management, appointment scheduling, booking history, and AJAX-based slot availability features.",
      tech: ["Django", "PostgreSQL", "Redis", "REST API"],
    },
    {
      title: "Vehicle Parking Management System",
      description: (
  <>
    Developed a smart parking management platform with real-time slot
    reservation, automated billing, role-based access control, caching,
    and background job processing.

    <br />
    <br />

    <a
      href="https://vehicle-parking-app-h5ek.onrender.com"
      target="_blank"
      rel="noreferrer"
      className="text-cyan-400 underline hover:text-cyan-300"
    >
      Live Demo →
    </a>
  </>
),
      tech: ["Flask", "Redis", "SQLite", "Celery"],
    },
    {
      title: "Smart Crop Advisory System",
      description:
        "AI-driven agricultural platform for crop recommendation and profitability prediction using machine learning, soil analysis, and vendor matching systems.",
      tech: ["Django", "Machine Learning", "Python", "SQLite"],
    },
    {
      title: "Raw Material Sourcing Cost Analysis",
      description:
        "Performed procurement and transportation cost analysis to identify sourcing inefficiencies and optimize raw material procurement strategies.",
      tech: ["Excel", "Statistics", "Data Visualization"],
    },
  ];

  const skills = [
    "Python",
    "Java",
    "C",
    "R",
    "Django",
    "Flask",
    "Vue.js",
    "HTML",
    "CSS",
    "JavaScript",
    "SQL",
    "Machine Learning",
    "Statistics",
    "Data Analytics",
    "Git & GitHub",
    "DBMS",
    "Operating Systems",
    "Data Structures",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-sm sticky top-0 bg-black/40 z-50">
        <h1 className="text-2xl font-bold tracking-wide text-cyan-400">
          Nida
        </h1>

        <div className="flex gap-6 text-sm md:text-base">
          <a href="#about" className="hover:text-cyan-400 transition">
            About
          </a>
          <a href="#skills" className="hover:text-cyan-400 transition">
            Skills
          </a>
          <a href="#projects" className="hover:text-cyan-400 transition">
            Projects
          </a>
          <a href="#contact" className="hover:text-cyan-400 transition">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-8 md:px-20 py-28 flex flex-col md:flex-row items-center justify-between gap-16">
        <div className="max-w-3xl">
          <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm mb-5">
            Software Developer • Data Science Student
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
            Hi, I’m <span className="text-cyan-400">Nida Farheen</span>
          </h1>

          <p className="text-lg text-gray-300 leading-8 mb-8">
            Computer Science undergraduate at CET Trivandrum and BS Data
            Science student at IIT Madras, passionate about software
            engineering, machine learning, full-stack development, and data
            analytics.
          </p>

          <div className="flex gap-5 flex-wrap">
            <a
              href="#projects"
              className="px-7 py-3 rounded-2xl bg-cyan-400 text-black font-semibold hover:scale-105 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-7 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-cyan-400/20 blur-3xl rounded-full"></div>

          <div className="relative w-72 h-72 rounded-full border border-cyan-400/30 bg-white/5 backdrop-blur-lg flex items-center justify-center text-8xl font-black shadow-2xl">
            N
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-8 md:px-20 py-16">
        <div className="max-w-5xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-md">
          <h2 className="text-3xl font-bold text-cyan-400 mb-8">
            About Me
          </h2>

          <p className="text-gray-300 leading-9 text-lg">
            I’m a Computer Science Engineering student with strong interests in
            backend development, machine learning, and data-driven systems. I
            enjoy building scalable web applications, analytical solutions, and
            intelligent platforms that solve real-world problems.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-8 md:px-20 py-16">
        <h2 className="text-3xl font-bold text-center text-cyan-400 mb-14">
          Technical Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:-translate-y-2 hover:border-cyan-400/50 transition duration-300"
            >
              <p className="font-medium">{skill}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-8 md:px-20 py-16">
        <h2 className="text-3xl font-bold text-center text-cyan-400 mb-16">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10 max-w-7xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-gradient-to-br from-slate-900 to-slate-800 border border-cyan-400/20 rounded-3xl p-8 shadow-2xl hover:scale-[1.02] transition duration-300"
            >
              <h3 className="text-3xl font-bold mb-5">{project.title}</h3>

              <p className="text-gray-300 leading-8 mb-8">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/20 text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="px-8 md:px-20 py-16">
        <div className="max-w-6xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-10">
          <h2 className="text-3xl font-bold text-cyan-400 mb-10">
            Education
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold">
                College of Engineering Trivandrum
              </h3>

              <p className="text-gray-300 mt-2">
                BTech in Computer Science and Engineering (2023 – 2027)
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold">IIT Madras</h3>

              <p className="text-gray-300 mt-2">
                BS in Data Science and Programming (2024 – 2028)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="px-8 md:px-20 py-16">
        <div className="max-w-6xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-10">
          <h2 className="text-3xl font-bold text-cyan-400 mb-10">
            Experience
          </h2>

          <div className="space-y-8">
            <div className="border-l-4 border-cyan-400 pl-6">
              <h3 className="text-2xl font-semibold">
                Research Intern – IIT Palakkad
              </h3>

              <p className="text-cyan-300 mt-2">
                Summer Research Internship
              </p>

              <p className="text-gray-300 leading-8 mt-4">
                Worked on computational and research-oriented projects with
                exposure to scientific computing, molecular simulations, and
                analytical workflows. Gained experience in technical problem
                solving, research methodologies, and interdisciplinary
                collaboration in a research environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="px-8 md:px-20 py-16">
        <div className="max-w-6xl mx-auto bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/20 rounded-3xl p-10">
          <h2 className="text-3xl font-bold text-cyan-400 mb-10">
            Achievements
          </h2>

          <ul className="space-y-5 text-lg text-gray-300 list-disc pl-6">
            <li>Qualified GATE 2026</li>
            <li>CSC Olympiad National Winner</li>
            <li>SOF Olympiad Zonal Winner</li>
            <li>Philately National Winner</li>
            <li>Best Outgoing Student Award</li>
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 md:px-20 py-24 text-center">
        <h2 className="text-4xl font-bold text-cyan-400 mb-8">
          Let’s Connect
        </h2>

        <p className="text-gray-300 max-w-2xl mx-auto leading-8 text-lg mb-12">
          Open to internships, research collaborations, software engineering,
          and data analytics opportunities.
        </p>

        <div className="flex flex-wrap justify-center gap-5">
          <a
            href="mailto:nidzfarheen@gmail.com"
            className="px-7 py-3 rounded-2xl bg-cyan-400 text-black font-semibold hover:scale-105 transition"
          >
            Email Me
          </a>

          <a
            href="https://github.com/nidzfarh"
            target="_blank"
            rel="noreferrer"
            className="px-7 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/nida-farheen-cm-9b3075293"
            target="_blank"
            rel="noreferrer"
            className="px-7 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-400">
        © 2026 Nida Farheen. Built with React & Tailwind CSS.
      </footer>
    </div>
  );
}
