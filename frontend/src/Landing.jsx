import { useEffect, useState } from "react";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import ProductsSection from "./components/sections/ProductsSection";
import ServicesSection from "./components/sections/ServicesSection";
import ProcessSection from "./components/sections/ProcessSection";
import PartnershipSection from "./components/sections/PartnershipSection";
import ContactSection from "./components/sections/ContactSection";
import useLandingData from "./hooks/useLandingData";
import useInquiryForm from "./hooks/useInquiryForm";

const FONT_FALLBACKS = {
  "DM Sans": '"DM Sans", Arial, sans-serif', Inter: '"Inter", Arial, sans-serif',
  Poppins: '"Poppins", Arial, sans-serif', Roboto: '"Roboto", Arial, sans-serif',
  Montserrat: '"Montserrat", Arial, sans-serif', "Plus Jakarta Sans": '"Plus Jakarta Sans", Arial, sans-serif',
  Lato: '"Lato", Arial, sans-serif', "Open Sans": '"Open Sans", Arial, sans-serif',
  Nunito: '"Nunito", Arial, sans-serif', "Nunito Sans": '"Nunito Sans", Arial, sans-serif',
  Raleway: '"Raleway", Arial, sans-serif', "Work Sans": '"Work Sans", Arial, sans-serif',
  Manrope: '"Manrope", Arial, sans-serif', Outfit: '"Outfit", Arial, sans-serif',
  Rubik: '"Rubik", Arial, sans-serif', Ubuntu: '"Ubuntu", Arial, sans-serif',
  Barlow: '"Barlow", Arial, sans-serif', Figtree: '"Figtree", Arial, sans-serif',
  Urbanist: '"Urbanist", Arial, sans-serif', Lexend: '"Lexend", Arial, sans-serif',
  "Space Grotesk": '"Space Grotesk", Arial, sans-serif', Syne: '"Syne", Arial, sans-serif',
  Sora: '"Sora", Arial, sans-serif', "Albert Sans": '"Albert Sans", Arial, sans-serif',
  Archivo: '"Archivo", Arial, sans-serif', "Bodoni Moda": '"Bodoni Moda", Georgia, serif',
  "Playfair Display": '"Playfair Display", Georgia, serif',
  "Cormorant Garamond": '"Cormorant Garamond", Georgia, serif',
  "Instrument Serif": '"Instrument Serif", Georgia, serif', "DM Serif Display": '"DM Serif Display", Georgia, serif',
  "Libre Baskerville": '"Libre Baskerville", Georgia, serif', Prata: '"Prata", Georgia, serif',
  Merriweather: '"Merriweather", Georgia, serif', Lora: '"Lora", Georgia, serif',
  "PT Serif": '"PT Serif", Georgia, serif', "Bodoni Moda SC": '"Bodoni Moda SC", Georgia, serif',
  "GFS Didot": '"GFS Didot", Georgia, serif', Newsreader: '"Newsreader", Georgia, serif',
  Fraunces: '"Fraunces", Georgia, serif', Cormorant: '"Cormorant", Georgia, serif',
  Oswald: '"Oswald", Impact, sans-serif', "Bebas Neue": '"Bebas Neue", Impact, sans-serif',
  Anton: '"Anton", Impact, sans-serif', "Archivo Black": '"Archivo Black", Impact, sans-serif',
  "Abril Fatface": '"Abril Fatface", Georgia, serif', "Roboto Mono": '"Roboto Mono", monospace',
  "Space Mono": '"Space Mono", monospace', "IBM Plex Mono": '"IBM Plex Mono", monospace',
};

export default function Landing() {
  const [active, setActive] = useState("home");
  const [siteFont, setSiteFont] = useState("DM Sans");

  useEffect(() => {
    let cancelled = false;
    fetch("http://localhost:5000/api/public/site_settings")
      .then((response) => {
        if (!response.ok) throw new Error("Gagal mengambil pengaturan font");
        return response.json();
      })
      .then((result) => {
        if (cancelled || result.status !== "success") return;
        const setting = Array.isArray(result.data)
          ? result.data.find((item) => item.setting_key === "font_family")
          : null;
        if (setting && (FONT_FALLBACKS[setting.setting_value] || setting.setting_value)) {
          setSiteFont(setting.setting_value);
        }
      })
      .catch((error) => console.warn("Website appearance:", error));
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const oldLink = document.getElementById("mahesa-public-font");
    if (oldLink) oldLink.remove();

    const link = document.createElement("link");
    link.id = "mahesa-public-font";
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(siteFont).replace(/%20/g, "+")}:wght@400;500;600;700&display=swap`;
    document.head.appendChild(link);
  }, [siteFont]);
  const { data, loading, errors } = useLandingData();
  const inquiry = useInquiryForm();
  const homeContent = data.page_sections.find((item) => item.section_key === "home_hero" && Number(item.is_visible) === 1);
  const aboutContent = data.page_sections.find((item) => item.section_key === "about" && Number(item.is_visible) === 1);

  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id]")];
    const revealEls = document.querySelectorAll(".reveal");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      revealEls.forEach(el => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(el => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));

    const progress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--scroll-progress", `${max > 0 ? (window.scrollY / max) * 100 : 0}%`);
    };
    window.addEventListener("scroll", progress, { passive: true });
    progress();

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener("scroll", progress);
    };
  }, [data.products, data.services, data.process_steps, data.partnerships, data.page_sections]);

  return (
    <div className="public-site" style={{ "--site-font": FONT_FALLBACKS[siteFont] || FONT_FALLBACKS["DM Sans"] }}>
      <div className="scroll-progress" aria-hidden="true" />
      <Header active={active} />
      <main>
        <HeroSection content={homeContent} />
        <AboutSection content={aboutContent} />
        <ProductsSection products={data.products} loadingProducts={loading.products} productsError={errors.products} setForm={inquiry.setForm} />
        <ServicesSection servicesData={data.services} loadingServices={loading.services} servicesError={errors.services} />
        <ProcessSection stepsData={data.process_steps} loadingSteps={loading.process_steps} stepsError={errors.process_steps} />
        <PartnershipSection partnershipsData={data.partnerships} loadingPartnerships={loading.partnerships} partnershipsError={errors.partnerships} setForm={inquiry.setForm} />
        <ContactSection {...inquiry} />
      </main>
      <Footer />
    </div>
  );
}
