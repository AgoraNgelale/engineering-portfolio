import React from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter,Link,NavLink,Routes,Route,useParams} from 'react-router-dom';
import './style.css';
const projects=[
{slug:'automated-gas-sampling',name:'Automated Gas Sampling System',tag:'PLC / HMI / Siemens',desc:'Industrial automation and guided process control using Siemens PLCs and HMI interfaces.',overview:'Developed control logic and operator interfaces for a laboratory automated gas sampling system during my work at Oak Ridge National Laboratory.',challenge:'Coordinate valves, pumps, pressure conditions, and process transitions while giving operators clear feedback and safe manual controls.',approach:['Implemented sequenced process steps for vacuum clearance, HF removal, sample mixing, transfer to mass spectrometry, and cleanup.','Built guided and manual HMI modes, reusable faceplates, and status indicators.','Used permissives, interlocks, timers, and abort/reset behavior to manage equipment states.'],tools:['Siemens S7-1200 / S7-1500','TIA Portal','Simatic HMI','PLC Ladder Logic'],outcome:'Created and tested PLC/HMI functionality for a laboratory automation workflow; integration and troubleshooting were part of the work.'},
{
  slug:'stock-market-analyzer',
  name:'Historical Stock Market Analyzer',
  tag:'Python / Apache Spark / Data Visualization',
  desc:'A PySpark pipeline and interactive dashboard for exploring historical U.S. stock and ETF performance.',
  overview:'MarketScope is a UCR CS179 team project that uses Apache Spark to turn historical U.S. stock and ETF trading records into ticker-level performance summaries. I worked on the PySpark performance analysis, built the entire MarketScope frontend, and integrated it with the Spark pipeline’s exported results.',
  challenge:'Process millions of daily trading records across thousands of source files and summarize each ticker over its available trading history.',
  approach:[
    'Inspected the source files and prepared a smaller development sample. The Spark loader uses a typed schema and reads the stock and ETF directories once to avoid duplicate inputs.',
    'Grouped records by ticker and asset type with PySpark to calculate price change from the first to last observed close, price ranges, average daily volume, and trading record counts.',
    'Built the entire dashboard frontend, including ticker search, asset filters, rankings, side-by-side comparison for up to four tickers, and filtered CSV downloads.',
    'Integrated the frontend with the PySpark pipeline by loading the generated CSV summaries into the dashboard and packaging them with the site for GitHub Pages.'
  ],
  tools:['Python','PySpark','CSV / Parquet','HTML','CSS','JavaScript','GitHub Pages'],
  outcome:'The project documented a loader validation of 17.45 million input records. The dashboard displays precomputed historical results, with returns measured over each ticker’s observed date range.',
  repository:'https://github.com/AgoraNgelale/CS179-Project',
  demo:'https://agorangelale.github.io/CS179-Project/'
},
{
  slug:'rbooks',
  name:'Rbooks',
  tag:'JavaScript / PDF.js / GitHub Pages',
  desc:'A personal digital library with a responsive PDF reader, bookmarks, and per-book reading progress.',
  overview:'I built Rbooks as a browser-based library for public-domain books, including Alice’s Adventures in Wonderland and The Wonderful Wizard of Oz.',
  challenge:'Make illustrated PDFs comfortable to read on desktop and mobile while letting readers pick up where they left off.',
  approach:[
    'Built a responsive library that features the most recently opened book and shows its reading progress.',
    'Integrated PDF.js to render nearby pages as readers navigate by swipe, keyboard, or page number, with zoom and fullscreen controls.',
    'Stored bookmarks, reading position, and appearance preferences in the browser. Built three visual themes with light and dark modes.'
  ],
  tools:['HTML','CSS','JavaScript','PDF.js','Web Storage','GitHub Actions','GitHub Pages'],
  outcome:'Published a working library on GitHub Pages with two books and independent reading progress and bookmarks for each.',
  repository:'https://github.com/AgoraNgelale/Rbooks',
  demo:'https://agorangelale.github.io/Rbooks/'
},
{slug:'agorapedia',name:'AgoraPedia',tag:'React / Redux / Material UI',desc:'A React web application built with reusable components, client-side routing, and state-management tooling.',overview:'AgoraPedia is a web application project developed with React. Its codebase uses React Router, Redux Toolkit, Material UI, and form and file-upload libraries.',challenge:'Build and organize an interactive web application with consistent UI components, navigation, and manageable application state.',approach:['Structured the frontend as a React application with reusable UI components.','Included React Router for client-side navigation and Redux Toolkit for application state management.','Integrated Material UI for interface components, with Formik, Yup, and React Dropzone available for forms, validation, and uploads.'],tools:['React','JavaScript','Redux Toolkit','React Router','Material UI','Formik / Yup'],outcome:'The GitHub repository contains the application source and frontend dependency configuration. Specific production features and deployment status have not yet been verified.',repository:'https://github.com/AgoraNgelale/AgoraPedia',demo:'https://agorangelale.github.io/AgoraPedia/'},
{slug:'embedded-systems',name:'Embedded Systems Projects',tag:'C++ / Arduino / Sensors',desc:'Microcontroller projects involving motion sensing, temperature monitoring, and hardware-software integration.',overview:'A collection of hands-on Arduino projects focused on writing embedded C++ that responds to physical sensor inputs.',challenge:'Connect microcontroller software to real-world inputs and validate reliable behavior across different sensor-driven tasks.',approach:['Motion-Activated Light System: Built an Arduino Uno lighting system using a PIR motion sensor and hardware interrupts for responsive event handling; tested sensor and software interactions.','Temperature Monitoring System: Developed real-time temperature sensing and output on Arduino Uno, calibrated readings, and checked accuracy through repeated tests.'],tools:['Embedded C++','Arduino Uno','PIR Motion Sensors','Hardware Interrupts','Temperature Sensors','Testing & Calibration'],outcome:'Built and tested two embedded systems demonstrating sensor integration, interrupt-driven behavior, and validation of physical I/O.'},
{slug:'software-testing-analysis',name:'Software Testing & Program Analysis',tag:'Python / CFG / Testing',desc:'Control-flow graph analysis and automated coverage testing.',overview:'Built Python tooling for program control-flow analysis and automated test-coverage checks as part of software testing coursework.',challenge:'Produce program representations and coverage results that match expected behavior across many test inputs.',approach:['Used py2cfg to inspect control-flow nodes, edges, and branch exit cases.','Implemented and debugged coverage-related program output.','Validated the tools against supplied automated test suites and configured GitHub Actions workflows.'],tools:['Python','py2cfg','Control-Flow Graphs','GitHub Actions'],outcome:'Reported passing local test suites, including 1,000 of 1,000 program-input coverage tests.'}
];
const asset = import.meta.env.BASE_URL;
const selectedSlugs = ['rbooks', 'stock-market-analyzer', 'automated-gas-sampling'];
const illustrations = {
  rbooks: 'https://agorangelale.github.io/Rbooks/public/books/white-rabbit.webp',
  'stock-market-analyzer': asset + 'images/stocks/stock%20analyzer.png',
  'automated-gas-sampling': asset + 'images/gas-sampling/schematic.png',
  agorapedia: asset + 'images/AgoraPedia/AgoraPedia%20img%201.png',
  'embedded-systems': asset + 'images/Arduino/embedded-systems-arduino.jpg'
};

function Header() {
  return <header className="header">
    <Link to="/" className="brand">Agora Ngelale</Link>
    <nav aria-label="Main navigation">
      {[['/', 'Home'], ['/projects', 'Projects'], ['/experience', 'Experience'], ['/about', 'About'], ['/contact', 'Contact']].map(([url, label]) =>
        <NavLink key={url} to={url} end={url === '/'}>{label}</NavLink>
      )}
    </nav>
  </header>;
}

function Footer() {
  return <footer>© {new Date().getFullYear()} Agora Ngelale <span>Software · Controls · Automation</span></footer>;
}

function ProjectCards({items = projects}) {
  return <ol className="archive-index">
    {items.map((project, index) => <li key={project.slug}>
      <Link to={'/projects/' + project.slug} className="archive-row">
        <span className="archive-id" aria-hidden="true">PRJ-{String(index + 1).padStart(3, '0')}</span>
        <h3>{project.slug === 'stock-market-analyzer' ? 'MarketScope' : project.slug === 'automated-gas-sampling' ? 'Automated Gas Sampling' : project.name}</h3>
        {illustrations[project.slug] && <img className="archive-thumbnail" src={illustrations[project.slug]} alt="" loading="lazy"/>}
        <span className="archive-arrow" aria-hidden="true">→</span>
      </Link>
    </li>)}
  </ol>;
}

function Home() {
  const selected = selectedSlugs.map(slug => projects.find(project => project.slug === slug));
  return <div className="archive-home">
    <section className="archive-hero" aria-labelledby="archive-name">
      <div className="archive-copy">
        <h1 id="archive-name">Agora<br/>Ngelale</h1>
        <p>Software · Controls · Automation</p>
        <Link className="button primary" to="/projects">View projects <span aria-hidden="true">→</span></Link>
      </div>
      <figure className="archive-figure" aria-hidden="true">
        <img src={asset + 'images/signal-transmitter.webp'} alt=""/>
        <span className="figure-number">FIG. 01</span>
        <span className="figure-part">PT-101</span>
      </figure>
    </section>
    <section className="archive-work" aria-labelledby="selected-work">
      <div className="archive-section-title">
        <h2 id="selected-work">Selected work</h2>
        <span className="archive-target" aria-hidden="true"/>
      </div>
      <ProjectCards items={selected}/>
    </section>
  </div>;
}

function Page({label,title,children}){return <section className="inner"><div className="eyebrow">{label}</div><h1>{title}<span className="cyan">.</span></h1>{children}</section>}
function Projects(){return <Page label="01 / PROJECTS" title="Selected work"><p className="lead">A collection of software, automation, and data projects. Select a project to explore its background, technical approach, tools, and results.</p><ProjectCards/></Page>}
function ProjectDetail(){const {slug}=useParams();const p=projects.find(project=>project.slug===slug);if(!p)return <Page label="PROJECTS" title="Project not found"><Link className="text-link" to="/projects">← Back to projects</Link></Page>;return <Page label={"PROJECT / "+p.tag} title={p.name}><div className="case-study"><Link className="text-link" to="/projects">← All projects</Link><p className="lead">{p.overview}</p><div className="case-section"><div className="eyebrow">01 / THE CHALLENGE</div><h2>Problem & context</h2><p>{p.challenge}</p></div><div className="case-section"><div className="eyebrow">02 / THE APPROACH</div><h2>What I worked on</h2><ul>{p.approach.map(item=><li key={item}>{item}</li>)}</ul></div><div className="case-section"><div className="eyebrow">03 / TECHNOLOGIES</div><h2>Tools & technologies</h2><div className="tags">{p.tools.map(tool=><span key={tool}>{tool}</span>)}</div></div><div className="case-section"><div className="eyebrow">04 / STATUS & RESULTS</div><h2>Outcome</h2><p>{p.outcome}</p></div>{p.demo&&<p><a className="button primary" href={p.demo} target="_blank" rel="noopener noreferrer">Launch live demo ↗</a></p>}{p.repository&&<p><a className="text-link" href={p.repository} target="_blank" rel="noopener noreferrer">View source on GitHub ↗</a></p>}<div className="case-navigation"><Link className="button secondary" to="/projects">← All projects</Link><Link className="button primary" to="/contact">Get in touch ↗</Link></div></div></Page>}
function Experience(){return <Page label="02 / EXPERIENCE" title="Engineering & research"><div className="experience-stack"><div className="detail"><div className="eyebrow">JUN 2026 – AUG 2026 · OAK RIDGE, TN</div><h2>Research Student Intern · Automation & Controls</h2><div className="experience-employer"><img className="experience-logo" src="/engineering-portfolio/images/logos/Oak%20Ridge%20Laboratory%20Logo.png" alt="Oak Ridge National Laboratory logo" loading="lazy"/><strong>Oak Ridge National Laboratory (ORNL)</strong></div><p>Developed, tested, and debugged PLC control logic and HMI interfaces for laboratory automation, including an automated gas sampling system. Worked with Siemens S7-1200/S7-1500 PLCs, process sequencing, timers, interlocks, sensors, pumps, valves, and VFD-controlled equipment.</p><p>Built operator screens and reusable HMI faceplates, supported hardware integration and commissioning, and troubleshot control logic and communications.</p><div className="tags"><span>Siemens S7</span><span>TIA Portal</span><span>HMI / SCADA</span><span>VFDs</span><span>System Testing</span></div></div><div className="detail"><div className="eyebrow">SUMMER 2026 · OAK RIDGE, TN</div><h2>Uranium Science & Nuclear Nonproliferation Research</h2><div className="experience-employer"><img className="experience-logo" src="/engineering-portfolio/images/logos/Oak%20Ridge%20Laboratory%20Logo.png" alt="Oak Ridge National Laboratory logo" loading="lazy"/><strong>Oak Ridge National Laboratory (ORNL)</strong></div><p>Researched the uranium life cycle and nuclear nonproliferation, with a focus on uranium-processing workflows and safeguards-related challenges.</p><p>Supported development of the Laboratory for Uranium Science Technology Center. Examined how PLC-based automation could improve process safety, repeatability, monitoring, and data collection, and presented findings connecting automation to uranium-processing research.</p><div className="tags"><span>Uranium Life Cycle</span><span>Nuclear Nonproliferation</span><span>Research</span><span>Technical Presentations</span></div></div><a className="button primary" href="/engineering-portfolio/resume.pdf" target="_blank" rel="noopener noreferrer">View full resume ↗</a></div></Page>}
function About(){return <Page label="03 / ABOUT" title="About me"><div className="detail about-detail"><img className="about-photo" src="/engineering-portfolio/profile.jpg" alt="Agora Ngelale"/><h2>Software meets the physical world.</h2><p>I'm a computer science graduate from the University of California, Riverside, with experience spanning programming, embedded systems, industrial automation, and data analysis.</p><p>I enjoy building systems that bridge software and hardware and understanding how they behave in the real world.</p><a className="button secondary" href="/engineering-portfolio/resume.pdf" target="_blank" rel="noopener noreferrer">View resume ↗</a></div></Page>}
function Contact(){return <Page label="04 / CONTACT" title="Let's connect"><div className="detail"><h2>Let's connect.</h2><p>I'm currently exploring opportunities in software engineering, automation, and controls. Feel free to reach out if my experience aligns with what your team is looking for.</p><div className="actions"><a className="button primary" href="mailto:angel001@ucr.edu">Email me ↗</a><a className="button secondary" href="https://www.linkedin.com/in/agora-ngelale-261386246/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a className="button secondary" href="https://github.com/AgoraNgelale" target="_blank" rel="noopener noreferrer">View GitHub ↗</a></div></div></Page>}
function App(){return <HashRouter><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:slug" element={<ProjectDetail/>}/><Route path="/experience" element={<Experience/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/></Routes></main><Footer/></HashRouter>};
createRoot(document.getElementById('root')).render(<App/>);
