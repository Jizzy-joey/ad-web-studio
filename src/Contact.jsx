
import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus("sending");

    const formData = new FormData(event.target);

    try {
      const response = await fetch(
        "https://formspree.io/f/moewqylg",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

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

  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        {/* Contact Information */}
        <div className="contact-info">

          <p className="contact-tag">GET IN TOUCH</p>

          <h2>
            Let's Build Something <span>Great.</span>
          </h2>

          <p className="contact-description">
            Have a project in mind? Need a website for your business?
            We'd love to hear from you. Let's discuss how we can help.
          </p>

          <div className="contact-details">

            <p>
              <strong>Email:</strong> adrenaline.adwebstudio@gmail.com
            </p>

            <p>
              <strong>Location:</strong> Nigeria
            </p>

            <p>
              <strong>Availability:</strong> Open for new projects
            </p>

            <a
              href="https://wa.me/2349028876247?text=Hello%20AD.WEB%20STUDIO%2C%20I%27m%20interested%20in%20your%20web%20development%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="contact-whatsapp"
            >
              Chat with us on WhatsApp
            </a>

          </div>

        </div>

        {/* Contact Form */}
        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <div className="form-group">
            <label htmlFor="name">Your Name</label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Your Email</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>

            <input
              type="text"
              id="subject"
              name="subject"
              placeholder="What is your project about?"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message</label>

            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Tell us about your project..."
              required
            />
          </div>

          <button
            type="submit"
            className="contact-btn"
            disabled={status === "sending"}
          >
            {status === "sending"
              ? "Sending..."
              : "Send Message"}
          </button>

          {/* Success Message */}
          {status === "success" && (
            <p className="form-success" role="status">
              ✓ Message sent successfully! We'll get back to you soon.
            </p>
          )}

          {/* Error Message */}
          {status === "error" && (
            <p className="form-error" role="alert">
              Something went wrong. Please try again.
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contact;
