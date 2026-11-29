import { useState } from 'react';
import { ArrowUpRight, Menu, X, Github, Mail, Code2, GraduationCap, Gamepad2, Monitor, ExternalLink } from 'lucide-react';

const links = [['Home','#home'],['Education','#education'],['About','#about'],['Skills','#skills'],['Contact','#contact']];
const skills = [
  ['C#','Programming language'],['HTML','Web structure'],['CSS','Web styling'],
  ['JavaScript','Programming language'],['React','Frontend library'],['Visual Studio Code','Development tool']
];

export default function App() {
  const [open,setOpen] = useState(false);
  return <>
    <header className="topbar">
      <a className="brand" href="#home">RGR<span>.</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav className={open?'nav-links show':'nav-links'}>{links.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}</nav>
      <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={16}/></a>
    </header>
    <main>
      <section className="hero section" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> INFORMATION TECHNOLOGY STUDENT</div>
          <h1>Hi, I'm <span>Ralph Gabriel<br className="desktop-break"/> Ramos.</span></h1>
          <p className="hero-lead">A student learning to turn ideas into useful digital experiences through code, creativity, and curiosity.</p>
          <div className="hero-actions">
            <a className="button primary" href="#about">Explore my portfolio <ArrowUpRight size={17}/></a>
            <a className="button secondary" href="mailto:ralphgabrielramos@gmail.com">Get in touch <Mail size={16}/></a>
          </div>
          <div className="hero-meta"><span>BASED IN THE PHILIPPINES</span><span className="meta-line"/><span>OPEN TO LEARNING</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div><div className="visual-orbit orbit-two"></div>
          <div className="profile-card">
            <img src="https://avatars.githubusercontent.com/u/338577495?v=4" alt="Ralph Gabriel Ramos profile avatar"/>
            <div className="profile-caption"><span className="caption-mark">✳</span><div><strong>Ralph Gabriel Ramos</strong><small>Curious mind. Growing developer.</small></div></div>
          </div>
          <div className="floating-tag tag-code"><Code2 size={16}/> Building with code</div>
          <div className="floating-tag tag-chess">♞ &nbsp; Strategy & curiosity</div>
        </div>
        <a className="scroll-cue" href="#education">SCROLL TO EXPLORE <span>↓</span></a>
      </section>
      <section className="section education" id="education">
        <div className="section-heading"><span className="eyebrow">01 / MY JOURNEY</span><h2>Education<span>.</span></h2><p>Building a foundation for what's next.</p></div>
        <div className="timeline">
          <article className="timeline-item"><div className="timeline-icon"><GraduationCap/></div><div className="timeline-content"><span className="timeline-date">COLLEGE · CURRENT</span><h3>Adamson University</h3><p className="degree">Bachelor of Science in Information Technology</p><p>Developing my knowledge of programming, computer systems, and information technology.</p></div><span className="timeline-index">01</span></article>
          <article className="timeline-item"><div className="timeline-icon"><GraduationCap/></div><div className="timeline-content"><span className="timeline-date">SENIOR HIGH SCHOOL</span><h3>Saint Joseph School of Gagalangin</h3><p className="degree">Science, Technology, Engineering, and Mathematics (STEM)</p><p>Built a foundation in analytical thinking, science, mathematics, and problem-solving.</p></div><span className="timeline-index">02</span></article>
        </div>
      </section>
      <section className="section about" id="about">
        <div className="section-heading"><span className="eyebrow">02 / A LITTLE ABOUT ME</span><h2>Curious by nature.<br/><span>Driven to create.</span></h2></div>
        <div className="about-grid">
          <p className="about-intro">I'm an Information Technology student who enjoys exploring how technology works and how it can solve everyday problems. I'm still growing as a developer, and I see every project as a chance to learn something new.</p>
          <div className="interest-list">
            <div className="interest"><span className="interest-icon"><Code2/></span><div><h3>Programming</h3><p>Practicing logic and learning how to build useful applications.</p></div></div>
            <div className="interest"><span className="interest-icon"><Monitor/></span><div><h3>Web Development</h3><p>Exploring website design, frontend development, and user experience.</p></div></div>
            <div className="interest"><span className="interest-icon"><Gamepad2/></span><div><h3>Chess & Strategy</h3><p>Enjoying games that challenge patience, planning, and critical thinking.</p></div></div>
          </div>
        </div>
      </section>
      <section className="section skills" id="skills">
        <div className="section-heading"><span className="eyebrow">03 / WHAT I'M LEARNING</span><h2>My toolkit<span>.</span></h2><p>Technologies and tools I'm developing experience with.</p></div>
        <div className="skills-grid">{skills.map(([name,type],i)=><article className="skill-card" key={name}><div className="skill-top"><span className="skill-number">0{i+1}</span><span className="skill-level">Learning</span></div><h3>{name}</h3><p>{type}</p></article>)}</div>
        <p className="skills-note">Always learning, always improving. This list will grow as I gain more hands-on experience.</p>
      </section>
      <section className="section contact" id="contact">
        <div className="contact-panel"><span className="eyebrow">04 / GET IN TOUCH</span><h2>Have an idea?<br/><span>Let's connect.</span></h2><p>I'm always interested in learning, collaborating, and connecting with people in tech.</p><a className="button primary" href="mailto:ralphgabrielramos@gmail.com">Send me an email <ArrowUpRight size={17}/></a>
          <div className="contact-links"><a href="mailto:ralphgabrielramos@gmail.com"><Mail size={17}/> ralphgabrielramos@gmail.com</a><a href="https://github.com/RalphRamoss" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ExternalLink size={13}/></a></div>
        </div>
      </section>
    </main>
    <footer><a className="brand" href="#home">RGR<span>.</span></a><p>Designed and built by Ralph Gabriel Ramos</p><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </>;
}