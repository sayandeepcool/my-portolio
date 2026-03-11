import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (form.name.length < 2) newErrors.name = "Name must be at least 2 characters";
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(form.email)) newErrors.email = "Invalid email";
    if (form.subject.length < 5) newErrors.subject = "Subject must be at least 5 characters";
    if (form.message.length < 10) newErrors.message = "Message must be at least 10 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false);
    if (!validate()) return;

    setLoading(true);
    await new Promise((res) => setTimeout(res, 2000)); // simulate API
    setLoading(false);
    setSuccess(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-container">
          <div className="contact-info">
            <h3>Let's Work Together</h3>
            <p>
              I'm always interested in new opportunities and exciting projects. Whether you have a question or just want
              to say hi, feel free to reach out!
            </p>
            <div className="contact-methods">
              <div className="contact-method">
                <i className="fas fa-envelope"></i>
                <div>
                  <h4>Email</h4>
                  <p>sayandeep.roy@email.com</p>
                </div>
              </div>
              <div className="contact-method">
                <i className="fas fa-phone"></i>
                <div>
                  <h4>Phone</h4>
                  <p>+91 98765 43210</p>
                </div>
              </div>
              <div className="contact-method">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <h4>Location</h4>
                  <p>Kolkata, West Bengal, India</p>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {["name", "email", "subject", "message"].map((f) => (
              <div key={f} className="form-group">
                {f !== "message" ? (
                  <input
                    type={f === "email" ? "email" : "text"}
                    name={f}
                    placeholder={`Your ${f.charAt(0).toUpperCase() + f.slice(1)}`}
                    value={form[f]}
                    onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                  />
                ) : (
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="5"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                )}
                {errors[f] && <span className="error-message show">{errors[f]}</span>}
              </div>
            ))}
            <button type="submit" className={`btn btn-primary ${loading ? "loading" : ""}`} disabled={loading}>
              <span className="btn-text">Send Message</span>
              <span className="btn-loading">
                <i className="fas fa-spinner"></i> Sending...
              </span>
            </button>
            {success && (
              <div className="form-success show">
                <i className="fas fa-check-circle"></i>
                <p>Thank you! Your message has been sent successfully.</p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;