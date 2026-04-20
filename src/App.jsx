import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import resumeFile from "./assets/adipi_manojkumar_resume.pdf";
import {
  Menu,
  X,
  Mail,
  ExternalLink,
  GraduationCap,
  UserRound,
  FolderKanban,
  ChevronRight,
  Briefcase,
  Code2,
  Cloud,
  Database,
  Download,
  ArrowUpRight,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
// Put your files in src/assets with these names
import profileImage from "./assets/profile.png";
import storageAppImage from "./assets/storageapp.png";

const navItems = [
  { id: "home", label: "HOME" },
  { id: "projects", label: "PROJECTS" },
  { id: "education", label: "EDUCATION" },
  { id: "about", label: "ABOUT" },
];

const rotatingRoles = [
  "Full-Stack Web Developer",
  "Software Engineer",
  "MERN Stack Developer",
  "Cloud-Focused Developer",
];

const highlights = [
  {
    icon: Code2,
    title: "Frontend to Backend",
    description:
      "Build complete applications with clean UI, practical APIs, secure authentication, and structured project architecture.",
  },
  {
    icon: Cloud,
    title: "Cloud Deployment",
    description:
      "Deploy production-style projects using AWS services like EC2, S3, CloudFront, and Lambda.",
  },
  {
    icon: Database,
    title: "Real Project Thinking",
    description:
      "Focus on actual delivery, deployment workflows, performance improvements, and product-style implementation.",
  },
];

const skills = [
  "React.js",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Redis",
  "AWS EC2",
  "AWS S3",
  "AWS Lambda",
  "CloudFront",
  "Cloudflare",
  "CI/CD",
  "GitHub Actions",
  "Authentication",
  "REST APIs",
  "Razorpay",
];

const projects = [
  {
    title: "Storage App",
    category: "Featured Project",
    image: storageAppImage,
    description:
      "A full-stack storage platform focused on secure file management, cloud delivery, authentication, and deployment automation.",
    bullets: [
      "Built upload, folder creation, rename, delete, and secure file access workflows.",
      "Used AWS EC2 for backend hosting, S3 for storage, and CloudFront for faster frontend delivery.",
      "Implemented session handling, deployment automation, and production-style cloud architecture.",
      "Integrated secure authentication flows and backend logic for practical real-world usage.",
    ],
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "AWS",
      "CloudFront",
    ],
    live: "https://storageapp.adipi.in/",
    code: "#",
  },
  {
    title: "focus-today",
    category: "Current Focus",
    image: null,
    description:
      "Replace this card with your second project details, screenshot, links, features, and measurable impact.",
    bullets: [
      "Full-stack application development",
      "AWS cloud deployment",
      "CI/CD and automation",
      "Authentication and security",
      "Performance optimization",
      "Real-world software engineering growth",
    ],
    tech: ["React", "Node.js", "Project Details"],
    live: "#",
    code: "https://github.com/adipiboby/focus-today",
  },
];

const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    institution: "Study World College of Engineering, Coimbatore",
    period: "Grade: 7.7",
    description:
      "Built my core engineering foundation in computer science and strengthened my interest in software development, problem solving, and real-world technology projects.",
  },
  {
    degree: "Intermediate",
    institution: "Sri Chaitanya Intermediate College",
    period: "Grade: 8.5",
    description:
      "Developed academic discipline and analytical thinking during intermediate studies, which later supported my technical learning journey.",
  },
  {
    degree: "School",
    institution: "Sri Chaitanya School",
    period: "Grade: 8.88",
    description:
      "Built a strong early academic base and interest in learning, which became the starting point of my long-term education journey.",
  },
];

function AnimatedBackground() {
  const shapes = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        id: i,
        size: 120 + (i % 3) * 70,
        left: `${6 + i * 10}%`,
        top: `${8 + (i % 4) * 18}%`,
        duration: 12 + i,
        delay: i * 0.3,
      })),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.20),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(14,165,233,0.16),_transparent_22%),radial-gradient(circle_at_bottom_left,_rgba(99,102,241,0.12),_transparent_24%)]" />

      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute rounded-full bg-white/10 blur-3xl"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.left,
            top: shape.top,
          }}
          animate={{
            y: [0, -24, 12, 0],
            x: [0, 12, -10, 0],
            scale: [1, 1.08, 0.95, 1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: shape.delay,
          }}
        />
      ))}

      <motion.div
        className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"
        animate={{ y: [0, 30, 0], x: [0, -24, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"
        animate={{ y: [0, -22, 0], x: [0, 18, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
  icon: Icon,
  dark = false,
}) {
  return (
    <div className="max-w-3xl">
      <div
        className={[
          "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.22em]",
          dark
            ? "border-white/10 bg-white/5 text-slate-200"
            : "border-slate-200 bg-white text-slate-600",
        ].join(" ")}
      >
        <Icon className="h-4 w-4" />
        {eyebrow}
      </div>

      <h2
        className={[
          "mt-5 text-3xl font-bold tracking-tight sm:text-4xl",
          dark ? "text-white" : "text-slate-950",
        ].join(" ")}
      >
        {title}
      </h2>

      <p
        className={[
          "mt-4 text-base leading-8",
          dark ? "text-slate-300" : "text-slate-600",
        ].join(" ")}
      >
        {description}
      </p>
    </div>
  );
}

function PrimaryButton({ href, children, icon: Icon, secondary = false }) {
  return (
    <a
      href={href}
      className={[
        "inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition-all duration-200",
        secondary
          ? "border border-white/15 bg-white/5 text-white hover:bg-white/10"
          : "bg-white text-slate-950 hover:bg-slate-100",
      ].join(" ")}
    >
      {Icon ? <Icon className="h-4 w-4" /> : null}
      {children}
    </a>
  );
}

function ProjectCard({ project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-sm"
    >
      <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
        <div className="relative flex min-h-[320px] items-center justify-center border-b border-slate-200 bg-slate-100 p-4 lg:border-b-0 lg:border-r">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="max-h-[520px] w-full rounded-2xl object-contain"
            />
          ) : (
            <div className="flex h-full min-h-[280px] items-center justify-center bg-[linear-gradient(135deg,#0f172a,#1e293b,#0f172a)] text-white">
              <div className="text-center px-6">
                <FolderKanban className="mx-auto h-12 w-12 text-slate-300" />
                <p className="mt-4 text-xl font-semibold">
                  Add your second project screenshot
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Replace this with your second project image and details.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            {project.category}
          </span>

          <h3 className="mt-4 text-2xl font-bold text-slate-950">
            {project.title}
          </h3>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            {project.description}
          </p>

          <ul className="mt-6 space-y-3">
            {project.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-slate-900" />
                <span className="text-sm leading-7 text-slate-700">
                  {bullet}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.live}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
            <a
              href={project.code}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <FaGithub className="h-4 w-4" />
              Source Code
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
    }, 2300);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-lg font-bold tracking-tight">Manoj</p>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Professional Portfolio
            </p>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm font-semibold tracking-[0.18em] text-slate-300 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Mail className="h-4 w-4" />
              Contact
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-white/10 md:hidden"
            >
              <div className="px-4 py-4">
                <div className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      className="text-sm font-semibold tracking-[0.18em] text-slate-200"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden">
          <AnimatedBackground />

          <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-blue-200">
                <Briefcase className="h-4 w-4" />
                Open to full-stack opportunities
              </div>

              <h1 className="mt-7 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.04]">
                Software Engineer focused on building secure, scalable, and
                cloud-powered full-stack applications.
              </h1>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="text-lg text-slate-300">I am</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingRoles[roleIndex]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-lg font-semibold text-blue-300"
                  >
                    {rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                Full-Stack Developer with hands-on experience building secure,
                cloud-based web applications using React.js, Node.js, MongoDB,
                Redis, and AWS. Focused on creating scalable products with
                strong authentication, storage workflows, and deployment
                automation.{" "}
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <PrimaryButton href="#projects" icon={ChevronRight}>
                  View Projects
                </PrimaryButton>
                <PrimaryButton href="#about" icon={UserRound} secondary>
                  About Me
                </PrimaryButton>
                <PrimaryButton href="#contact" icon={Mail} secondary>
                  Hire Me
                </PrimaryButton>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[26px] border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <p className="text-sm text-slate-300">Experience</p>
                  <p className="mt-2 text-2xl font-bold text-white">2 Years</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Hands-on project building
                  </p>
                </div>
                <div className="rounded-[26px] border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <p className="text-sm text-slate-300">Specialization</p>
                  <p className="mt-2 text-2xl font-bold text-white">
                    MERN + AWS
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Practical full-stack systems
                  </p>
                </div>
                <div className="rounded-[26px] border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <p className="text-sm text-slate-300">Focus</p>
                  <p className="mt-2 text-2xl font-bold text-white">CI/CD</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Automation and deployment
                  </p>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mx-auto w-full max-w-md"
            >
              <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur">
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),transparent)]" />
                <img
                  src={profileImage}
                  alt="Boby"
                  className="relative z-10 h-full w-full rounded-[28px] object-cover"
                />
              </div>

              <div className="mt-5 rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-white/10 p-3">
                    <UserRound className="h-5 w-5 text-blue-300" />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-white">
                      Adipi Manojkumar
                    </p>
                    <p className="mt-1 text-sm font-semibold uppercase tracking-[0.18em] text-blue-300">
                      Full-Stack Developer
                    </p>
                    <p className="mt-3 text-sm text-slate-300">
                      Guntur, Andhra Pradesh, India
                    </p>
                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      Open to full-stack developer opportunities
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="projects" className="bg-slate-50 py-20 text-slate-900">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="PROJECTS"
              title="Professional project showcase"
              description="I added your storage app screenshot as the first project and kept a second project card ready for you to update later."
              icon={FolderKanban}
            />

            <div className="mt-10 grid gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="bg-white py-20 text-slate-900">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="EDUCATION"
              title="Academic background section"
              description="My academic background built the foundation for my technical growth, problem-solving ability, and journey into full-stack development."
              icon={GraduationCap}
            />

            <div className="mt-10 grid gap-6">
              {education.map((item) => (
                <div
                  key={item.degree}
                  className="rounded-[30px] border border-slate-200 bg-slate-50 p-8 shadow-sm"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-950">
                        {item.degree}
                      </h3>
                      <p className="mt-2 text-base font-medium text-slate-600">
                        {item.institution}
                      </p>
                    </div>
                    <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-slate-950 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="ABOUT"
              title="About, strengths, and technical direction"
              description="I am a full-stack web developer with 2 years of hands-on experience building and deploying real-world applications independently. My work focuses on React, Node.js, Express, MongoDB, Redis, and AWS, with practical experience in authentication, file storage systems, cloud deployment, and CI/CD workflows. I enjoy building product-style applications that are secure, scalable, and performance-focused, and I am looking for opportunities where I can contribute as a software engineer while continuing to grow in full-stack and cloud development."
              icon={UserRound}
              dark
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="rounded-[30px] border border-white/10 bg-white/5 p-7 text-white backdrop-blur">
                <h3 className="text-2xl font-bold">Professional Summary</h3>
                <p className="mt-4 text-sm leading-8 text-slate-300">
                  Full-Stack Development Building complete applications from
                  frontend UI to backend APIs and database integration. Cloud &
                  Deployment Deploying applications using AWS EC2, S3,
                  CloudFront, Lambda, and Cloudflare. CI/CD & Performance
                  Creating deployment automation, improving delivery speed, and
                  building production-style workflows.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur"
                    >
                      <div className="inline-flex rounded-2xl bg-white/10 p-3 text-blue-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 text-xl font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-slate-50 py-20 text-slate-900">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[34px] bg-slate-900 px-6 py-10 text-white shadow-2xl sm:px-8 lg:px-10">
              <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.22em] text-slate-200">
                    <Mail className="h-4 w-4" />
                    CONTACT
                  </div>
                  <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                    Let’s build something strong together.
                  </h2>
                  I’m actively seeking full-stack developer opportunities where
                  I can contribute, grow, and build real-world products. You can
                  reach me through email, GitHub, LinkedIn, or download my
                  resume for more details about my experience and projects.
                </div>

                <div className="grid gap-3">
                  <a
                    href="mailto:adipimanojkumar@gmail.com"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <span className="flex items-center gap-3">
                      <Mail className="h-4 w-4" /> Email
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-300" />
                  </a>
                  <a
                    href="https://github.com/adipiboby"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <span className="flex items-center gap-3">
                      <FaGithub className="h-4 w-4" /> GitHub
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-300" />
                  </a>
                  <a
                    href="https://https://www.linkedin.com/in/adipi-manojkumar-078856356/"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <span className="flex items-center gap-3">
                      <FaLinkedin className="h-4 w-4" /> LinkedIn
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-300" />
                  </a>

                  <a
                    href={resumeFile}
                    download="Adipi_Manojkumar_Resume.pdf"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <span className="flex items-center gap-3">
                      <Download className="h-4 w-4" /> Resume
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-300" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
