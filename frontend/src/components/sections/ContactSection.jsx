import { Globe2, Mail, MapPin, Send } from "lucide-react";
import { Reveal, SectionIntro } from "./SectionUI";

export default function ContactSection({form, update, submitInquiry, sending, sent, formError}) {
  return (
    <section id="contact" className="contact-section section-pad">
          <div className="wrap contact-layout">
            <div className="contact-copy">
              <SectionIntro
                eyebrow="06 — CONTACT US"
                title={
                  <>
                    Let's Start a
                    <br />
                    <em>Business Conversation.</em>
                  </>
                }
                text="Whether you are looking for Indonesian products or seeking international market opportunities, we would be glad to hear from you."
              />

              <Reveal className="contact-details">
                <div>
                  <MapPin size={19} />
                  <span>
                    <small>LOCATION</small>
                    <strong>Indonesia</strong>
                  </span>
                </div>

                <div>
                  <Mail size={19} />
                  <span>
                    <small>EMAIL</small>
                    <strong>Business email to be confirmed</strong>
                  </span>
                </div>

                <div>
                  <Globe2 size={19} />
                  <span>
                    <small>BUSINESS ENQUIRIES</small>
                    <strong>
                      International Buyers · Manufacturers · Partners
                    </strong>
                  </span>
                </div>
              </Reveal>
            </div>

            <Reveal className="inquiry-panel">
              <div className="form-heading">
                <span>GET IN TOUCH</span>
                <h3>Tell us what you're looking for.</h3>
                <p>
                  Share a few details and start a conversation with
                  our team.
                </p>
              </div>

              <form onSubmit={submitInquiry}>
                <label>
                  Inquiry type
                  <select
                    name="type"
                    value={form.type}
                    onChange={update}
                    required
                  >
                    <option>International Buyer</option>
                    <option>Manufacturer / Supplier</option>
                    <option>Business Partner</option>
                    <option>General Inquiry</option>
                  </select>
                </label>

                <div className="form-row">
                  <label>
                    Full name
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={update}
                      placeholder="Your name"
                    />
                  </label>

                  <label>
                    Company name
                    <input
                      name="company"
                      value={form.company}
                      onChange={update}
                      placeholder="Company (optional)"
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label>
                    Country
                    <input
                      required
                      name="country"
                      value={form.country}
                      onChange={update}
                      placeholder="Your country"
                    />
                  </label>

                  <label>
                    Email address
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={update}
                      placeholder="you@company.com"
                    />
                  </label>
                </div>

                <label>
                  Product / requirement
                  <input
                    name="requirement"
                    value={form.requirement}
                    onChange={update}
                    placeholder="What are you looking for?"
                  />
                </label>

                <label>
                  Message
                  <textarea
                    required
                    name="message"
                    value={form.message}
                    onChange={update}
                    placeholder="Tell us a little about your inquiry..."
                    rows="4"
                  />
                </label>

                <button
                  className="btn btn-dark submit-btn"
                  type="submit"
                  disabled={sending}
                >
                  {sending ? "Sending..." : "Send Inquiry"}
                  <Send size={16} />
                </button>

                {sent && (
                  <p className="form-notice" role="status">
                    Thank you! Your inquiry has been submitted
                    successfully.
                  </p>
                )}

                {formError && (
                  <p className="form-notice" role="alert">
                    {formError}
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </section>
  );
}
