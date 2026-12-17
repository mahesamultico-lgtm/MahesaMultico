import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionIntro } from "./SectionUI";

export default function ProcessSection({stepsData, loadingSteps, stepsError}) {
  return (
    <section id="process" className="process-section section-pad">
          <div className="wrap process-layout">
            <div className="process-intro">
              <SectionIntro
                eyebrow="04 — HOW WE WORK"
                title={
                  <>
                    A Structured Approach
                    <br />
                    to <em>Sourcing & Trade.</em>
                  </>
                }
                text="A clear, coordinated journey designed to make sourcing conversations easier to navigate."
              />

              <Reveal>
                <a href="#contact" className="btn btn-dark">
                  Start a Conversation <ArrowUpRight size={16} />
                </a>
              </Reveal>
            </div>

            <div className="process-list">
              {loadingSteps ? (
                <p>Loading process...</p>
              ) : stepsError ? (
                <p>{stepsError}</p>
              ) : stepsData.length === 0 ? (
                <p>Process information will be available soon.</p>
              ) : (
                stepsData.map((item, index) => (
                  <Reveal
                    key={item.id}
                    delay={index * 80}
                    className="process-step"
                  >
                    <span className="step-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                    <ArrowUpRight
                      className="step-arrow"
                      size={19}
                    />
                  </Reveal>
                ))
              )}
            </div>
          </div>
        </section>
  );
}
