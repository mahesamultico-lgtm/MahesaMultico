import { ArrowUpRight, Check, Globe2, Handshake } from "lucide-react";
import { Reveal, SectionIntro } from "./SectionUI";
import { getPartnershipFeatures, getPartnershipHref } from "../../utils/landing";

export default function PartnershipSection({partnershipsData, loadingPartnerships, partnershipsError, setForm}) {
  return (
    <section
          id="partnership"
          className="partnership-section section-pad"
        >
          <div className="wrap">
            <SectionIntro
              eyebrow="05 — PARTNERSHIP OPPORTUNITIES"
              title={
                <>
                  Good Trade Starts
                  <br />
                  with <em>Good Connections.</em>
                </>
              }
              text="Whether you are sourcing Indonesian products or looking to reach new markets, let's explore how we can work together."
              light
            />

            <div className="partner-grid">
              {loadingPartnerships ? (
                <p>Loading partnership opportunities...</p>
              ) : partnershipsError ? (
                <p>{partnershipsError}</p>
              ) : partnershipsData.length === 0 ? (
                <p>Partnership opportunities will be available soon.</p>
              ) : (
                partnershipsData.map((item, index) => {
                  const audience = String(item.audience || "").toLowerCase();
                  const isBuyer = audience.includes("buyer");
                  const features = getPartnershipFeatures(item.features);
                  const Icon = isBuyer ? Globe2 : Handshake;
                  const cardClass = isBuyer ? "buyer-card" : "maker-card";
                  const href = getPartnershipHref(item.cta_target);
                  const isExternal = /^https?:\/\//i.test(href);

                  return (
                    <Reveal
                      key={item.id || `${item.audience || "partnership"}-${index}`}
                      delay={index * 130}
                      className={`partner-card ${cardClass}`}
                    >
                      <span className="partner-label">
                        {item.audience || "PARTNERSHIP OPPORTUNITY"}
                      </span>

                      <Icon className="partner-icon" size={30} />

                      <h3>{item.title}</h3>
                      <p>{item.description}</p>

                      {features.length > 0 && (
                        <ul>
                          {features.map((feature, featureIndex) => (
                            <li key={`${item.id || index}-feature-${featureIndex}`}>
                              <Check size={15} /> {feature}
                            </li>
                          ))}
                        </ul>
                      )}

                      <a
                        href={href}
                        className="partner-link"
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        onClick={() => {
                          if (href === "#contact") {
                            setForm((old) => ({
                              ...old,
                              type: isBuyer
                                ? "International Buyer"
                                : "Manufacturer / Supplier",
                            }));
                          }
                        }}
                      >
                        {item.cta_label || "Learn More"} <ArrowUpRight size={17} />
                      </a>
                    </Reveal>
                  );
                })
              )}
            </div>
          </div>
        </section>
  );
}
