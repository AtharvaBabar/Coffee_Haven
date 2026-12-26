import { useState } from "react";
import { Mail, MapPin, Clock, Phone, Send } from "lucide-react";
import API_BASE_URL from "../config/api";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update the form whenever the user types.
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setStatus("");
    setStatusType("");
  };

  // Submit the contact form to the Express backend.
  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);
    setStatus("");
    setStatusType("");

    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      // Handle unsuccessful API responses.
      if (!response.ok) {
        throw new Error(result.message || "Unable to send your message.");
      }

      // Display success and clear the form.
      setStatus(result.message);
      setStatusType("success");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      // Display an error if the request fails.
      setStatus(error.message || "Something went wrong. Please try again.");
      setStatusType("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="contact-page">
      {/* Contact introduction */}
      <section className="contact-hero">
        <span className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</span>

        <h1>
          Let's Start a <span>Conversation.</span>
        </h1>

        <p>
          Have a question, suggestion or simply want to say hello? Drop us a
          message. We'd love to connect.
        </p>
      </section>

      {/* Contact information and form */}
      <section className="contact-section">
        <div className="contact-info">
          <span className="eyebrow">GET IN TOUCH</span>

          <h2>
            We'd Love to
            <br />
            Hear <span>From You.</span>
          </h2>

          <p className="contact-description">
            Whether you have a question about our coffee, need assistance or
            want to share your experience, we're here to help.
          </p>

          <div className="contact-detail">
            <div className="contact-icon">
              <Mail size={21} />
            </div>
            <div>
              <h4>Email Us</h4>
              <span>hello@coffeehaven.example</span>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon">
              <Phone size={21} />
            </div>
            <div>
              <h4>Call Us</h4>
              <span>Phone number coming soon</span>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon">
              <MapPin size={21} />
            </div>
            <div>
              <h4>Visit Us</h4>
              <span>Our café location will be announced soon.</span>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon">
              <Clock size={21} />
            </div>
            <div>
              <h4>Opening Hours</h4>
              <span>Monday – Sunday, 9:00 AM – 10:00 PM</span>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <span className="eyebrow">SEND US A MESSAGE</span>
          <h3>Write to Us</h3>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                maxLength={254}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="What is this regarding?"
                value={formData.subject}
                onChange={handleChange}
                maxLength={150}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                maxLength={2000}
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              <Send size={17} />
            </button>

            {status && (
              <p
                className={
                  statusType === "success" ? "form-success" : "form-error"
                }
                role={statusType === "error" ? "alert" : "status"}
              >
                {status}
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;
