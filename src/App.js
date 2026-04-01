import React, { useState, useEffect } from 'react';
import './App.css';

// Import Gambar Portfolio
import Porto1 from './assets/porto1.png';
import Porto2 from './assets/porto2.png';
import Porto3 from './assets/porto3.png';
import Porto4 from './assets/porto4.png';
import Porto5 from './assets/porto5.png';
import Porto6 from './assets/porto6.png';

// Import Aset Utama
import ProfileImg from './assets/satria.png'; 
import AboutImg from './assets/hand.png'; 
import Logo from './assets/logo.png'; 

// Icons
import { 
  FaInstagram, FaFacebookF, FaGithub, FaLinkedinIn, 
  FaLaravel, FaReact, FaFigma, 
  FaMapMarkerAlt, FaEnvelope, FaPhoneAlt 
} from 'react-icons/fa';
import { SiFlutter } from 'react-icons/si';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Data Portfolio
  const projects = [
    { id: 1, img: Porto1, title: "Cavve Coffe", desc: "Sistem absensi sekolah digital berbasis QR Code dengan manajemen data siswa terintegrasi." },
    { id: 2, img: Porto2, title: "Akva Scan System", desc: "Aplikasi manajemen layanan jasa seperti laundry dengan fitur laporan keuangan otomatis." },
    { id: 3, img: Porto3, title: "UI/UX EdGame", desc: "Desain UI/UX premium untuk aplikasi fashion dengan estetika mewah dan elegan." },
    { id: 4, img: Porto4, title: "Design Tshirt", desc: "Dashboard monitoring backend menggunakan Laravel dengan visualisasi data yang bersih." },
    { id: 5, img: Porto5, title: "Web Design", desc: "Aplikasi mobile berbasis Flutter untuk melacak aktivitas olahraga harian secara real-time." },
    { id: 6, img: Porto6, title: "Canva Poster Design", desc: "Eksperimen desain Glassmorphism untuk antarmuka aplikasi keuangan masa depan." },
  ];

  // Event Listener untuk Scroll Navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="portfolio-container">
      <div className="glow-top-left"></div>

      {/* --- NAVBAR --- */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-content">
          <div className="logo-container">
            <img src={Logo} alt="Logo" className="site-logo" />
          </div>
          <div className="nav-right-section">
            <div className="nav-links">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#service">Service</a>
              <a href="#portofolio">Portofolio</a>
              <a href="#contact">Contact</a>
            </div>
            <button className="btn-cv">Download CV</button>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="hero">
        <div className="hero-left">
          <span className="greeting">Hey, I’m</span>
          <h1 className="main-name">SATRIA FITRA</h1>
          <p className="hero-role">I am a UI UX designer and Mobile & Web app Developer</p>
          <div className="hero-btns">
            <button className="btn-get-started">Get Started</button>
            <button className="btn-learn-more">Learn More <span>→</span></button>
          </div>
          <div className="social-links">
            <div className="social-icon"><FaInstagram /></div>
            <div className="social-icon"><FaFacebookF /></div>
            <div className="social-icon"><FaGithub /></div>
            <div className="social-icon"><FaLinkedinIn /></div>
          </div>
        </div>
        <div className="hero-right">
          <div className="image-wrapper">
            <div className="gold-ring-glow"></div>
            <div className="gold-ring"></div>
            <img src={ProfileImg} alt="Satria Fitra" className="profile-img" />
            <div className="badge-frontend">
              <span className="orange-text">FRONTEND</span> DEVELOPER
            </div>
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="about-section">
        <div className="about-container">
          <div className="about-left">
            <div className="about-img-circle">
              <img src={AboutImg} alt="About Illustration" />
            </div>
          </div>
          <div className="about-right">
            <h2 className="about-name">Satria Fitra Alamsyah</h2>
            <h3 className="about-subtitle">UI/UX Designer and Mobile, Web App Developer</h3>
            <p className="about-description">
              Satria Fitra Alamsyah adalah seorang UI/UX Designer dan Front-End Developer 
              berbakat dari SMKN 1 Cianjur. Dengan keahlian di Flutter dan Laravel, 
              ia fokus menciptakan antarmuka digital yang premium dan berorientasi pada pengguna.
            </p>
          </div>
        </div>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section id="service" className="skills-section">
        <div className="skills-container">
          <div className="skills-left">
            <div className="gold-glow-container"></div>
            <div className="floating-icons-wrapper">
              <div className="icon-card figma-card"><FaFigma /></div>
              <div className="icon-card flutter-card"><SiFlutter /></div>
              <div className="icon-card react-card"><FaReact /></div>
              <div className="icon-card laravel-card"><FaLaravel /></div>
            </div>
          </div>

          <div className="skills-right">
            <span className="section-tag">Service</span>
            <h2 className="skills-title">My Skills</h2>
            <p className="skills-desc">
              Menghubungkan desain UI/UX yang intuitif dengan pengembangan front-end 
              responsif untuk mengubah ide Anda menjadi kenyataan digital yang premium.
            </p>
            <div className="skills-list">
              <div className="skill-item">
                <div className="skill-info">
                  <span className="skill-icon flutter-blue"><SiFlutter /></span>
                  <span className="skill-name">Flutter</span>
                </div>
                <div className="progress-bar"><div className="progress p-90 flutter-bg"></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-info">
                  <span className="skill-icon laravel-red"><FaLaravel /></span>
                  <span className="skill-name">Laravel</span>
                </div>
                <div className="progress-bar"><div className="progress p-85 laravel-bg"></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-info">
                  <span className="skill-icon figma-purple"><FaFigma /></span>
                  <span className="skill-name">Figma</span>
                </div>
                <div className="progress-bar"><div className="progress p-95 figma-bg"></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-info">
                  <span className="skill-icon react-cyan"><FaReact /></span>
                  <span className="skill-name">React</span>
                </div>
                <div className="progress-bar"><div className="progress p-80 react-bg"></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PORTFOLIO SECTION --- */}
      <section id="portofolio" className="portfolio-section">
        <div className="portfolio-header">
          <span className="section-tag">Portofolio</span>
          <h2 className="portfolio-title">Curious about what I've built?</h2>
          <p className="portfolio-subtitle">Dive into my portfolio!</p>
        </div>

        <div className="portfolio-grid">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="portfolio-card"
              onClick={() => setSelectedProject(project)}
            >
              <img src={project.img} alt={project.title} className="porto-img" />
              <div className="porto-overlay">
                <h3>{project.title}</h3>
                <span>View Details →</span>
              </div>
            </div>
          ))}
        </div>

        {selectedProject && (
          <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-modal" onClick={() => setSelectedProject(null)}>&times;</button>
              <img src={selectedProject.img} alt={selectedProject.title} className="modal-img" />
              <div className="modal-text">
                <h2>{selectedProject.title}</h2>
                <p>{selectedProject.desc}</p>
                <div className="modal-footer">
                  <button className="btn-get-started">Live Demo</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* --- CONTACT US SECTION --- */}
      <section id="contact" className="contact-section">
        <div className="contact-header">
          <h2 className="contact-title">Contact Us</h2>
          <p className="contact-subtitle">
            Got an idea or a project in mind? Let's talk and build something amazing together!
          </p>
        </div>

        <div className="contact-container">
          {/* Sisi Kiri: Form Input */}
          <div className="contact-form">
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="Your Name" className="form-input" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Your Email" className="form-input" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea placeholder="Your Message" rows="4" className="form-textarea"></textarea>
            </div>
            <button className="btn-send-message">Send Message</button>
          </div>

          {/* Sisi Kanan: Info Kontak */}
          <div className="contact-info">
            <h3 className="info-main-title">My Info</h3>
            
            <div className="info-detail-item">
              <div className="info-icon-box"><FaMapMarkerAlt /></div>
              <div className="info-text-box">
                <span className="info-label">Location</span>
                <p className="info-value">Jl. Pasirhayam, Cianjur, Jawa Barat</p>
              </div>
            </div>

            <div className="info-detail-item">
              <div className="info-icon-box"><FaEnvelope /></div>
              <div className="info-text-box">
                <span className="info-label">Email Address</span>
                <p className="info-value">herduthaza@gmail.com</p>
              </div>
            </div>

            <div className="info-detail-item">
              <div className="info-icon-box"><FaPhoneAlt /></div>
              <div className="info-text-box">
                <span className="info-label">Phone Number</span>
                <p className="info-value">+62 821-2766-4778</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;