import "./App.css";

const skills = [
  "RHEL 8/9/10",
  "Windows Server",
  "Oracle 19c / 21c",
  "Ansible",
  "AWX",
  "Terraform",
  "Azure DevOps",
  "VMware vSphere",
  "Azure",
  "AWS",
  "Docker",
  "Kubernetes",
  "OpenShift",
  "Python",
  "Active Directory",
  "CI/CD",
];

const projects = [
  {
    number: "01",
    title: "Infrastructure Provisioning",
    tools: "TERRAFORM · VMWARE · AZURE DEVOPS",
    description:
      "Automated server provisioning and post-build workflows, with validation checks built into the process.",
  },
  {
    number: "02",
    title: "Ansible Operations",
    tools: "ANSIBLE · AWX · LINUX",
    description:
      "Standardized patching and baseline checks with playbooks, dynamic inventory, and repeatable AWX jobs.",
  },
  {
    number: "03",
    title: "Maintenance Workflows",
    tools: "AUTOMATION · OPERATIONS",
    description:
      "Designed pre- and post-change validation workflows for maintenance activities across services.",
  },
];

function App() {
  return (
    <main className="portfolio">
      <header className="nav">
        <a className="brand" href="#home" aria-label="Shiranjeevi home">
          S<span>.</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
        </nav>

        <a className="nav-cta" href="#contact">
          Get in touch <span aria-hidden="true">↗</span>
        </a>
      </header>

      <div className="page-track">
        <section className="page hero" id="home" aria-label="Introduction">
          <div className="hero-glow" />
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />

          <div className="hero-topline">
            <span>INFRASTRUCTURE AUTOMATION ENGINEER</span>
            <span>COIMBATORE, INDIA</span>
          </div>

          <div className="hero-content">
            <p className="eyebrow">LINUX · CLOUD · AUTOMATION</p>
            <h1>
              SHIRANJEEVI
              <br />
              <span>BUILDS</span>
              <br />
              SYSTEMS.
            </h1>
            <p className="hero-copy">
              I automate infrastructure and support reliable production
              environments—one thoughtful workflow at a time.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#work">
                Explore my work <span aria-hidden="true">↘</span>
              </a>
              <a className="text-link" href="mailto:shiranjeevihere@gmail.com">
                Let’s talk ↗
              </a>
            </div>
          </div>

          <div className="hero-card" aria-label="Current focus: cloud and DevOps">
            <span className="card-label">CURRENT FOCUS</span>
            <strong>Cloud &amp;<br />DevOps</strong>
            <span className="card-shape" aria-hidden="true">✳</span>
            <span className="card-bottom">AUTOMATION / OPERATIONS</span>
          </div>

          <div className="hero-footer">
            <span>ENTERPRISE INFRASTRUCTURE · AUTOMATION</span>
            <a href="#about">SCROLL / SWIPE TO EXPLORE ↓</a>
          </div>
        </section>

        <section className="page about" id="about">
          <p className="eyebrow">01 / ABOUT</p>
          <div className="about-content">
            <h2>
              Making complex infrastructure feel <em>effortless.</em>
            </h2>
            <p>
              I’m an Infrastructure Automation Engineer at Tata Consultancy
              Services, working across Linux, Windows, Oracle, and enterprise
              banking environments.
            </p>
            <p>
              My work includes L3 production support, automation with Ansible
              and AWX, Terraform workflows, Azure DevOps pipelines, patching,
              compliance remediation, and OpenShift application support.
            </p>
            <a className="inline-link" href="mailto:shiranjeevihere@gmail.com">
              CONTACT ME ↗
            </a>
          </div>
          <span className="page-index">01 — 06</span>
        </section>

        <section className="page work" id="work">
          <div className="section-heading">
            <p className="eyebrow">02 / SELECTED WORK</p>
            <span>Automation in practice</span>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.number} / CASE STUDY</span>
                  <span className="project-arrow" aria-hidden="true">↗</span>
                </div>
                <div className="project-art" aria-hidden="true">
                  <div className="art-ring" />
                  <span className="art-symbol">
                    {project.number === "02" ? "⌘" : "✳"}
                  </span>
                  <span className="art-caption">SYSTEMS / AUTOMATED</span>
                </div>
                <p className="project-type">{project.tools}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </article>
            ))}
          </div>

          <p className="work-note">
            Project summaries are intentionally general. I don’t publish
            confidential client details or internal infrastructure information.
          </p>
          <span className="page-index">02 — 06</span>
        </section>

        <section className="page skills" id="skills">
          <p className="eyebrow">03 / TOOLKIT</p>
          <div className="skills-layout">
            <h2>
              Tools for<br /><em>better operations.</em>
            </h2>
            <div className="skill-list">
              {skills.map((skill) => (
                <span className="skill-pill" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
          <span className="page-index">03 — 06</span>
        </section>

        <section className="page experience" id="experience">
          <p className="eyebrow">04 / EXPERIENCE</p>

          <article className="experience-row">
            <div>
              <p className="experience-date">JUN 2024 — PRESENT</p>
              <h2>Tata Consultancy Services</h2>
              <p className="experience-role">
                Infrastructure Automation &amp; Application Support Engineer
              </p>
            </div>
            <p className="experience-detail">
              L3 support for Linux, Oracle, and Windows infrastructure;
              automation with Ansible, AWX, Terraform, and Azure DevOps; patching,
              compliance remediation, incident resolution, and OpenShift
              application support.
            </p>
          </article>

          <article className="experience-row">
            <div>
              <p className="experience-date">INTERNSHIP</p>
              <h2>Keysight Technologies</h2>
              <p className="experience-role">Python Scripting R&amp;D Intern</p>
            </div>
            <p className="experience-detail">
              Gained experience in Python programming, scripting, testing, and
              validation tasks in a research and development environment.
            </p>
          </article>

          <div className="education">
            <span className="experience-date">EDUCATION</span>
            <p>
              <strong>B.E. Electronics and Communication Engineering</strong>
              <br />
              Coimbatore Institute of Technology · 2023 · CGPA 9.0
            </p>
          </div>

          <span className="page-index">04 — 06</span>
        </section>

        <section className="page contact" id="contact">
          <p className="eyebrow">05 / CONTACT</p>
          <div className="contact-content">
            <p className="eyebrow">OPEN TO A CONVERSATION</p>
            <h2>
              Let’s build<br />
              <em>something reliable.</em>
            </h2>
            <a
              className="button button-light"
              href="mailto:shiranjeevihere@gmail.com"
            >
              Email Shiranjeevi <span aria-hidden="true">↗</span>
            </a>
            <a className="email-link" href="mailto:shiranjeevihere@gmail.com">
              shiranjeevihere@gmail.com
            </a>
          </div>
          <footer className="contact-footer">
            <span>COIMBATORE, INDIA</span>
            <span>© SHIRANJEEVI</span>
          </footer>
          <span className="page-index">05 — 06</span>
        </section>
      </div>
    </main>
  );
}

export default App;
