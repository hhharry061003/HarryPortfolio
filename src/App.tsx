
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  GraduationCap,
  Mail,
  Menu,
  Monitor,
  X,
} from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'CareerMind AI',
    category: 'Artificial Intelligence',
    description:
      'An AI-powered interview practice application designed to help candidates prepare for job interviews through conversational AI.',
    technologies: ['Python', 'FastAPI', 'Ollama', 'Speech-to-Text'],
    image: '/images/careermind-ai.jpg',
    icon: BrainCircuit,
  },
  {
    number: '02',
    title: 'NusaAlert',
    category: 'Full Stack Development',
    description:
      'An Indonesian disaster information platform that enables citizens to submit reports while administrators review and verify incoming information.',
    technologies: ['React', 'Express.js', 'PostgreSQL', 'AI Integration'],
    image: '/images/nusaalert.jpg',
    icon: Monitor,
  },
  {
    number: '03',
    title: 'Integrated Web Application',
    category: 'Professional Experience',
    description:
      'An integrated web application developed during an internship at PT Telkom Indonesia Regional Balikpapan.',
    technologies: ['React', 'Express.js', 'MariaDB', 'REST API', 'JWT'],
    image: '/images/telkom-project.png',
    icon: Code2,
  },
  {
    number: '04',
    title: 'CaloriePro',
    category: 'Web Application',
    description:
      'A web-based calorie calculator project developed to help users estimate their daily calorie needs.',
    technologies: ['Web Development', 'JavaScript'],
    image: '/images/caloriepro.png',
    icon: Database,
  },
]

const skills = [
  {
    title: 'Programming',
    description: 'Programming languages and fundamentals',
    icon: Code2,
    items: ['Python', 'Java', 'JavaScript', 'PHP', 'SQL'],
  },
  {
    title: 'AI & Data',
    description: 'Data-driven and intelligent solutions',
    icon: BrainCircuit,
    items: ['Data Analysis', 'Machine Learning Fundamentals', 'LLM Integration', 'Ollama'],
  },
  {
    title: 'Web Development',
    description: 'Building modern web applications',
    icon: Monitor,
    items: ['React.js', 'Express.js', 'Laravel', 'REST API'],
  },
  {
    title: 'Database & Tools',
    description: 'Data management and development tools',
    icon: Database,
    items: ['MySQL', 'MariaDB', 'PostgreSQL', 'Linux', 'Wireshark'],
  },
]

const experiences = [
  {
    role: 'Full Stack Developer Intern',
    company: 'PT Telkom Indonesia — Regional Balikpapan',
    period: 'June 2025 — August 2025',
    description:
      'Contributed to the development of an integrated web application supporting internal digital transformation. Worked with frontend, backend, database integration, and REST API implementation.',
    technologies: ['React', 'Express.js', 'MariaDB', 'JWT'],
  },
  {
    role: 'Computer Network Practicum Assistant',
    company: 'Informatics Laboratory',
    period: 'February 2025 — May 2026',
    description:
      'Assisted students during computer networking practical sessions, explained technical concepts, and supported laboratory learning activities.',
    technologies: ['Networking', 'Linux', 'Wireshark'],
  },
]

const certifications = [
  'Google Advanced Data Analytics — Google',
  'Fundamental of Data Analyst — DQLab',
  'AI Essentials — DEX / AWS',
  'Data Scientist Supervisor',
  'Associate Data Scientist + Python',
  'Career Essentials in Data Analysis — Microsoft & LinkedIn',
  'Problem Solving (Intermediate) — HackerRank',
  'SQL (Advanced) — HackerRank',
  'Data Analysis with Python — freeCodeCamp',
]

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

function SectionHeading({
  number,
  label,
  title,
  highlight,
}: {
  number: string
  label: string
  title: string
  highlight: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12"
    >
      <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
        {number}
        <span className="h-px w-8 bg-[#2563EB]" />
        {label}
      </p>

      <h2 className="text-4xl font-black leading-[1.05] tracking-[-0.06em] md:text-6xl">
        {title}
        <br />
        <span className="text-[#2563EB]">{highlight}</span>
      </h2>
    </motion.div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main className="overflow-hidden bg-[#F8F8F6] text-[#202124] scroll-behavior:smooth">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#F8F8F6]/95 backdrop-blur-lg">
        <div className="mx-auto flex max-w-360 items-center justify-between px-6 py-5 md:px-12 lg:px-20">
          <a href="#home" className="text-2xl font-black tracking-[-0.08em] transition-transform duration-300 hover:scale-105">
            HGP<span className="text-[#2563EB]">.</span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative text-xs font-semibold text-[#777] transition-colors duration-300 hover:text-[#2563EB] after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#2563EB] after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#1D4ED8] lg:inline-flex"
          >
            Let's Talk <ArrowUpRight size={15} />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="flex flex-col border-t border-black/10 bg-[#F8F8F6] px-6 py-4 lg:hidden">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-black/10 py-4 text-sm font-semibold"
              >
                {item.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 rounded-full bg-[#2563EB] py-4 text-center text-sm font-bold text-white"
            >
              Let's Talk
            </a>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="px-6 pb-20 pt-16 md:px-12 md:pt-24 lg:px-20">
        <div className="relative mx-auto max-w-360">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 top-16 h-56 w-56 rounded-full bg-[#2563EB]/[0.07] blur-3xl md:-right-16 md:top-24 md:h-80 md:w-80"
            animate={{ x: [0, 18, 0], y: [0, -22, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-10 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#777]">
                Informatics Graduate · Indonesia
              </p>
            </div>

            <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 38, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[clamp(3.5rem,9vw,8.5rem)] font-black leading-[0.88] tracking-[-0.085em]"
                >
                  Building
                  <br />
                  Intelligent
                  <br />
                  <span className="text-[#2563EB]">Experiences.</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.35 }}
                  className="mt-9 max-w-xl text-base leading-8 text-[#777] md:text-lg"
                >
                  I'm Harry Gideon Parlindungan Pasaribu, an Informatics graduate interested in
                  Artificial Intelligence, Data Science, and building
                  meaningful digital solutions.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.48 }}
                  className="mt-8 flex flex-wrap gap-3"
                >
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-3 rounded-full bg-[#2563EB] px-7 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-[#1D4ED8] hover:shadow-lg hover:shadow-[#2563EB]/25"
                  >
                    Explore My Work <ArrowDown size={17} />
                  </a>

                  <a
                    href="https://github.com/hhharry061003"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 rounded-full border border-black/15 px-7 py-4 text-sm font-bold transition hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    <Code2 size={17} /> GitHub
                  </a>
                </motion.div>
              </div>

              {/* PROFILE PHOTO */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto w-full max-w-95"
              >
                <div className="absolute -right-3 -top-3 h-full w-full rounded-4xl border border-[#2563EB]/30" />

                <div className="relative aspect-4/5 overflow-hidden rounded-4xl bg-linear-to-br from-[#E7EDFC] to-[#C8D5ED]">
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-8xl font-black -tracking-widest text-[#2563EB]/30">
                      HG
                    </span>
                    <span className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#53617A]">
                      Profile Photo
                    </span>
                  </div>

                  <img
  src="/images/profile.jpg"
  alt="Harry Gideon Parlindungan Pasaribu"
  className="absolute inset-0 h-full w-full object-cover object-center"
  onError={(event) => {
    event.currentTarget.style.display = 'none'
  }}
/>

<div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/70 bg-white/90 p-3 shadow-xl backdrop-blur-xl sm:bottom-5 sm:left-5 sm:right-5 sm:p-4">
  <h2 className="text-base font-black leading-tight tracking-tight text-[#202124] sm:text-lg">
    Harry Gideon
    <br />
    Parlindungan Pasaribu
  </h2>

  <div className="my-2 h-px w-full bg-[#202124]/10" />

  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-blue-600 sm:text-[10px]">
    Informatics Graduate
  </p>

  <p className="mt-1.5 text-[11px] font-medium text-[#666] sm:text-xs">
    AI & Data Science
    <span className="mx-1.5 text-blue-600">/</span>
    Software Engineering
  </p>
</div>
                </div>
              </motion.div>
            </div>

            <div className="mt-20 grid grid-cols-2 gap-7 border-y border-black/10 py-9 md:grid-cols-4">
              {[
                ['2026', 'Graduation Year'],
                ['9', 'Certifications'],
                ['4', 'Selected Projects'],
                ['3+', 'Years of Learning'],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="text-3xl font-black tracking-[-0.06em] md:text-4xl">
                    {value}
                  </p>
                  <p className="mt-2 text-xs text-[#888]">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      
{/* ABOUT */}
<section id="about" className="px-6 py-24 md:px-12 lg:px-20 lg:py-32">
  <div className="mx-auto max-w-360">
    <SectionHeading
      number="01"
      label="About Me"
      title="Curiosity drives"
      highlight="what I build."
    />

    <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <p className="text-lg leading-9 text-[#555]">
          I am an Informatics graduate from Telkom University with a
          strong interest in Artificial Intelligence, Data Science,
          and Software Engineering.
        </p>

        <p className="mt-6 text-base leading-8 text-[#777]">
          My experience includes developing web-based applications,
          integrating backend systems, working with databases, and
          exploring AI-powered solutions through academic and
          independent projects.
        </p>

        <p className="mt-6 text-base leading-8 text-[#777]">
          During my internship at PT Telkom Indonesia, I gained
          practical experience in full-stack development and
          contributed to an integrated web application. I enjoy
          solving problems, exploring new technologies, and turning
          ideas into practical solutions.
        </p>
      </div>

      <div className="border-t border-black/10 pt-2">
        {[
          'Artificial Intelligence',
          'Data Science & Analytics',
          'Software Engineering',
          'Full Stack Development',
        ].map((item, index) => (
          <div
            key={item}
            className="flex items-center justify-between border-b border-black/10 py-5"
          >
            <span className="text-sm font-bold md:text-base">
              {item}
            </span>
            <span className="text-xs text-[#999]">
              0{index + 1}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>


{/* SKILLS */}
<section
  id="skills"
  className="bg-[#ECEDEA] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
>
  <div className="mx-auto max-w-360">
    <SectionHeading
      number="02"
      label="Technical Skills"
      title="A toolkit for"
      highlight="building ideas."
    />

    <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <p className="max-w-xl text-sm leading-8 text-[#777]">
        Technologies and tools I have explored and used across
        software development, artificial intelligence, and
        data-related projects.
      </p>

      <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#999]">
        04 Skill Categories
      </span>
    </div>

    <div className="grid gap-4 sm:grid-cols-2">
      {skills.map((skill, index) => {
        const Icon = skill.icon

        return (
          <motion.div
            key={skill.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.07 }}
            whileHover={{ y: -7, scale: 1.015 }}
            className="group rounded-2xl border border-black/10 bg-[#F8F8F6] p-7 transition duration-300 hover:border-[#2563EB]/40 hover:shadow-xl hover:shadow-[#2563EB]/8 md:p-9"
          >
            <div className="mb-8 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E7EDFC] text-[#2563EB] transition group-hover:bg-[#2563EB] group-hover:text-white">
                <Icon size={23} />
              </div>

              <span className="text-xs font-bold text-[#999]">
                0{index + 1}
              </span>
            </div>

            <h3 className="text-xl font-black tracking-tight">
              {skill.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#888]">
              {skill.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {skill.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-black/10 bg-white px-3 py-2 text-xs font-medium text-[#555] transition hover:border-[#2563EB]/40 hover:text-[#2563EB]"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        )
      })}
    </div>
  </div>
</section>


{/* PROJECTS */}
<section
  id="projects"
  className="px-6 py-24 md:px-12 lg:px-20 lg:py-32"
>
  <div className="mx-auto max-w-360">
    <SectionHeading
      number="03"
      label="Selected Projects"
      title="Ideas turned into"
      highlight="digital products."
    />

    <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <p className="max-w-xl text-sm leading-8 text-[#777]">
        A collection of projects showcasing my experience and
        interests in Artificial Intelligence, Data Science,
        and Software Engineering.
      </p>

    </div>

    <div className="grid gap-8 md:grid-cols-2">
      {projects.map((project, index) => {
        const Icon = project.icon

        return (
          <motion.article
            key={project.number}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: (index % 2) * 0.1,
            }}
            className="group overflow-hidden rounded-2xl border border-black/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5"
          >
            {/* PROJECT IMAGE */}
            <div className="relative aspect-16/10 overflow-hidden bg-[#E7EDFC]">
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Icon size={48} className="text-[#2563EB]/40" />
                <span className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#7180A0]">
                  Project Preview
                </span>
              </div>

              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110 group-hover:saturate-110"
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

              <span className="absolute left-5 top-5 rounded-full border border-white/60 bg-white/90 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#2563EB] backdrop-blur">
                {project.category}
              </span>

              <span className="absolute bottom-5 right-5 text-4xl font-black tracking-tighter text-white/80">
                {project.number}
              </span>
            </div>

            {/* PROJECT DETAILS */}
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-black tracking-tight sm:text-3xl">
                  {project.title}
                </h3>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E7EDFC] text-[#2563EB] transition duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                  <Icon size={19} />
                </div>
              </div>

              <p className="mt-4 text-sm leading-7 text-[#777]">
                {project.description}
              </p>

              <div className="mt-7 border-t border-black/10 pt-5">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#999]">
                  Technologies
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-black/10 bg-[#F8F8F6] px-3 py-2 text-[11px] font-semibold text-[#666] transition hover:border-[#2563EB]/40 hover:text-[#2563EB]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        )
      })}
    </div>
  </div>
</section>


{/* EXPERIENCE */}
<section
  id="experience"
  className="bg-[#202124] px-6 py-24 text-white md:px-12 lg:px-20 lg:py-32"
>
  <div className="mx-auto max-w-360">
    <SectionHeading
      number="04"
      label="Professional Experience"
      title="Learning through"
      highlight="real experience."
    />

    <p className="mb-12 max-w-xl text-sm leading-8 text-white/50">
      My professional and academic experiences have helped me
      develop technical skills, collaborate with others, and
      apply knowledge to practical challenges.
    </p>

    <div>
      {experiences.map((experience, index) => (
        <motion.article
          key={experience.role}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="grid gap-8 border-t border-white/15 py-10 md:grid-cols-[0.7fr_1.3fr] md:gap-16 md:py-14"
        >
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-[#7EA5FF]">
              0{index + 1} / {experience.period}
            </p>

            <p className="text-sm leading-7 text-white/50">
              {experience.company}
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-black tracking-tight md:text-3xl">
              {experience.role}
            </h3>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-white/60">
              {experience.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {experience.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-[11px] font-medium text-white/65 transition hover:border-[#7EA5FF]/50 hover:text-[#7EA5FF]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  </div>
</section>


{/* EDUCATION */}
<section
  id="education"
  className="px-6 py-24 md:px-12 lg:px-20 lg:py-32"
>
  <div className="mx-auto max-w-360">
    <SectionHeading
      number="05"
      label="Education"
      title="The foundation of"
      highlight="my journey."
    />

    <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
      <div>
        <p className="max-w-sm text-sm leading-8 text-[#777]">
          My academic journey built the foundation of my knowledge
          in computer science, programming, and technology.
        </p>

        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#2563EB]/5 px-4 py-2">
          <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
          <span className="text-xs font-bold text-[#2563EB]">
            Bachelor's Degree Graduate
          </span>
        </div>
      </div>

      <div>
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-t border-black/10 py-8 md:py-10"
        >
          <div className="mb-6 flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E7EDFC] text-[#2563EB]">
              <GraduationCap size={25} />
            </div>

            <span className="text-xs font-bold tracking-wide text-[#999]">
              2022 — 2026
            </span>
          </div>

          <h3 className="text-2xl font-black tracking-tight md:text-3xl">
            Telkom University
          </h3>

          <p className="mt-3 text-sm font-semibold text-[#2563EB]">
            Bachelor's Degree in Informatics
          </p>

          <p className="mt-5 max-w-xl text-sm leading-8 text-[#777]">
            Studied computer science fundamentals, software
            development, databases, computer networks, and
            information technology.
          </p>

          <span className="mt-6 inline-block rounded-lg bg-[#ECEDEA] px-3 py-2 text-xs font-bold text-[#555]">
            Undergraduate Degree
          </span>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="border-t border-black/10 py-8 md:py-10"
        >
          <div className="mb-6 flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECEDEA] text-[#555]">
              <GraduationCap size={25} />
            </div>

            <span className="text-xs font-bold tracking-wide text-[#999]">
              2019 — 2022
            </span>
          </div>

          <h3 className="text-2xl font-black tracking-tight md:text-3xl">
            SMAS St. Thomas 1 Medan
          </h3>

          <p className="mt-3 text-sm font-semibold text-[#777]">
            Senior High School
          </p>
        </motion.article>
      </div>
    </div>
  </div>
</section>


{/* CERTIFICATIONS */}
<section
  id="certifications"
  className="bg-[#ECEDEA] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
>
  <div className="mx-auto max-w-360">
    <SectionHeading
      number="06"
      label="Certifications"
      title="Continuous learning,"
      highlight="proven progress."
    />

    <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <p className="max-w-xl text-sm leading-8 text-[#777]">
        Professional courses and certifications reflecting my
        commitment to continuous learning in technology, data,
        and software development.
      </p>

      <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#999]">
        {certifications.length} Certifications
      </span>
    </div>

    <div className="grid gap-3 md:grid-cols-2">
      {certifications.map((certificate, index) => (
        <motion.div
          key={certificate}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: index * 0.04 }}
          className="group flex items-center gap-4 rounded-xl border border-black/10 bg-[#F8F8F6] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-lg hover:shadow-black/5 md:p-6"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E7EDFC] text-[#2563EB]">
            <GraduationCap size={21} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#999]">
              CERTIFICATE {String(index + 1).padStart(2, '0')}
            </p>

            <h3 className="mt-1 text-sm font-bold leading-6 text-[#202124] md:text-base">
              {certificate}
            </h3>
          </div>

          <ArrowUpRight
            size={18}
            className="shrink-0 text-[#aaa] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#2563EB]"
          />
        </motion.div>
      ))}
    </div>
  </div>
</section>


{/* CONTACT */}
<section
  id="contact"
  className="bg-[#202124] px-6 py-24 text-white md:px-12 lg:px-20 lg:py-32"
>
  <div className="mx-auto max-w-360">
    <SectionHeading
      number="07"
      label="Get In Touch"
      title="Let's build"
      highlight="something meaningful."
    />

    <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
      <div>
        <p className="max-w-xl text-base leading-8 text-white/55 md:text-lg">
          I'm currently open to opportunities in Artificial
          Intelligence, Data Science, and Software Engineering.
          Feel free to reach out if you would like to discuss
          a project, opportunity, or collaboration.
        </p>

        <a
          href="mailto:your.email@example.com"
          className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#2563EB] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-700"
        >
          <Mail size={18} />
          Send Me an Email
          <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="border-t border-white/15">
        <a
          href="mailto:hhharry061003@gmail.com"
          className="group flex items-center justify-between border-b border-white/15 py-6 transition hover:text-[#7EA5FF]"
        >
          <div>
            <p className="text-xs text-white/40">EMAIL</p>
            <p className="mt-2 text-sm font-semibold">
              hhharry061003@gmail.com
            </p>
          </div>
          <ArrowUpRight size={20} />
        </a>

        <a
          href="https://www.linkedin.com/in/harryyypasrib/"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center justify-between border-b border-white/15 py-6 transition hover:text-[#7EA5FF]"
        >
          <div>
            <p className="text-xs text-white/40">LINKEDIN</p>
            <p className="mt-2 text-sm font-semibold">
              Connect with me
            </p>
          </div>
          <ArrowUpRight size={20} />
        </a>

        <a
          href="https://github.com/hhharry061003"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center justify-between border-b border-white/15 py-6 transition hover:text-[#7EA5FF]"
        >
          <div>
            <p className="text-xs text-white/40">GITHUB</p>
            <p className="mt-2 text-sm font-semibold">
              hhharry061003
            </p>
          </div>
          <ArrowUpRight size={20} />
        </a>
      </div>
    </div>
  </div>
</section>


{/* FOOTER */}
<footer className="bg-[#202124] px-6 pb-8 md:px-12 lg:px-20">
  <div className="mx-auto max-w-360">
    <div className="border-t border-white/15 py-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <a
            href="#home"
            className="text-lg font-black tracking-tight text-white transition hover:text-[#7EA5FF]"
          >
            Harry<span className="text-[#7EA5FF]">.</span>
          </a>

          <p className="mt-2 text-xs text-white/40">
            Informatics Graduate · AI & Data Science · Software Engineering
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-white/50">
          <a href="#about" className="transition hover:text-white">
            About
          </a>
          <a href="#skills" className="transition hover:text-white">
            Skills
          </a>
          <a href="#projects" className="transition hover:text-white">
            Projects
          </a>
          <a href="#experience" className="transition hover:text-white">
            Experience
          </a>
          <a href="#education" className="transition hover:text-white">
            Education
          </a>
          <a href="#certifications" className="transition hover:text-white">
            Certifications
          </a>
          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </div>
      </div>
    </div>

    <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} Harry Gideon Parlindungan Pasaribu.
        All rights reserved.
      </p>

      <a
        href="#home"
        className="inline-flex items-center gap-2 transition hover:text-white"
      >
        Back to top
        <ArrowUpRight size={13} />
      </a>
    </div>
  </div>
</footer>

    </main>
  )
}

export default App
