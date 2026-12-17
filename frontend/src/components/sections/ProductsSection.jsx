import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, SectionIntro } from "./SectionUI";
import { getImageUrl } from "../../utils/landing";

export default function ProductsSection({products, loadingProducts, productsError, setForm}) {
  return (
    <section id="products" className="products-section section-pad">
          <div className="wrap">
            <div className="products-heading">
              <SectionIntro
                eyebrow="02 — OUR PRODUCTS"
                title={
                  <>
                    Discover Indonesian
                    <br />
                    <em>Craftsmanship.</em>
                  </>
                }
                text="A considered selection of Indonesian-made products, shaped by material, creativity, and local skill."
              />

              <Reveal>
                <p className="side-note">
                  From natural fibres to handmade details, we help
                  identify products and manufacturers based on your
                  requirements.
                </p>
              </Reveal>
            </div>

            <div className="product-grid">
              {loadingProducts ? (
                <p>Loading products...</p>
              ) : productsError ? (
                <p>{productsError}</p>
              ) : products.length === 0 ? (
                <p>Products will be available soon.</p>
              ) : (
                products.map((item, index) => {
                  const imageUrl = getImageUrl(item.image_url);

                  return (
                    <Reveal
                      key={item.id}
                      delay={index * 90}
                      className="product-card"
                    >
                      <div
                        className={`product-image product-image-${(index % 4) + 1}`}
                        style={
                          imageUrl
                            ? {
                                backgroundImage: `url("${imageUrl}")`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                              }
                            : {}
                        }
                      >
                        <span className="product-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="product-arrow">
                          <ArrowUpRight size={20} />
                        </span>
                      </div>

                      <div className="product-info">
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>

                        <a
                          href="#contact"
                          onClick={() =>
                            setForm((old) => ({
                              ...old,
                              requirement: item.title,
                            }))
                          }
                        >
                          Product inquiry <ArrowRight size={15} />
                        </a>
                      </div>
                    </Reveal>
                  );
                })
              )}
            </div>

            <Reveal className="products-note">
              <span>MADE BY LOCAL HANDS</span>
              <span className="note-rule" />
              <span>SELECTED WITH CARE</span>
            </Reveal>
          </div>
        </section>
  );
}
