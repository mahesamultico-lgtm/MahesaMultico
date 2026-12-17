import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "./SectionUI";

export default function HeroSection({ content }) {
  return (
    <section id="home" className="hero-section">
          <div className="hero-photo" style={content?.image_url ? { backgroundImage: `url(${content.image_url})` } : undefined} />
          <div className="hero-shade" />

          <div className="hero-content wrap">
            <Reveal>
              <span className="hero-kicker">
                <span />
                {content?.subtitle || "INDONESIAN ORIGIN. GLOBAL OPPORTUNITIES."}
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1>
                {content?.title ? content.title : <>Connecting Indonesian<br /><em>Craftsmanship</em> to<br />Global Markets.</>}
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p>
{content?.description || "We connect international buyers with Indonesian manufacturers through integrated sourcing and trade management."}
              </p>
            </Reveal>

            <Reveal delay={300} className="hero-actions">
              <a className="btn btn-primary" href="#products">
                Explore Our Products <ArrowUpRight size={17} />
              </a>

              <a
                className="btn btn-outline-light"
                href="#partnership"
              >
                Become Our Partner <ArrowRight size={16} />
              </a>
            </Reveal>

            <Reveal delay={400} className="hero-footnote">
              <span>01 / 07</span>
              <span className="hero-line" />
              <span>DISCOVER THE MAHESA APPROACH</span>
            </Reveal>
          </div>

          <a
            href="#about"
            className="scroll-cue"
            aria-label="Scroll to About"
          >
            <ArrowDown size={17} />
          </a>

          <div className="hero-side-label">
            MADE IN INDONESIA <span>✳</span> SOURCED WITH PURPOSE
          </div>
        </section>
  );
}
