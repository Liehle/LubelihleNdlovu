import { useState, useEffect } from 'react'
import profilePic from './assets/8.png'
import './index.css'

function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [time, setTime] = useState('')

  useEffect(() => {
    function pad(n: number) { return n < 10 ? '0' + n : n }
    function tick() {
      const now = new Date()
      const h = now.getHours()
      const m = now.getMinutes()
      const ampm = h >= 12 ? 'PM' : 'AM'
      let h12 = h % 12; if (h12 === 0) h12 = 12
      setTime(h12 + ':' + pad(m) + ' ' + ampm)
    }
    tick()
    const id = setInterval(tick, 15000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            obs.unobserve(entry.target)
          }
        })
      }, { threshold: 0.12 })
      const els = document.querySelectorAll('[data-reveal]')
      els.forEach((el) => obs.observe(el))
      return () => obs.disconnect()
    } else {
      const els = document.querySelectorAll('[data-reveal]')
      els.forEach((el) => el.classList.add('is-visible'))
    }
  }, [])

  const toggleNav = () => setNavOpen((p) => !p)
  const closeNav = () => setNavOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <div className="statusbar" aria-hidden="true">
        <span id="statusTime">{time || '9:41 AM'}</span>
        <div className="statusbar-right">
          <span className="signal-label">FULL STACK DEVELOPER</span>
          <span className="signal-bars"><i /><i /><i /><i /></span>
          <span className="battery"><span className="battery-fill"></span></span>
          <span className="battery-label">100% AVAILABLE</span>
        </div>
      </div>

      <header className="nav-wrap">
        <nav className="nav">
          <a href="#top" className="brand"><span className="brand-mark photo-placeholder" aria-hidden="true"><img src={profilePic} alt="" className="photo-img" /></span><span className="brand-name">Lubelihle Ndlovu</span></a>
          <button className="nav-toggle" id="navToggle" aria-expanded={navOpen} aria-controls="navLinks" aria-label="Toggle navigation menu" onClick={toggleNav}>
            <span /><span /><span />
          </button>
          <div className={'nav-links' + (navOpen ? ' open' : '')} id="navLinks">
            <a href="#about" onClick={closeNav}>About</a>
            <a href="#skills" onClick={closeNav}>Skills</a>
            <a href="#experience" onClick={closeNav}>Experience</a>
            <a href="#projects" onClick={closeNav}>Projects</a>
            <a href="#education" onClick={closeNav}>Education</a>
            <a href="#contact" onClick={closeNav}>Contact</a>
            <a className="nav-resume" href="Lubelihle_Ndlovu_CoreCode_iOS_CV.pdf" download>Résumé ↓</a>
          </div>
        </nav>
      </header>

      <main id="main">

        <section className="hero" id="top">
          <div className="hero-ring" aria-hidden="true"></div>
          <div className="badge-cluster" aria-hidden="true">
            <span className="badge badge-1">Sw</span>
            <span className="badge badge-2">Kt</span>
            <span className="badge badge-3">Fl</span>
            <span className="badge badge-4">Rc</span>
            <span className="badge badge-5">Jv</span>
          </div>
          <div className="hero-content">
            <div className="hero-photo photo-placeholder" aria-hidden="true">
              <img src={profilePic} alt="" className="photo-img" />
            </div>
            <p className="eyebrow">Portfolio // Full Stack Software Developer</p>
            <h1>Lubelihle Ndlovu</h1>
            <p className="hero-tagline">I'm a full stack software developer with 3 years of hands-on experience across mobile and web, native iOS and Android, cross-platform with Flutter and React Native, and web builds in React and JavaScript, all shipped with the same care for performance and polish.</p>
            <div className="hero-meta">
              <span className="pill">Johannesburg, SA</span>
              <span className="pill">Available immediately</span>
              <span className="pill">3 yrs full stack</span>
            </div>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">See the work</a>
              <a className="btn btn-ghost" href="#contact">Let's talk</a>
            </div>
            <div className="scroll-cue">
              <span>Scroll to explore</span>
              <span className="arrow" aria-hidden="true"></span>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-head" data-reveal>
            <span className="eyebrow">About</span>
            <h2>Full stack. Open to anywhere it's needed.</h2>
          </div>
          <div className="about-grid">
            <div className="about-bio" data-reveal>
              <p>I'm a software developer with 3 years of hands-on experience across mobile and web. On mobile that means native iOS with SwiftUI and UIKit, native Android with Kotlin and Java, and cross-platform builds in Flutter and React Native depending on what a project calls for. On the web I work in HTML, CSS, JavaScript, and React, backed by general-purpose languages like Java, C++, and C#, and I'm comfortable working across both SQL and NoSQL databases.</p>
              <p>I hold a Diploma in IT (Software Development) and completed a dedicated cross-platform mobile programme, so picking up whatever stack a project needs, mobile, web, or otherwise, is part of how I work, not an exception to it.</p>
            </div>
            <div className="widget-card" data-reveal>
              <p className="widget-title">Today</p>
              <ul className="widget-stats">
                <li><strong>3</strong><span>Years hands-on dev experience</span></li>
                <li><strong>3</strong><span>Apps shipped solo</span></li>
                <li><strong>40%</strong><span>Battery use cut on MzansiAlert</span></li>
                <li><strong>2</strong><span>Internships completed</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Skills</span>
            <h2>What's on the home screen.</h2>
          </div>

          <div className="folder" data-reveal>
            <p className="folder-label">iOS Development</p>
            <ul className="icon-grid">
              <li className="icon-tile"><span aria-hidden="true">Sw</span><span className="sr-only">Swift</span></li>
              <li className="icon-tile"><span aria-hidden="true">SUI</span><span className="sr-only">SwiftUI</span></li>
              <li className="icon-tile"><span aria-hidden="true">UIK</span><span className="sr-only">UIKit</span></li>
              <li className="icon-tile"><span aria-hidden="true">Xc</span><span className="sr-only">Xcode</span></li>
              <li className="icon-tile"><span aria-hidden="true">CD</span><span className="sr-only">Core Data</span></li>
              <li className="icon-tile"><span aria-hidden="true">Cb</span><span className="sr-only">Combine</span></li>
              <li className="icon-tile"><span aria-hidden="true">MK</span><span className="sr-only">MapKit</span></li>
              <li className="icon-tile"><span aria-hidden="true">CL</span><span className="sr-only">Core Location</span></li>
            </ul>
          </div>

          <div className="folder" data-reveal>
            <p className="folder-label">Android &amp; Cross-Platform</p>
            <ul className="icon-grid">
              <li className="icon-tile"><span aria-hidden="true">Kt</span><span className="sr-only">Kotlin</span></li>
              <li className="icon-tile"><span aria-hidden="true">Jv</span><span className="sr-only">Java</span></li>
              <li className="icon-tile"><span aria-hidden="true">And</span><span className="sr-only">Android</span></li>
              <li className="icon-tile"><span aria-hidden="true">Fl</span><span className="sr-only">Flutter / Dart</span></li>
              <li className="icon-tile"><span aria-hidden="true">RN</span><span className="sr-only">React Native</span></li>
            </ul>
          </div>

          <div className="folder" data-reveal>
            <p className="folder-label">Web Development</p>
            <ul className="icon-grid">
              <li className="icon-tile"><span aria-hidden="true">H</span><span className="sr-only">HTML</span></li>
              <li className="icon-tile"><span aria-hidden="true">CSS</span><span className="sr-only">CSS</span></li>
              <li className="icon-tile"><span aria-hidden="true">Js</span><span className="sr-only">JavaScript</span></li>
              <li className="icon-tile"><span aria-hidden="true">Rc</span><span className="sr-only">React</span></li>
            </ul>
          </div>

          <div className="folder" data-reveal>
            <p className="folder-label">Languages &amp; Data</p>
            <ul className="icon-grid">
              <li className="icon-tile"><span aria-hidden="true">C++</span><span className="sr-only">C++</span></li>
              <li className="icon-tile"><span aria-hidden="true">C#</span><span className="sr-only">C Sharp</span></li>
              <li className="icon-tile"><span aria-hidden="true">Py</span><span className="sr-only">Python</span></li>
              <li className="icon-tile"><span aria-hidden="true">DB</span><span className="sr-only">Databases, SQL &amp; NoSQL</span></li>
            </ul>
          </div>

          <div className="folder" data-reveal>
            <p className="folder-label">Architecture &amp; Testing</p>
            <ul className="icon-grid">
              <li className="icon-tile"><span aria-hidden="true">MV</span><span className="sr-only">MVVM</span></li>
              <li className="icon-tile"><span aria-hidden="true">CA</span><span className="sr-only">Clean Architecture</span></li>
              <li className="icon-tile"><span aria-hidden="true">SO</span><span className="sr-only">SOLID Principles</span></li>
              <li className="icon-tile"><span aria-hidden="true">XCT</span><span className="sr-only">XCTest</span></li>
              <li className="icon-tile"><span aria-hidden="true">UIT</span><span className="sr-only">XCUITest</span></li>
              <li className="icon-tile"><span aria-hidden="true">TDD</span><span className="sr-only">Test-Driven Development</span></li>
            </ul>
          </div>

          <div className="folder" data-reveal>
            <p className="folder-label">Shipping &amp; Tools</p>
            <ul className="icon-grid">
              <li className="icon-tile"><span aria-hidden="true">Git</span><span className="sr-only">Git &amp; GitHub</span></li>
              <li className="icon-tile"><span aria-hidden="true">GF</span><span className="sr-only">GitFlow</span></li>
              <li className="icon-tile"><span aria-hidden="true">FL</span><span className="sr-only">Fastlane</span></li>
              <li className="icon-tile"><span aria-hidden="true">TF</span><span className="sr-only">TestFlight</span></li>
              <li className="icon-tile"><span aria-hidden="true">CI</span><span className="sr-only">CI/CD</span></li>
              <li className="icon-tile"><span aria-hidden="true">Jr</span><span className="sr-only">Jira</span></li>
            </ul>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Experience</span>
            <h2>Where the apps got built.</h2>
          </div>
          <ul className="notif-stack">
            <li className="notif-card" data-reveal>
              <div className="notif-top">
                <span className="notif-icon" aria-hidden="true">GC</span>
                <div className="notif-meta">
                  <p className="notif-app">Glucode</p>
                  <p className="notif-role">Software Engineer Intern, Mobile Development</p>
                </div>
                <span className="notif-time">Jan – Dec 2025</span>
              </div>
              <ul className="notif-body">
                <li>Designed and built native iOS apps in Swift and Xcode, following Apple's Human Interface Guidelines for fast, responsive UX.</li>
                <li>Integrated REST APIs and third-party SDKs with proper error handling and retry logic for resilient features.</li>
                <li>Worked across UIKit, Core Data, Combine, MapKit, and Core Location to ship feature-rich screens.</li>
                <li>Covered features with XCTest and XCUITest, running through CI/CD pipelines and GitFlow pull-request workflows.</li>
              </ul>
            </li>
            <li className="notif-card" data-reveal>
              <div className="notif-top">
                <span className="notif-icon" aria-hidden="true">DV</span>
                <div className="notif-meta">
                  <p className="notif-app">Discovery Limited, Vitality Global</p>
                  <p className="notif-role">iOS Developer Intern</p>
                </div>
                <span className="notif-time">Oct 2022 – Oct 2023</span>
              </div>
              <ul className="notif-body">
                <li>Built and maintained native iOS apps for enterprise-scale deployment using Apple's frameworks and design patterns.</li>
                <li>Integrated REST APIs into production, validating JSON handling for reliable, secure communication.</li>
                <li>Ran functional testing and quality-gate checks to keep releases stable and predictable.</li>
                <li>Tracked work and documentation through Git, Jira, and Confluence across the full SDLC.</li>
              </ul>
            </li>
          </ul>
        </section>

        <section className="section" id="projects">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Projects</span>
            <h2>Shipped, solo-built, and sharable.</h2>
          </div>
          <div className="store-grid">
            <article className="store-card" data-reveal>
              <div className="store-head">
                <span className="app-icon" aria-hidden="true">MA</span>
                <div>
                  <h3>MzansiAlert</h3>
                  <p className="store-tagline">Report. Map. Fix your city.</p>
                  <span className="store-category">Utilities</span>
                </div>
              </div>
              <p className="store-desc">A native iOS app for reporting community infrastructure problems, potholes, outages, broken streetlights, straight from your phone. Built solo with an MVVM architecture, it uses MapKit and Core Location for live GPS mapping and syncs reports over REST/JSON. A round of performance tuning cut battery consumption by 40%.</p>
              <ul className="chip-row">
                <li className="chip">Swift</li><li className="chip">SwiftUI</li><li className="chip">UIKit</li><li className="chip">MVVM</li><li className="chip">MapKit</li><li className="chip">Core Location</li><li className="chip">Combine</li>
              </ul>
              <a className="store-cta" href="https://github.com/Liehle/MzansiAlert" target="_blank" rel="noopener">View on GitHub ↗</a>
            </article>

            <article className="store-card" data-reveal>
              <div className="store-head">
                <span className="app-icon" aria-hidden="true">Ax</span>
                <div>
                  <h3>Axion</h3>
                  <p className="store-tagline">Your pocket pair programmer.</p>
                  <span className="store-category">Developer Tools</span>
                </div>
              </div>
              <p className="store-desc">An iOS-native coding companion that wires into the OpenAI SDK for on-device code analysis and debugging help. Networking runs on URLSession with async/await, wrapped in solid error handling and retry logic, plus smart file-size checks before anything gets uploaded.</p>
              <ul className="chip-row">
                <li className="chip">Swift</li><li className="chip">SwiftUI</li><li className="chip">UIKit</li><li className="chip">MVVM</li><li className="chip">URLSession</li><li className="chip">FileManager</li>
              </ul>
              <span className="store-note">Solo build · source on request</span>
            </article>

            <article className="store-card" data-reveal>
              <div className="store-head">
                <span className="app-icon" aria-hidden="true">VR</span>
                <div>
                  <h3>VacReminder</h3>
                  <p className="store-tagline">Never miss a dose.</p>
                  <span className="store-category">Health &amp; Fitness</span>
                </div>
              </div>
              <p className="store-desc">A vaccination-tracking app built around a custom date-calculation engine that works out the next dose from multiple scheduling variables, then nudges you with local notifications. Core Data and UserDefaults keep everything persisted between launches.</p>
              <ul className="chip-row">
                <li className="chip">Swift</li><li className="chip">Core Data</li><li className="chip">UserDefaults</li><li className="chip">Local Notifications</li>
              </ul>
              <span className="store-note">Solo build · source on request</span>
            </article>
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Education</span>
            <h2>The paperwork behind the code.</h2>
          </div>
          <div className="wallet-stack">
            <div className="wallet-card" data-reveal>
              <p className="wallet-kicker">Diploma</p>
              <h3>Information Technology, Software Development</h3>
              <p className="wallet-sub">IIE Rosebank College</p>
              <p className="wallet-date">2019 – 2022</p>
            </div>
            <div className="wallet-card" data-reveal>
              <p className="wallet-kicker">Programme</p>
              <h3>Mobile Development Programme</h3>
              <p className="wallet-sub">Geeks4Learning, via Glucode</p>
              <p className="wallet-date">6-month intensive · cross-platform &amp; Agile</p>
            </div>
            <div className="wallet-card" data-reveal>
              <p className="wallet-kicker">Certificate</p>
              <h3>Matric</h3>
              <p className="wallet-sub">Completed</p>
              <p className="wallet-date">English (fluent) · isiZulu (fluent)</p>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Contact</span>
            <h2>Let's build something native.</h2>
          </div>
          <div className="contact-card" data-reveal>
            <div className="contact-avatar photo-placeholder" aria-hidden="true">
              <img src={profilePic} alt="" className="photo-img" />
            </div>
            <h3>Lubelihle Ndlovu</h3>
            <p className="contact-role">iOS Developer · Johannesburg, SA</p>
            <span className="availability"><span className="dot" aria-hidden="true"></span>Available immediately, open to full-time, on-site roles</span>
            <ul className="contact-rows">
              <li>
                <span className="row-icon" aria-hidden="true">@</span>
                <span className="row-label">Email</span>
                <a className="row-value" href="mailto:lubelihlendlovu199@gmail.com">lubelihlendlovu199@gmail.com</a>
              </li>
              <li>
                <span className="row-icon" aria-hidden="true">Tel</span>
                <span className="row-label">Phone</span>
                <a className="row-value" href="tel:+27812406282">081 240 6282</a>
              </li>
              <li>
                <span className="row-icon" aria-hidden="true">GH</span>
                <span className="row-label">GitHub</span>
                <a className="row-value" href="https://github.com/Liehle" target="_blank" rel="noopener">github.com/Liehle</a>
              </li>
              <li>
                <span className="row-icon" aria-hidden="true">in</span>
                <span className="row-label">LinkedIn</span>
                <a className="row-value" href="https://www.linkedin.com/in/lubelihle-ndlovu" target="_blank" rel="noopener">linkedin.com/in/lubelihle-ndlovu</a>
              </li>
            </ul>
            <div className="contact-actions">
              <a className="btn btn-primary" href="mailto:lubelihlendlovu199@gmail.com">Send an email</a>
              <a className="btn btn-ghost" href="tel:+27812406282">Call</a>
            </div>
          </div>
        </section>

      </main>

      <footer className="footer">
        <p>Designed &amp; built natively, no template required. © {new Date().getFullYear()} Lubelihle Ndlovu.</p>
      </footer>
    </>
  )
}

export default App
