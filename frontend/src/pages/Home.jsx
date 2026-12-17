
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

import {
  ArrowRight,
  Building2,
  ShieldCheck,
  Handshake,
  CheckCircle2,
  BriefcaseBusiness,
  Factory,
  Truck,
  Settings,
} from "lucide-react";

// ==========================================
// DEFAULT HERO
// Digunakan jika data CMS belum tersedia
// ==========================================

const DEFAULT_HERO = {
  title: "Building Trust.\nCreating Value.",
  subtitle: "WELCOME TO MAHESA MULTICO",
  description:
    "Mahesa Multico berkomitmen menghadirkan solusi bisnis yang profesional, berkualitas, dan dapat diandalkan untuk mendukung pertumbuhan bisnis serta membangun kemitraan jangka panjang.",
  image_url:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=90",
  button_primary_label: "Discover More",
  button_primary_target: "/#about",
  button_secondary_label: "Contact Us",
  button_secondary_target: "/#contact",
  carousel_interval: 5,
};

// ==========================================
// API IMAGE CONFIGURATION
// ==========================================

const API_ORIGIN = (
  api.defaults.baseURL || "http://localhost:5000/api"
).replace(/\/api\/?$/, "");

function getHeroImage(url) {
  if (!url) {
    return DEFAULT_HERO.image_url;
  }

  if (/^https?:\/\//i.test(url)) {
    return url;
  }

  return `${API_ORIGIN}${url.startsWith("/") ? "" : "/"}${url}`;
}

// ==========================================
// HERO BUTTON COMPONENT
// ==========================================

function HeroButton({ label, target, primary = false }) {
  if (!label) return null;

  const destination =
    target || (primary ? "/#about" : "/#contact");

  const className = primary
    ? "inline-flex items-center gap-2 rounded-lg bg-amber-500 px-7 py-4 font-bold text-slate-950 transition hover:bg-amber-400"
    : "inline-flex items-center gap-2 rounded-lg border border-white/60 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-slate-900";

  const content = (
    <>
      {label}
      {primary && <ArrowRight size={19} />}
    </>
  );

  if (/^https?:\/\//i.test(destination)) {
    return (
      <a
        href={destination}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={destination} className={className}>
      {content}
    </Link>
  );
}

// ==========================================
// ADVANTAGES DATA
// ==========================================

const advantages = [
  {
    icon: ShieldCheck,
    title: "Trusted Partnership",
    description:
      "Membangun hubungan kerja sama yang kuat berdasarkan kepercayaan, integritas, dan profesionalisme.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Professional Service",
    description:
      "Memberikan pelayanan profesional dengan memperhatikan kualitas dan kebutuhan setiap pelanggan.",
  },
  {
    icon: Handshake,
    title: "Long-Term Value",
    description:
      "Mengutamakan kerja sama jangka panjang untuk menciptakan nilai dan pertumbuhan bersama.",
  },
];

// ==========================================
// SERVICES DATA
// ==========================================

const services = [
  {
    icon: Factory,
    title: "Industrial Solutions",
    description:
      "Solusi kebutuhan industri untuk mendukung operasional bisnis.",
  },
  {
    icon: Truck,
    title: "Supply & Distribution",
    description:
      "Dukungan pengadaan dan distribusi untuk kebutuhan perusahaan.",
  },
  {
    icon: Settings,
    title: "Business Solutions",
    description:
      "Solusi bisnis yang disesuaikan dengan kebutuhan dan tujuan perusahaan.",
  },
];

// ==========================================
// PROJECTS DATA
// ==========================================

const projects = [
  {
    title: "Industrial Project",
    category: "Industrial Solutions",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Warehouse & Logistics",
    category: "Supply & Distribution",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Business Development",
    category: "Business Solutions",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
  },
];

// ==========================================
// HOME COMPONENT
// ==========================================

export default function Home() {
  const [heroSlides, setHeroSlides] = useState([
    DEFAULT_HERO,
  ]);

  const [activeSlide, setActiveSlide] = useState(0);

  // ========================================
  // FETCH HERO CONTENT FROM CMS
  // ========================================

  useEffect(() => {
    let isMounted = true;

    const fetchHeroSlides = async () => {
      try {
        const response = await api.get(
          "/public/page_sections",
          {
            params: {
              section_key: "home",
            },
          }
        );

        const data = response.data?.data;

        if (
          isMounted &&
          Array.isArray(data) &&
          data.length > 0
        ) {
          setHeroSlides(data);
          setActiveSlide(0);
        }
      } catch (error) {
        console.error(
          "Gagal mengambil konten Hero Home:",
          error
        );
      }
    };

    fetchHeroSlides();

    return () => {
      isMounted = false;
    };
  }, []);

  const activeHero =
    heroSlides[activeSlide] || DEFAULT_HERO;

  // ========================================
  // HERO AUTO SLIDER
  // ========================================

  useEffect(() => {
    if (heroSlides.length <= 1) {
      return;
    }

    const seconds = Math.max(
      1,
      Number(activeHero.carousel_interval) || 5
    );

    const timer = setInterval(() => {
      setActiveSlide(
        (current) => (current + 1) % heroSlides.length
      );
    }, seconds * 1000);

    return () => clearInterval(timer);
  }, [
    heroSlides,
    activeSlide,
    activeHero.carousel_interval,
  ]);

  // ========================================
  // MAIN RENDER
  // ========================================

  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* ==================================
          HERO SECTION - CMS DYNAMIC
      ================================== */}

      <section className="relative flex min-h-[650px] items-center bg-slate-950">

        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-700"
          style={{
            backgroundImage: `url("${getHeroImage(
              activeHero.image_url
            )}")`,
          }}
        />

        <div className="absolute inset-0 bg-slate-950/75" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28">

          <div className="max-w-3xl">

            <span className="mb-6 inline-block rounded-full border border-amber-400/50 px-5 py-2 text-sm font-semibold tracking-wider text-amber-400">
              {activeHero.subtitle ||
                DEFAULT_HERO.subtitle}
            </span>

            <h1 className="whitespace-pre-line text-4xl font-extrabold leading-tight text-white md:text-6xl">
              {activeHero.title ||
                DEFAULT_HERO.title}
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200 md:text-lg">
              {activeHero.description ||
                DEFAULT_HERO.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <HeroButton
                label={
                  activeHero.button_primary_label ||
                  DEFAULT_HERO.button_primary_label
                }
                target={
                  activeHero.button_primary_target
                }
                primary
              />

              <HeroButton
                label={
                  activeHero.button_secondary_label ||
                  DEFAULT_HERO.button_secondary_label
                }
                target={
                  activeHero.button_secondary_target
                }
              />

            </div>

            {/* SLIDER INDICATORS */}

            {heroSlides.length > 1 && (
              <div className="mt-10 flex items-center gap-3">

                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.id || index}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Tampilkan slide ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeSlide === index
                        ? "w-10 bg-amber-400"
                        : "w-3 bg-white/50 hover:bg-white"
                    }`}
                  />
                ))}

              </div>
            )}

          </div>

        </div>

      </section>

      {/* ==================================
          COMPANY INTRODUCTION
      ================================== */}

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">

        <div className="relative">

          <img
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85"
            alt="Mahesa Multico business environment"
            className="h-[420px] w-full rounded-2xl object-cover shadow-xl"
          />

          <div className="absolute -bottom-6 -right-4 hidden rounded-xl bg-amber-500 p-7 shadow-xl md:block">

            <Building2
              size={42}
              className="text-slate-950"
            />

            <p className="mt-3 text-lg font-extrabold text-slate-950">
              Business
            </p>

            <p className="text-sm font-medium text-slate-800">
              Partnership
            </p>

          </div>

        </div>

        <div>

          <p className="font-bold uppercase tracking-widest text-amber-600">
            About Our Company
          </p>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">
            Growing Together Through
            <span className="text-amber-600">
              {" "}Quality & Trust
            </span>
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Mahesa Multico hadir sebagai perusahaan yang
            berorientasi pada kualitas pelayanan, profesionalisme,
            dan hubungan bisnis yang berkelanjutan.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Kami percaya bahwa keberhasilan bisnis dibangun
            melalui komitmen, kepercayaan, dan kemampuan
            memberikan solusi yang tepat bagi setiap mitra.
          </p>

          <div className="mt-7 space-y-4">

            {[
              "Mengutamakan kualitas pelayanan",
              "Membangun kemitraan profesional",
              "Berorientasi pada kepuasan pelanggan",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >

                <CheckCircle2
                  size={21}
                  className="shrink-0 text-amber-500"
                />

                <span className="font-medium text-slate-700">
                  {item}
                </span>

              </div>
            ))}

          </div>

          <Link
            to="/#about"
            className="mt-9 inline-flex items-center gap-2 font-bold text-amber-600 transition hover:gap-4"
          >
            Learn More About Us
            <ArrowRight size={19} />
          </Link>

        </div>

      </section>

      {/* ==================================
          ADVANTAGES
      ================================== */}

      <section className="bg-slate-50 px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <p className="font-bold uppercase tracking-widest text-amber-600">
              Why Choose Us
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
              What Makes Us Different
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Kami berkomitmen memberikan nilai terbaik melalui
              pelayanan dan hubungan bisnis yang berkualitas.
            </p>

          </div>

          <div className="grid gap-7 md:grid-cols-3">

            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-100 bg-white p-9 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >

                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                    <Icon size={32} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {item.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==================================
          SERVICES PREVIEW
      ================================== */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>

            <p className="font-bold uppercase tracking-widest text-amber-600">
              What We Do
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
              Our Services
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-slate-600">
              Mengenal berbagai layanan yang mendukung kebutuhan
              dan perkembangan bisnis Anda.
            </p>

          </div>

          <Link
            to="/#services"
            className="inline-flex items-center gap-2 font-bold text-amber-600 hover:gap-4"
          >
            View All Services
            <ArrowRight size={19} />
          </Link>

        </div>

        <div className="grid gap-7 md:grid-cols-3">

          {services.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 p-8 transition hover:border-amber-400 hover:shadow-lg"
              >

                <Icon
                  size={38}
                  className="text-amber-500"
                />

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>

                <Link
                  to="/#services"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-amber-600"
                >
                  Read More
                  <ArrowRight size={17} />
                </Link>

              </div>
            );
          })}

        </div>

      </section>

      {/* ==================================
          PORTFOLIO PREVIEW
      ================================== */}

      <section className="bg-slate-950 px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>

              <p className="font-bold uppercase tracking-widest text-amber-400">
                Our Work
              </p>

              <h2 className="mt-4 text-3xl font-extrabold text-white md:text-4xl">
                Featured Projects
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-slate-300">
                Beberapa gambaran bidang pekerjaan dan solusi
                yang menjadi fokus layanan kami.
              </p>

            </div>

            <Link
              to="/#portfolio"
              className="inline-flex items-center gap-2 font-bold text-amber-400 hover:gap-4"
            >
              View Portfolio
              <ArrowRight size={19} />
            </Link>

          </div>

          <div className="grid gap-7 md:grid-cols-3">

            {projects.map((project) => (
              <Link
                to="/#portfolio"
                key={project.title}
                className="group overflow-hidden rounded-2xl bg-slate-900"
              >

                <div className="overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                </div>

                <div className="p-6">

                  <p className="text-sm font-semibold text-amber-400">
                    {project.category}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-slate-300">
                    Explore Project
                    <ArrowRight size={17} />
                  </span>

                </div>

              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* ==================================
          CALL TO ACTION
      ================================== */}

      <section className="bg-amber-500 px-6 py-20">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

          <div>

            <h2 className="text-3xl font-extrabold text-slate-950 md:text-4xl">
              Ready to Build a Better Partnership?
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-slate-800">
              Mari berdiskusi dan temukan solusi yang tepat
              untuk kebutuhan bisnis Anda bersama Mahesa Multico.
            </p>

          </div>

          <Link
            to="/#contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-slate-950 px-8 py-4 font-bold text-white transition hover:bg-slate-800"
          >
            Contact Us
            <ArrowRight size={19} />
          </Link>

        </div>

      </section>

    </main>
  );
}
