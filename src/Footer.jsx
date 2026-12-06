
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-section">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
        <a href="#home" className="footer-logo">
            <img
            src={`${import.meta.env.BASE_URL}branding/logo-light.svg`}
            alt="AD.WEB STUDIO"
            className="footer-brand-logo"/>
        </a>


          <p>
            We create modern, responsive and professional
            websites that help businesses grow and stand out
            in the digital world.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Our Services</a>
          <a href="#work">Our Work</a>
          <a href="#contact">Contact Us</a>
        </div>

        {/* Services */}
        <div className="footer-links">
          <h3>Our Services</h3>

          <a href="#services">Web Development</a>
          <a href="#services">Website Redesign</a>
          <a href="#services">Responsive Design</a>
          <a href="#services">Business Websites</a>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Get In Touch</h3>

          <p>Nigeria</p>

          <a href="mailto:adrenaline.adwebstudio@gmail.com">
           adrenaline.adwebstudio@gmail.com
          </a>

          <a
            href="https://wa.me/2349028876247"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp: +234 902 887 6247
          </a>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} AD.WEB STUDIO.
          All Rights Reserved.
        </p>

        <p>
          Designed & Developed by AD.WEB STUDIO
        </p>

      </div>

    </footer>
  );
}

export default Footer;
