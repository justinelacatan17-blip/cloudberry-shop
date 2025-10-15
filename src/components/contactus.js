import { useRef, useState } from "react";
import { sendEmail } from "../lib/email";

export default function Contact() {
  const contactFormRef = useRef(null);
  const [contactSending, setContactSending] = useState(false);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (contactSending) return;

    const form = contactFormRef.current;
    const name = form?.elements?.from_name?.value?.trim();
    const email = form?.elements?.from_email?.value?.trim();
    const message = form?.elements?.message?.value?.trim();
    const bot = form?.elements?.hp_field?.value;
    if (bot || !name || !email || !message) return;

    try {
      setContactSending(true);
      await sendEmail({ from_name: name, from_email: email, message, subject: "Cloudberry Website Contact" });
      form.reset();
      alert("Message sent! We'll get back to you soon. ✉️");
    } catch (err) {
      console.error(err);
      alert("Sorry, failed to send. Please try again.");
    } finally {
      setContactSending(false);
    }
  };

  return (
    <section id="contact" className="page contact-page">
      <div className="contact-card">
        <div className="contact-left">
          <h2 className="contact-title">Get in touch</h2>

          <dl className="contact-list">
            <dt>Email:</dt>
            <dd><a href="mailto:justinelacatan17@gmail.com" className="linklike">justinelacatan17@gmail.com</a></dd>
            <dt>Phone:</dt>
            <dd><a href="tel:+639312077546" className="linklike">+63 931 207 7546</a></dd>
            <dt>Address:</dt>
            <dd>
              Level 2, South Wing, <br />
              SM Mall of Asia, Seaside Blvd, Mall of Asia Complex, Pasay City, Metro Manila, <br />
              Philippines 1300
            </dd>
          </dl>

          <div className="contact-follow">
            <span>Follow us</span>
                <div className="contact-socials">
                    <a href="https://facebook.com/yourpage" target="_blank" rel="noreferrer" aria-label="Facebook" className="soc">f</a>
                    <a href="https://instagram.com/yourpage" target="_blank" rel="noreferrer" aria-label="Instagram" className="soc">ig</a>
                    <a href="https://youtube.com/@yourpage" target="_blank" rel="noreferrer" aria-label="YouTube" className="soc">yt</a>
                    <a href="https://dribbble.com/yourpage" target="_blank" rel="noreferrer" aria-label="Dribbble" className="soc">db</a>
                    <a href="https://x.com/yourpage" target="_blank" rel="noreferrer" aria-label="X" className="soc">x</a>
                </div>
          </div>
        </div>

        <form ref={contactFormRef} className="contact-form" onSubmit={handleContactSubmit}>
          <div className="row two">
            <label><span>Your Name</span><input name="from_name" type="text" placeholder="Your full name" required /></label>
            <label><span>Email address</span><input name="from_email" type="email" placeholder="Your email address" required /></label>
          </div>

          <label className="full">
            <span>Want to know more?</span>
            <textarea name="message" rows="6" placeholder="message" required />
          </label>

          <input type="text" name="hp_field" style={{ display: "none" }} tabIndex="-1" autoComplete="off" />
          <button type="submit" className="btn-send" disabled={contactSending}>{contactSending ? "Sending..." : "Send Message"}</button>
        </form>
      </div>
    </section>
  );
}
