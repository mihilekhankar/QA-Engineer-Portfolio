import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, Bug,
  CheckCircle2, Code2, Download, ExternalLink, FileCheck2, Github,
  GraduationCap, Linkedin, Mail, MapPin, Menu, Play, Search, ShieldCheck,
  Sparkles, TestTube2, X, XCircle
} from "lucide-react";

const profile = {
  name: "Mihil Ekhankar",
  role: "Software Test Engineer",
  location: "Valsad, Gujarat, India",
  email: "mihilekhankar@gmail.com",
  linkedin: "https://linkedin.com/in/mihilekhankar",
  github: "https://github.com/mihilekhankar"
};

const experience = [
  {
    company: "BosLeo", role: "Software Test Engineer", period: "Feb 2025 — Present", current: true,
    bullets: [
      "Execute end-to-end functional, regression, smoke, and system testing for a healthcare ERP platform.",
      "Validate workflows across Hospital, Clinic, Laboratory, Radiology, Pharmacy, Medical Inventory, and Finance modules.",
      "Develop and maintain Playwright automation using JavaScript and Page Object Model, with reusable components, locator strategies, and assertions.",
      "Automate regression scenarios and perform cross-browser validation; investigate defects and verify fixes with developers."
    ]
  },
  {
    company: "Tech Mahindra", role: "Software Test Engineer", period: "Jul 2022 — Feb 2025",
    bullets: [
      "Tested large-scale web and mobile applications, including Meta products, through functional, regression, smoke, accessibility, and system testing.",
      "Mentored new QA team members and contributed to consistent testing practices and product quality."
    ]
  },
  {
    company: "Teleperformance", role: "Technical Support Specialist", period: "May 2020 — Jul 2022",
    bullets: [
      "Provided technical support for Xiaomi India, troubleshooting software, hardware, and networking issues and assisting customers with issue resolution."
    ]
  }
];

const skillGroups = [
  { title: "Automation testing", icon: Code2, items: ["Playwright", "JavaScript", "Page Object Model", "End-to-End Automation", "Cross-Browser Testing"] },
  { title: "Manual testing", icon: ShieldCheck, items: ["Functional", "Regression", "Smoke", "System", "Accessibility", "API Testing"] },
  { title: "API & tooling", icon: TestTube2, items: ["Postman", "JIRA", "Git", "GitHub"] },
  { title: "Methods & foundations", icon: FileCheck2, items: ["STLC", "SDLC", "Agile Scrum", "Verification & Validation", "C# Fundamentals"] }
];

const projects = [
  {
    number: "01", name: "QAOpsPlaywright", category: "Playwright · UI & API",
    description: "A Playwright practice suite with tagged web and API test commands, page objects, fixtures, network scenarios, upload/download coverage, and Allure reporting dependencies.",
    tags: ["Playwright", "JavaScript", "API", "Fixtures", "Allure"],
    href: "https://github.com/mihilekhankar/QAOpsPlaywright", featured: true
  },
  {
    number: "02", name: "Playwright POM Test Project", category: "Automation framework practice",
    description: "A Playwright project organized around a login page object, test specifications, and a reusable Playwright configuration.",
    tags: ["Playwright", "POM", "JavaScript"],
    href: "https://github.com/mihilekhankar/Playwright_POM_TestProject"
  },
  {
    number: "03", name: "Playwright ToDo Automation", category: "UI automation practice",
    description: "A focused Playwright repository containing a test suite and browser test configuration for a ToDo application workflow.",
    tags: ["Playwright", "UI Testing", "JavaScript"],
    href: "https://github.com/mihilekhankar/Playwright_ToDo_Automation"
  },
  {
    number: "04", name: "Excalibur AI", category: "Additional engineering project",
    description: "A React application powered by Google Gemini AI, showing broader product and frontend development experience.",
    tags: ["React", "JavaScript", "Gemini AI"],
    href: "https://github.com/mihilekhankar/Xcalibur-AI"
  },
  {
    number: "05", name: "Snake Game", category: "JavaScript project",
    description: "A JavaScript implementation of the classic Snake game.",
    tags: ["JavaScript", "Game Logic"],
    href: "https://github.com/mihilekhankar/Snake-js"
  }
];

const cases = [
  { id: "TC-001", title: "Login rejects blank credentials", area: "UI", priority: "High", type: "Functional" },
  { id: "TC-002", title: "Search returns matching tasks", area: "UI", priority: "Medium", type: "Functional" },
  { id: "TC-003", title: "API rejects a missing required field", area: "API", priority: "High", type: "API" },
  { id: "TC-004", title: "Upload validates unsupported file types", area: "UI", priority: "Medium", type: "Negative" },
  { id: "TC-005", title: "Keyboard navigation reaches primary actions", area: "A11y", priority: "Medium", type: "Accessibility" },
  { id: "TC-006", title: "Session remains active after page refresh", area: "UI", priority: "High", type: "Regression" }
];
const outcomes = ["Passed", "Passed", "Passed", "Failed", "Passed", "Passed"];

function SectionHeading({ eyebrow, title, note }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {note && <p>{note}</p>}
  </div>;
}
function Chips({ items }) {
  return <div className="chips">{items.map(item => <span className="chip" key={item}>{item}</span>)}</div>;
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [area, setArea] = useState("All");
  const [query, setQuery] = useState("");
  const [ran, setRan] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll(
      ".section .section-heading, .section .about-grid, .section .timeline, .section .skill-grid, .section .domain, .section .project-grid, .section .more-github, .section .lab, .section .bug-demo, .section .education-list"
    );
    targets.forEach((target) => target.classList.add("reveal"));

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const visibleCases = useMemo(() => cases.filter(item => {
    const areaMatch = area === "All" || item.area === area;
    const q = (item.id + " " + item.title + " " + item.type).toLowerCase();
    return areaMatch && q.includes(query.toLowerCase());
  }), [area, query]);

  const links = [["About", "#about"], ["Experience", "#experience"], ["Skills", "#skills"], ["Projects", "#projects"], ["QA Lab", "#qa-lab"], ["Contact", "#contact"]];

  return <div className="site">
    <header className="header">
      <a href="#home" className="brand"><span>ME<span className="green">.</span></span><small>QUALITY ENGINEERING</small></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
      <nav className={menuOpen ? "nav open" : "nav"}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let's connect <ArrowUpRight size={14}/></a>
      </nav>
    </header>

    <main>
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="status"><i/> SOFTWARE TEST ENGINEER <span/></div>
          <p className="hello">Hello, I'm</p>
          <h1>Mihil <span>Ekhankar</span><b>.</b></h1>
          <h2>Building confidence<br/><em>through quality.</em></h2>
          <p className="hero-text">I work across manual and automation testing to help teams ship dependable web and mobile experiences. Currently focused on Playwright, JavaScript, and thoughtful test design.</p>
          <div className="hero-actions">
            <a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={16}/></a>
            <a className="btn secondary" href="/resume.html" target="_blank" rel="noreferrer">View resume <Download size={15}/></a>
            <a className="btn ghost" href="#contact">Get in touch <ArrowRight size={15}/></a>
          </div>
          <div className="hero-meta">
            <span><MapPin size={14}/> {profile.location}</span><i/>
            <span><BriefcaseBusiness size={14}/> 4+ years in QA</span>
          </div>
        </div>
        <div className="hero-art">
          <div className="ring ring-a"/><div className="ring ring-b"/>
          <div className="portrait">
            <img src="/images/mihil-profile.webp?v=2" alt="Portrait of Mihil Ekhankar" width="600" height="600" fetchPriority="high" decoding="async"/>
            <div className="portrait-label"><small>THE PERSON BEHIND THE TESTS</small><strong>Mihil Ekhankar</strong><span>QA · Automation · Quality</span></div>
          </div>
          <div className="float-card float-top"><span><ShieldCheck size={18}/></span><div><b>Quality first</b><small>Every release, every detail</small></div></div>
          <div className="float-card float-bottom"><span className="mint"><Code2 size={18}/></span><div><b>Playwright + JS</b><small>Automation in practice</small></div></div>
          <div className="hero-count">01 <i>/ 06</i></div>
        </div>
      </section>

      <div className="ticker"><div>{["QUALITY ENGINEERING","PLAYWRIGHT AUTOMATION","MANUAL TESTING","API VALIDATION","CONTINUOUS IMPROVEMENT","QUALITY ENGINEERING","PLAYWRIGHT AUTOMATION","MANUAL TESTING","API VALIDATION"].map((x,i)=><span key={i}>{x}<b>✳</b></span>)}</div></div>

      <section className="wrap section" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME / 01" title={<>Testing with purpose.<br/><i>Thinking beyond the checklist.</i></>}/>
        <div className="about-grid">
          <div><p className="lead">I’m a Software Test Engineer with <strong>4+ years of QA experience</strong> across manual and automation testing of web and mobile applications.</p>
            <p className="body-copy">My work spans functional, regression, smoke, system, accessibility, and API testing. I enjoy understanding how a product is used, finding the edges where it can fail, and building reliable checks that help teams release with confidence.</p>
            <a className="inline-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={14}/></a>
          </div>
          <div className="fact-grid">
            <div className="fact"><strong>04<span>+</span></strong><small>Years of QA experience</small></div>
            <div className="fact"><strong>UI<span>/</span>API</strong><small>Testing perspective</small></div>
            <div className="fact wide"><Sparkles size={19}/><div><b>Quality is a team habit.</b><p>Clear communication, useful feedback, and thoughtful validation make better software.</p></div></div>
          </div>
        </div>
      </section>

      <section className="wrap section" id="experience">
        <SectionHeading eyebrow="CAREER TIMELINE / 02" title={<>Experience built<br/><i>one release at a time.</i></>} note="A journey through quality assurance and technical support."/>
        <div className="timeline">
          {experience.map((job,index)=><article className="job" key={job.company}>
            <div className="job-index">0{index+1}</div>
            <div className="job-content"><div className="job-head"><div><h3>{job.company} {job.current && <span className="current">CURRENT</span>}</h3><p>{job.role}</p></div><time>{job.period}</time></div>
              <ul>{job.bullets.map(item=><li key={item}>{item}</li>)}</ul>
            </div>
          </article>)}
        </div>
      </section>

      <section className="wrap section" id="skills">
        <SectionHeading eyebrow="TOOLKIT / 03" title={<>A practical QA<br/><i>toolkit.</i></>} note="Tools and methods I use to understand, validate, and improve software quality."/>
        <div className="skill-grid">
          {skillGroups.map(group=>{const Icon=group.icon;return <article className="skill" key={group.title}><div className="skill-top"><span><Icon size={19}/></span><small>0{group.items.length}</small></div><h3>{group.title}</h3><Chips items={group.items}/></article>;})}
        </div>
        <div className="domain"><b>DOMAIN EXPOSURE</b><p>Healthcare ERP <i>·</i> Hospital <i>·</i> Clinic <i>·</i> Laboratory <i>·</i> Radiology <i>·</i> Pharmacy <i>·</i> Medical Inventory <i>·</i> Finance</p></div>
      </section>

      <section className="wrap section" id="projects">
        <SectionHeading eyebrow="SELECTED WORK / 04" title={<>Projects that show<br/><i>how I test.</i></>} note="A selection of automation practice and engineering work. Open each repository to explore the code."/>
        <div className="project-grid">
          {projects.map(p=><article key={p.number} className={p.featured ? "project featured" : "project"}>
            <div className="project-top"><span>{p.number}</span><a href={p.href} target="_blank" rel="noreferrer" aria-label={"Open "+p.name+" on GitHub"}><ArrowUpRight size={18}/></a></div>
            <small className="project-category">{p.category}</small><h3>{p.name}</h3><p>{p.description}</p>
            <Chips items={p.tags}/><a className="project-link" href={p.href} target="_blank" rel="noreferrer">View repository <ExternalLink size={13}/></a>
          </article>)}
        </div>
        <div className="more-github"><Github size={18}/><span>More code and practice repositories</span><a href={profile.github} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={14}/></a></div>
      </section>

      <section className="wrap section lab-section" id="qa-lab">
        <div className="lab-title"><SectionHeading eyebrow="INTERACTIVE QA LAB / 05" title={<>Explore a tester's<br/><i>way of thinking.</i></>} note="Filter a sample test suite, inspect coverage, and reveal a simulated execution summary."/><div className="lab-stamp"><TestTube2 size={21}/><span>PLAYGROUND<br/><b>DEMO MODE</b></span></div></div>
        <div className="lab">
          <div className="lab-bar"><div className="traffic"><i/><i/><i/></div><span>qa-lab / sample-test-suite</span><b><i/> INTERACTIVE</b></div>
          <div className="lab-head"><div><small>SUITE OVERVIEW</small><h3>Sample test cases</h3></div><button className="run" onClick={()=>setRan(true)}><Play size={13} fill="currentColor"/> Run sample simulation</button></div>
          <div className="stats"><div><small>TOTAL CASES</small><b>06</b></div><div><small>AREAS</small><b>03</b></div><div><small>PRIORITY HIGH</small><b>03</b></div><div><small>RUN TYPE</small><b className="demo">DEMO</b></div></div>
          {ran && <div className="simulation"><strong><CheckCircle2 size={16}/> Sample simulation complete</strong><small>Illustrative result · not a live test run</small><div className="sim-count"><b>05 passed</b><b>01 failed</b><span>06 total</span></div><div className="sim-bar"><i/><i/></div></div>}
          <div className="filters"><div className="filter-tabs">{["All","UI","API","A11y"].map(x=><button key={x} onClick={()=>setArea(x)} className={area===x?"active":""}>{x}</button>)}</div><label className="search"><Search size={14}/><input placeholder="Search test cases..." value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
          <div className="table-scroll"><table><thead><tr><th>TEST CASE</th><th>AREA</th><th>TYPE</th><th>PRIORITY</th><th>RESULT</th></tr></thead><tbody>
            {visibleCases.map(item=>{const index=cases.findIndex(c=>c.id===item.id);const outcome=ran?outcomes[index]:"Not run";return <tr key={item.id}><td><small>{item.id}</small><b>{item.title}</b></td><td><span className="area-chip">{item.area}</span></td><td>{item.type}</td><td className={item.priority==="High"?"priority high":"priority"}>{item.priority}</td><td><span className={"result "+(outcome==="Passed"?"pass":outcome==="Failed"?"fail":"idle")}>{outcome==="Passed"?<CheckCircle2 size={12}/>:outcome==="Failed"?<XCircle size={12}/>:<i/>}{outcome}</span></td></tr>;})}
            {!visibleCases.length && <tr><td colSpan="5" className="empty">No matching test cases. Try another search or filter.</td></tr>}
          </tbody></table></div>
          <div className="lab-note"><span><i/> SAMPLE DATA</span><p>This is a front-end demonstration. Sample outcomes are illustrative and are not connected to a live application, CI pipeline, or real test execution.</p></div>
        </div>
        <div className="bug-demo"><div><span className="eyebrow">DEFECT THINKING</span><h3>Good testing is more than a green check.</h3><p>A useful defect report makes the issue reproducible and gives the team enough context to investigate it.</p></div>
          <div className="bug-card"><div className="bug-top"><span><Bug size={14}/> DEMO-BUG-001</span><b>MAJOR · EXAMPLE</b></div><h4>Required field validation is missing</h4><div className="bug-row"><small>EXPECTED</small><p>Form should prevent submission and explain which required field is missing.</p></div><div className="bug-row"><small>OBSERVED</small><p>In this illustrative example, the form proceeds without the required value.</p></div><div className="bug-foot"><span>STATUS <b>Example only</b></span><span>TYPE <b>Functional</b></span></div></div>
        </div>
      </section>

      <section className="wrap section education">
        <div><span className="eyebrow">LEARNING & CREDENTIALS / 06</span><h2>Grounded in fundamentals.<br/><i>Growing through practice.</i></h2></div>
        <div className="education-list">
          <div><span><Award size={18}/></span><section><b>Playwright Automation Testing from Scratch & Framework</b><p>Course Completion Certificate</p></section><small>CERTIFIED</small></div>
          <div><span><GraduationCap size={18}/></span><section><b>Bachelor of Computer Science</b><p>Mahatma Gandhi Institute of Technical Education and Research Center · 2015–2019</p></section></div>
          <div><span><GraduationCap size={18}/></span><section><b>Higher Secondary Certificate</b><p>Bai Avabai High School · 2013–2015</p></section></div>
        </div>
      </section>

      <section className="contact" id="contact"><div className="wrap contact-inner">
        <div><span className="eyebrow">HAVE A QUALITY CHALLENGE?</span><h2>Let's make software<br/><i>work better.</i></h2><p>Open to conversations about Software Testing and QA Automation opportunities.</p></div>
        <div className="contact-links"><a className="btn primary" href={"mailto:"+profile.email+"?subject=QA%20Engineering%20Opportunity"}><Mail size={15}/> Email me <ArrowUpRight size={14}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={13}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={13}/></a></div>
      </div></section>
    </main>
    <footer className="wrap footer"><a href="#home">ME<span>.</span></a><p>Designed with curiosity. Built with quality.</p><small>© {new Date().getFullYear()} Mihil Ekhankar</small></footer>
  </div>;
}
export default App;
