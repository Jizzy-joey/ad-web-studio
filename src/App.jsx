
import { useState } from "react";
import './App.css'
import Contact from "./Contact";
import Footer from "./Footer";

function App() {
  const [status, setStatus] = useState("idle");

const handleSubmit = async (event) => {
  event.preventDefault();

  setStatus("sending");

  const formData = new FormData(event.target);

  try {
    const response = await fetch("https://formspree.io/f/moewqylg", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      setStatus("success");
      event.target.reset();
    } else {
      setStatus("error");
    }
  } catch (error) {
    setStatus("error");
  }
};

const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>

      {/* Navigation */}
      
<nav className="navbar">
  <a
  href="#home"
  className="brand"
  onClick={() => setMenuOpen(false)}
  >
  <img
    src={`${import.meta.env.BASE_URL}branding/logo-light.svg`}
    alt="AD.WEB STUDIO"
    className="brand-logo"
  />
  </a>
  <div className={`nav-links ${menuOpen ? "active" : ""}`}>
    <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
    <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
    <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
    <a href="#work" onClick={() => setMenuOpen(false)}>Our Work</a>
    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
  </div>

  <a
    href="#contact"
    className="nav-cta"
    onClick={() => setMenuOpen(false)}
  >
    Let's Talk <span>↗</span>
  </a>

  <button
    className={`hamburger ${menuOpen ? "open" : ""}`}
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Toggle navigation menu"
    aria-expanded={menuOpen}
  >
    <span></span>
    <span></span>
    <span></span>
  </button>
</nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">

        {/* Animated Background Video */}
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="/technology-bg.jpeg"
        >
          <source
            src="/technology-loop.mp4"
            type="video/mp4"
          />
        </video>

        {/* Dark Overlay */}
        <div className="hero-overlay"></div>


        {/* Hero Content */}
        <div className="hero-content">

          <p className="hero-label">
            <span className="status-dot"></span>
            CREATIVE DIGITAL STUDIO
          </p>

          <h1>
            We build digital
            <br />
            experiences with
            <br />
            <span>purpose.</span>
          </h1>

          <p className="hero-description">
            We design and develop modern websites that
            help businesses stand out, connect with
            customers and grow in the digital world.
          </p>

          <div className="hero-buttons">

            <a href="#work" className="primary-btn">
              View Selected Work <span>↗</span>
            </a>

            <a href="#contact" className="secondary-btn">
              Start a Project
            </a>

          </div>

        </div>


        {/* Hero Footer */}
        <div className="hero-footer">
          <span>
            DESIGN · DEVELOPMENT · DIGITAL
          </span>

          <span>
            CREATIVE SOLUTIONS FOR GROWING BUSINESSES
          </span>
        </div>

      </section>

{/* About Section */}
<section className="about-section" id="about">

  <div className="about-label">
    <span>01 / WHO WE ARE</span>
    <span>ABOUT AD-WEB STUDIO</span>
  </div>

  <div className="about-content">

    <div className="about-heading">
      <p className="section-tag">MORE THAN JUST WEBSITES</p>

      <h2>
        We turn ideas into
        <br />
        <span>digital experiences.</span>
      </h2>
    </div>

    <div className="about-description">
      <p>
        AD-Web Studio is a creative web development studio
        focused on helping businesses build a stronger
        presence online.
      </p>

      <p>
        From modern business websites to e-commerce
        experiences, we combine thoughtful design,
        practical functionality and technology to create
        digital solutions that make a difference.
      </p>

      <a href="#services" className="about-link">
        Discover what we do <span>↗</span>
      </a>
    </div>

  </div>

  <div className="about-bottom">
    <span>CREATIVITY</span>
    <span>TECHNOLOGY</span>
    <span>FUNCTIONALITY</span>
    <span>RESULTS</span>
  </div>

</section>

{/* Services Section */}
<section className="services-section" id="services">

  <div className="services-top">
    <p className="section-tag">02 / WHAT WE DO</p>
    <p className="services-intro">
      DIGITAL SOLUTIONS BUILT AROUND YOUR BUSINESS.
    </p>
  </div>

  <div className="services-heading">
    <h2>
      What we bring
      <br />
      <span>to the table.</span>
    </h2>

    <p>
      We combine creativity, technology and functionality
      to help businesses make their mark online.
    </p>
  </div>

  <div className="services-grid">

    {/* Service 1 */}
    <article className="service-card">
      <span className="service-number">01</span>

      <div className="service-icon">↗</div>

      <h3>Website Design & Development</h3>

      <p>
        Professional, responsive websites designed to
        showcase your brand, attract customers and
        establish your online presence.
      </p>

      <a href="#contact">
        Explore Service <span>↗</span>
      </a>
    </article>

    {/* Service 2 */}
    <article className="service-card">
      <span className="service-number">02</span>

      <div className="service-icon">◈</div>

      <h3>E-commerce Development</h3>

      <p>
        Functional online stores with product catalogues,
        shopping carts and convenient checkout experiences
        that make selling online easier.
      </p>

      <a href="#contact">
        Explore Service <span>↗</span>
      </a>
    </article>

    {/* Service 3 */}
    <article className="service-card">
      <span className="service-number">03</span>

      <div className="service-icon">⌘</div>

      <h3>Website Maintenance & Tech Support</h3>

      <p>
        Keep your website running smoothly with updates,
        troubleshooting, improvements and reliable
        technical support.
      </p>

      <a href="#contact">
        Explore Service <span>↗</span>
      </a>
    </article>

  </div>

</section>

{/* Portfolio Section */}
<section className="work-section" id="work">

  <div className="work-top">
    <p className="section-tag">03 / SELECTED WORK</p>
    <p className="work-intro">
      A SELECTION OF OUR DIGITAL PROJECTS
    </p>
  </div>

  <div className="work-heading">
    <h2>
      Ideas brought
      <br />
      <span>to life.</span>
    </h2>

    <p>
      Every project is an opportunity to create
      something meaningful. Explore some of the
      work we've been developing.
    </p>
  </div>

  <div className="work-grid">

    {/* KennyScents */}
    <article className="work-card">

      <div className="work-image kennyscent-image">
        <div className="work-placeholder">
          <span>KENNYSCENT</span>
          <h3>Smell Good.<br />Feel Special.</h3>
          <p>PERFUMES · GIFTS · CONFECTIONERY</p>
        </div>
        <span className="work-view">↗</span>
      </div>
      <div className="work-details">
      <div>
        <h3>KennyScents & Confectionery</h3>
        <p>E-commerce Website Development</p>

    <a
      href="https://jizzy-joey.github.io/Kennyscent-website/"
      className="project-link"
      target="_blank"
      rel="noopener noreferrer"
    >
      View Live Website ↗
    </a>
  </div>

  <span className="work-category">01 / 02</span>
</div>


    </article>

    {/* SnoopCollections */}
    <article className="work-card">

      <div className="work-image snoop-image">
        <div className="work-placeholder">
          <span>SNOOPCOLLECTIONS</span>
          <h3>Step Into<br />Your Style.</h3>
          <p>FOOTWEAR · STYLE · COLLECTIONS</p>
        </div>
        <span className="work-view">↗</span>
      </div>

      <div className="work-details">
        <div>
          <h3>SnoopCollections</h3>
          <p>Footwear E-commerce Project</p>
          <a
      href="https://snoopcollections-s4km.vercel.app"
      className="project-link"
      target="_blank"
      rel="noopener noreferrer"
    >
      View Live Website ↗
    </a>
        </div>
        <span className="work-category">02 / 02</span>
      </div>

    </article>

  </div>

</section>

{/* Process Section */}
<section className="process-section" id="process">

  <div className="process-top">
    <p className="section-tag">04 / HOW WE WORK</p>
    <p className="process-intro">
      FROM FIRST CONVERSATION TO FINAL DELIVERY.
    </p>
  </div>

  <div className="process-heading">
    <h2>
      A clear process.
      <br />
      <span>Meaningful results.</span>
    </h2>

    <p>
      Great websites start with understanding.
      Our process keeps every project organised,
      collaborative and focused on your goals.
    </p>
  </div>

  <div className="process-grid">

    <article className="process-card">
      <span className="process-number">01</span>
      <h3>Discovery</h3>
      <p>
        We learn about your business, your audience
        and what you want your website to achieve.
      </p>
    </article>

    <article className="process-card">
      <span className="process-number">02</span>
      <h3>Planning & Design</h3>
      <p>
        We plan the structure, layout and visual
        direction of your website before development.
      </p>
    </article>

    <article className="process-card">
      <span className="process-number">03</span>
      <h3>Development</h3>
      <p>
        We bring the design to life, building
        responsive pages and the functionality
        your business needs.
      </p>
    </article>

    <article className="process-card">
      <span className="process-number">04</span>
      <h3>Launch & Support</h3>
      <p>
        After testing and approval, we prepare
        your website for launch and provide
        agreed technical support.
      </p>
    </article>

  </div>

</section>

<Contact />
<Footer />

    </main>
  )
}

export default App
