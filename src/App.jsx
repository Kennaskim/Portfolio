import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeSlide, setActiveSlide] = useState(0);


  const REG_NUMBER = "C025-01-0842/2022";

  const [textIndex, setTextIndex] = useState(0);
  const roles = ["FULL STACK DEVELOPER", "FULL STACK DEVELOPER"];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const links = {
    linkedin: "https://linkedin.com/in/kennas-g-86178226",
    github: "https://github.com/Kennaskim?tab=repositories",
    twitter: "https://twitter.com/kennaskimaita",
    instagram: "https://instagram.com/kennaskimaita",
    whatsapp: "https://wa.me/qr/HUZBFATJLRR4G1",
    videoInnovation: "https://drive.google.com/file/d/1xhvQKfhVqma3_IOsBCoN2ZwnBkNyVGuu/preview",
    videoCulture: "https://drive.google.com/file/d/1VhaEviBLud53LNFkOTKKG-vS3YAQq-l5/preview",
    videoChallenge: "https://drive.google.com/file/d/1rmV4Rr3RKjTmg9-kKeGagCQLMRJba1T3/preview",

    resumeEng: "https://drive.google.com/file/d/1gMhC3W-BqeHbPsk9sL4EIGrfGiEMI_b1/preview",
    resumeKis: "https://drive.google.com/file/d/1t_N_UsoH0DhK_nvETGO_kIVNSPlOYG7A/preview",
    resumeKim: "https://drive.google.com/file/d/14bONCuVVeJ1gRNw3w9ZntV5sa-SCP2xG/preview",

    autobiography: "https://drive.google.com/file/d/1YfNRUNnetH6amh9aVvCwMEugvkDOCsLU/preview",
    bioSlides: "https://docs.google.com/presentation/d/1SigBnIs-gPng8rWhMHGSdRhJ9rgI73So/preview",

    clewsSlides: "https://docs.google.com/presentation/d/1otlqMvZ5O3K1p1JVjCchL3s1Oh337iZd/preview",
    clewsAbstractEng: "https://drive.google.com/file/d/12pT8MSJ0YbYGCOs-dVIGcmku0Vr-O1qX/preview",
    clewsAbstractKis: "https://drive.google.com/file/d/1kVY0RlqkTI37VaQCSmFW9CJq6Hoy9Lgr/preview",
    clewsAbstractKim: "https://drive.google.com/file/d/1MGvA0I1sjf-UJ9gjKs1GebD6VesmZYeS/preview",

    cultureSlides: "https://docs.google.com/presentation/d/1XvZgNzmz2Nn6eAAfLEMyrlxJkiGcxMfG/preview",
    cultureAbstractEng: "https://drive.google.com/file/d/1pI2MVnX_nK-1vqpEoHbrW9Zw3_PWkz-X/preview",
    cultureAbstractKis: "https://drive.google.com/file/d/1dLrbHn2H5WGRkcFLPjf19bwYpY2J8RSO/preview",
    cultureAbstractKim: "https://drive.google.com/file/d/1Fsn0NiSMa7RYCSRbqsMrrPelc8lHybPp/preview",

    photoEssay: "https://drive.google.com/file/d/17Bb0UKQmZ279_X2gw9ynywbnYsxwgX4M/preview"
  };

  const photoEssay = [
    { id: 1, caption: "Fig 1: The 'Graveyard' Drawer. Accumulation of e-waste.", src: "/photo1.jpg" },
    { id: 2, caption: "Fig 2: The Broken Circuit. Discarded hardware.", src: "/photo2.jpg" },
    { id: 3, caption: "Fig 3: The Contrast. High-tech meets low-tech.", src: "/photo3.jpg" },
    { id: 4, caption: "Fig 4: Repair Culture. Extending device lifespans.", src: "/photo4.jpg" },
    { id: 5, caption: "Fig 5: The Future? Green spaces vs Toxic runoff.", src: "/photo5.jpg" },
  ];

  const nextSlide = () => setActiveSlide((prev) => (prev === photoEssay.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setActiveSlide((prev) => (prev === 0 ? photoEssay.length - 1 : prev - 1));

  return (
    <div className="app-container">
      <nav className="navbar glass slide-down">
        <div className="logo" onClick={() => setActiveTab('home')}>KENNAS<span className="dot">.</span>DEV</div>
        <div className="nav-links">
          {['home', 'repo', 'videos', 'gallery'].map((tab) => (
            <button
              key={tab}
              className={`nav-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </nav>

      <main className="main-content">

        {activeTab === 'home' && (
          <section className="hero-section fade-in-up">
            <div className="hero-text">
              <h4>HELLO, I AM</h4>
              <h1>KENNAS KIMAITA</h1>
              <h3 className="reg-number">{REG_NUMBER}</h3>

              <div className="typing-container">
                <h2 key={textIndex} className="gradient-text typing-text">
                  {roles[textIndex]}
                </h2>
              </div>

              <p className="hero-description">
                I enjoy building <strong>scalable web applications</strong> and continuously improving my skills as a full-stack developer.
              </p>

              <div className="tech-stack">
                <span> React</span>
                <span> Machine Learning</span>
                <span> Python</span>
              </div>

              <div className="hero-buttons">
                <a href={links.resumeEng} target="_blank" className="btn primary-btn pulse-anim">Download Resume</a>
                <button onClick={() => setActiveTab('repo')} className="btn secondary-btn">View My Work</button>
              </div>
            </div>

            <div className="hero-image float-anim">
              <div className="img-placeholder">
                <img src="/profile.jpg" alt="Profile" onError={(e) => e.target.style.display = 'none'} />
              </div>
            </div>
          </section>
        )}

        {activeTab === 'repo' && (
          <section className="section scale-in">
            <div className="header-box">
              <h3>Capstone Repository</h3>
              <p>Required documents for Capstone Project.</p>
              <div className="reg-badge">Student Reg: {REG_NUMBER}</div>
            </div>
            <div className="repo-table-container glass-panel">
              <table className="repo-table">
                <thead>
                  <tr><th>#</th><th>Description</th><th>Type</th><th>Actions (Languages)</th></tr>
                </thead>
                <tbody>
                  <tr className="table-row">
                    <td>1</td><td>Up-to-date Resume</td>
                    <td><span className="badge pdf">PDF</span></td>
                    <td className="action-cell">
                      <a href={links.resumeEng} target="_blank" className="table-btn">English</a>
                      <a href={links.resumeKis} target="_blank" className="table-btn">Kiswahili</a>
                      <a href={links.resumeKim} target="_blank" className="table-btn">Kimeru</a>
                    </td>
                  </tr>

                  <tr className="table-row">
                    <td>2</td><td>Autobiography (20-30 Pages)</td>
                    <td><span className="badge pdf">PDF</span></td>
                    <td><a href={links.autobiography} target="_blank" className="table-btn">Download</a></td>
                  </tr>
                  <tr className="table-row">
                    <td>3</td><td>Autobiography Slides</td>
                    <td><span className="badge ppt">SLIDES</span></td>
                    <td><a href={links.bioSlides} target="_blank" className="table-btn">View</a></td>
                  </tr>

                  <tr className="table-row">
                    <td>4</td><td>Innovation Video (C-LEWS)</td>
                    <td><span className="badge vid">VIDEO</span></td>
                    <td><a href={links.videoInnovation} target="_blank" className="table-btn play">Watch</a></td>
                  </tr>
                  <tr className="table-row">
                    <td>4b</td><td>Innovation Abstract</td>
                    <td><span className="badge pdf">PDF</span></td>
                    <td className="action-cell">
                      <a href={links.clewsAbstractEng} target="_blank" className="table-btn">English</a>
                      <a href={links.clewsAbstractKis} target="_blank" className="table-btn">Kiswahili</a>
                      <a href={links.clewsAbstractKim} target="_blank" className="table-btn">Kimeru</a>
                    </td>
                  </tr>
                  <tr className="table-row">
                    <td>5</td><td>Innovation Slides</td>
                    <td><span className="badge ppt">SLIDES</span></td>
                    <td><a href={links.clewsSlides} target="_blank" className="table-btn">View</a></td>
                  </tr>

                  <tr className="table-row">
                    <td>6</td><td>Culture & Gender Video</td>
                    <td><span className="badge vid">VIDEO</span></td>
                    <td><a href={links.videoCulture} target="_blank" className="table-btn play">Watch</a></td>
                  </tr>
                  <tr className="table-row">
                    <td>6b</td><td>Culture Abstract</td>
                    <td><span className="badge pdf">PDF</span></td>
                    <td className="action-cell">
                      <a href={links.cultureAbstractEng} target="_blank" className="table-btn">English</a>
                      <a href={links.cultureAbstractKis} target="_blank" className="table-btn">Kiswahili</a>
                      <a href={links.cultureAbstractKim} target="_blank" className="table-btn">Kimeru</a>
                    </td>
                  </tr>
                  <tr className="table-row">
                    <td>7</td><td>Culture Slides</td>
                    <td><span className="badge ppt">SLIDES</span></td>
                    <td><a href={links.cultureSlides} target="_blank" className="table-btn">View</a></td>
                  </tr>

                  <tr className="table-row">
                    <td>8</td><td>Challenge Video (App)</td>
                    <td><span className="badge vid">VIDEO</span></td>
                    <td><a href={links.videoChallenge} target="_blank" className="table-btn play">Watch</a></td>
                  </tr>

                  <tr className="table-row">
                    <td>9</td><td>Photographic Essay</td>
                    <td><span className="badge pdf">PDF</span></td>
                    <td><a href={links.photoEssay} target="_blank" className="table-btn">Download</a></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === 'videos' && (
          <section className="section scale-in">
            <div className="header-box">
              <h3>Video Presentations</h3>
              <p>Showcasing Innovation, Culture, and Solutions.</p>
            </div>
            <div className="project-grid">

              <div className="project-card glass-panel hover-card">
                <div className="video-wrapper">
                  <iframe src={links.videoInnovation} title="Innovation" allowFullScreen></iframe>
                </div>
                <div className="card-content">
                  <span className="tag cyan">Innovation</span>
                  <h4>Community Centred Landslide Early Warning System</h4>
                  <p>A hybrid system using Earth Observation and "Human-in-the-Loop" validation to reduce false hazard alarms.</p>
                </div>
              </div>

              <div className="project-card glass-panel hover-card">
                <div className="video-wrapper">
                  <iframe src={links.videoCulture} title="Culture" allowFullScreen></iframe>
                </div>
                <div className="card-content">
                  <span className="tag purple">Culture</span>
                  <h4>The Gavel and the Hearth</h4>
                  <p>Reconciling the Governance of the Njuri Ncheke with the Imperative of Gender Equity.</p>
                </div>
              </div>

              <div className="project-card glass-panel hover-card">
                <div className="video-wrapper">
                  <iframe src={links.videoChallenge} title="Challenge" allowFullScreen></iframe>
                </div>
                <div className="card-content">
                  <span className="tag pink">Challenge</span>
                  <h4>The Digital Loneliness Epidemic</h4>
                  <p>Combating the "Paradox of Connection" through infrastructure investment and "Right to Disconnect" laws.</p>
                </div>
              </div>

            </div>
          </section>
        )}

        {activeTab === 'gallery' && (
          <section className="section scale-in">
            <div className="header-box">
              <h3>Photo Essay: The Silent Crisis</h3>
              <p>Visualizing the impact of E-Waste in Nyeri.</p>
            </div>
            <div className="carousel glass-panel">
              <div className="slide-content">
                <img src={photoEssay[activeSlide].src} className="fade-in" alt="Essay" onError={(e) => { e.target.style.display = 'none' }} />
                <div className="caption-overlay slide-up">
                  <p>{photoEssay[activeSlide].caption}</p>
                </div>
              </div>
              <button className="arrow-btn prev" onClick={prevSlide}>❮</button>
              <button className="arrow-btn next" onClick={nextSlide}>❯</button>
            </div>
          </section>
        )}

      </main>

      <footer className="footer fade-in">
        <div className="social-icons">
          <div className="social-icons">
            <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> •
            <a href={links.github} target="_blank" rel="noreferrer">GitHub</a> •
            <a href={links.twitter} target="_blank" rel="noreferrer">Twitter</a> •
            <a href={links.instagram} target="_blank" rel="noreferrer">Instagram</a> •
            <a href={links.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
        <p>© 2026 Kennas Kimaita | {REG_NUMBER}</p>
      </footer>
    </div>
  );
}

export default App;