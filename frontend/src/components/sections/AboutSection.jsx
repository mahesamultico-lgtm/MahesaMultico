import { ArrowUpRight, Globe2, Leaf } from "lucide-react";
import { Reveal, SectionIntro } from "./SectionUI";

export default function AboutSection({ content }) {
  return (
    <section id="about" className="about-section section-pad">
          <div className="wrap about-grid">
            <Reveal className="about-visual">
              <div className="about-image" style={content?.image_url ? { backgroundImage: `url(${content.image_url})` } : undefined} />

              <div className="image-caption">
                <span>INDONESIAN CRAFT</span>
                <span>LOCAL KNOWLEDGE · GLOBAL REACH</span>
              </div>

              <div className="about-stamp">
                <Leaf size={22} />
                <span>
                  ROOTED IN
                  <br />
                  INDONESIA
                </span>
              </div>
            </Reveal>

            <div className="about-copy">
              <SectionIntro
                eyebrow={content?.subtitle || "01 — ABOUT MAHESA"}
                title={
                  <>
{content?.title ? content.title : <>More Than Sourcing.<br /><em>Building Trade Connections.</em></>}
                  </>
                }
                text={content?.description || "MAHESA MULTICO is an Indonesian trading company with an integrated sourcing management approach, focused on connecting local manufacturers and artisans with international buyers."}
              />

              <Reveal>
                <p className="body-copy">
{content?.content || "We work to identify suitable products, coordinate manufacturing partnerships, and facilitate trade processes that support business growth. By combining local product knowledge with market-oriented business coordination, we aim to create opportunities for Indonesian products to reach a wider global market."}
                </p>

                <div className="business-model">
                  <span className="model-icon">
                    <Globe2 size={21} />
                  </span>

                  <div>
                    <small>OUR BUSINESS MODEL</small>
                    <strong>
                      Trading Company with Integrated Sourcing
                      Management.
                    </strong>
                  </div>
                </div>

                <a href="#services" className="text-link">
                  Discover what we do <ArrowUpRight size={17} />
                </a>
              </Reveal>
            </div>
          </div>
        </section>
  );
}
