import { ArrowUpRight, PackageCheck } from "lucide-react";
import { Reveal, SectionIntro } from "./SectionUI";

export default function ServicesSection({servicesData, loadingServices, servicesError}) {
  return (
    <section id="services" className="services-section section-pad">
          <div className="wrap">
            <SectionIntro
              eyebrow="03 — OUR SERVICES"
              title={
                <>
                  One Partner. A More
                  <br />
                  <em>Connected Process.</em>
                </>
              }
              text="From finding the right product to coordinating the trade process, we help bring each part together."
            />

            <div className="services-grid">
              {loadingServices ? (
                <p>Loading services...</p>
              ) : servicesError ? (
                <p>{servicesError}</p>
              ) : servicesData.length === 0 ? (
                <p>Services will be available soon.</p>
              ) : (
                servicesData.map((item, index) => (
                  <Reveal
                    key={item.id}
                    delay={(index % 3) * 90}
                    className="service-card"
                  >
                    <span className="service-icon">
                      <PackageCheck
                        size={23}
                        strokeWidth={1.5}
                      />
                    </span>

                    <span className="service-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <span className="service-bottom">
                      <ArrowUpRight size={17} />
                    </span>
                  </Reveal>
                ))
              )}
            </div>

            <Reveal className="service-disclaimer">
              <span>*</span> Services involving manufacturing, export,
              and logistics are coordinated with relevant producers
              and third-party partners where applicable.
            </Reveal>
          </div>
        </section>
  );
}
