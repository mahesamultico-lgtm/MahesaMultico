
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Target,
  Eye,
  ShieldCheck,
  Users,
  Award,
  CheckCircle2,
} from "lucide-react";

import api from "../services/api";

const DEFAULT_CONTENT = {
  heroHighlight: "Mahesa Multico",
  heroBackgroundImage:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85",

  profile: {
    label: "Company Profile",
    title: "Building Strong Partnerships Through Trust and Quality",
    paragraphs: [
      "Mahesa Multico merupakan perusahaan yang berorientasi pada pelayanan profesional, kualitas, dan hubungan bisnis yang berkelanjutan.",
      "Kami berkomitmen untuk memahami kebutuhan setiap pelanggan dan mitra bisnis serta memberikan solusi yang sesuai dengan kebutuhan tersebut.",
      "Melalui integritas, profesionalisme, dan kerja sama, kami terus berupaya membangun hubungan yang memberikan nilai positif bagi seluruh pihak.",
    ],
    commitments: [
      "Memberikan pelayanan yang profesional.",
      "Membangun hubungan bisnis berdasarkan kepercayaan.",
      "Mengutamakan kualitas dan kepuasan pelanggan.",
      "Menciptakan kerja sama yang berkelanjutan.",
    ],
  },

  visionSection: {
    label: "Our Direction",
    title: "Vision & Mission",
    description:
      "Prinsip yang menjadi arah dan pedoman kami dalam menjalankan kegiatan bisnis.",
    vision: "Menjadi perusahaan yang terpercaya dan profesional dalam membangun kemitraan bisnis serta memberikan nilai tambah secara berkelanjutan.",
    mission: [
      "Memberikan pelayanan yang berkualitas.",
      "Menjaga integritas dan profesionalisme.",
      "Membangun kemitraan jangka panjang.",
      "Mengembangkan solusi sesuai kebutuhan pelanggan.",
    ],
  },

  valuesSection: {
    label: "Our Core Values",
    title: "Values That Drive Us",
    description:
      "Nilai utama yang menjadi dasar dalam setiap langkah dan keputusan perusahaan.",
  },

  values: [
    {
      icon: "shield",
      title: "Integrity",
      description:
        "Menjunjung tinggi kejujuran, tanggung jawab, dan kepercayaan dalam setiap hubungan bisnis.",
    },
    {
      icon: "users",
      title: "Professionalism",
      description:
        "Mengutamakan sikap profesional dalam memberikan pelayanan dan membangun kerja sama.",
    },
    {
      icon: "award",
      title: "Quality",
      description:
        "Berkomitmen menjaga kualitas dalam setiap produk, layanan, dan proses pekerjaan.",
    },
  ],

  cta: {
    title: "Let's Grow Together",
    description:
      "Kami siap membangun hubungan bisnis dan kerja sama yang memberikan nilai positif.",
    buttonLabel: "Contact Us",
    buttonTarget: "/#contact",
  },
};

const iconMap = {
  shield: ShieldCheck,
  users: Users,
  award: Award,
};

function parseContent(rawContent) {
  if (!rawContent) return DEFAULT_CONTENT;

  try {
    const parsed =
      typeof rawContent === "string"
        ? JSON.parse(rawContent)
        : rawContent;

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return DEFAULT_CONTENT;
    }

    return {
      ...DEFAULT_CONTENT,
      ...parsed,

      profile: {
        ...DEFAULT_CONTENT.profile,
        ...(parsed.profile || {}),
      },

      visionSection: {
        ...DEFAULT_CONTENT.visionSection,
        ...(parsed.visionSection || {}),
      },

      valuesSection: {
        ...DEFAULT_CONTENT.valuesSection,
        ...(parsed.valuesSection || {}),
      },

      cta: {
        ...DEFAULT_CONTENT.cta,
        ...(parsed.cta || {}),
      },

      values: Array.isArray(parsed.values)
        ? parsed.values
        : DEFAULT_CONTENT.values,
    };
  } catch (error) {
    console.error("Format konten About tidak valid:", error);
    return DEFAULT_CONTENT;
  }
}

export default function About() {
  const [page, setPage] = useState(null);
  const [content, setContent] = useState(DEFAULT_CONTENT);

  useEffect(() => {
    let mounted = true;

    const fetchAbout = async () => {
      try {
        const response = await api.get("/public/page_sections", {
          params: {
            section_key: "about",
          },
        });

        const rows = response.data?.data || [];

        const aboutData = rows.find(
          (item) => item.section_key === "about"
        );

        if (mounted && aboutData) {
          setPage(aboutData);
          setContent(parseContent(aboutData.content));
        }
      } catch (error) {
        console.error("Gagal mengambil data About:", error);
      }
    };

    fetchAbout();

    return () => {
      mounted = false;
    };
  }, []);

  const profile = content.profile;
  const vision = content.visionSection;
  const valuesSection = content.valuesSection;
  const cta = content.cta;

  const profileImage =
    page?.image_url ||
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85";

  const heroBackground =
    content.heroBackgroundImage ||
    DEFAULT_CONTENT.heroBackgroundImage;

  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* PAGE HEADER */}
      <section className="relative bg-slate-950 py-28">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url('${heroBackground}')`,
          }}
        />

        <div className="absolute inset-0 bg-slate-950/65" />

        <div className="relative mx-auto max-w-7xl px-6">
          <p className="font-bold uppercase tracking-widest text-amber-400">
            {page?.subtitle || "Get to Know Us"}
          </p>

          <h1 className="mt-5 text-4xl font-extrabold text-white md:text-6xl">
            {page?.title || "About"}{" "}
            <span className="text-amber-400">
              {content.heroHighlight}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            {page?.description ||
              "Mengenal lebih dekat perusahaan, nilai, dan komitmen kami dalam membangun hubungan bisnis yang profesional dan berkelanjutan."}
          </p>

          <div className="mt-8 flex items-center gap-3 text-sm text-slate-300">
            <Link to="/#home" className="transition hover:text-amber-400">
              Home
            </Link>

            <span>/</span>

            <span className="font-semibold text-amber-400">
              About Us
            </span>
          </div>
        </div>
      </section>

      {/* COMPANY PROFILE */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
        <div className="relative">
          <img
            src={profileImage}
            alt="Company office"
            className="h-[430px] w-full rounded-2xl object-cover shadow-xl"
          />

          <div className="absolute -bottom-7 -right-4 rounded-xl bg-amber-500 p-6 shadow-lg">
            <Building2 size={38} className="text-slate-950" />

            <p className="mt-3 font-extrabold text-slate-950">
              MAHESA MULTICO
            </p>

            <p className="text-sm text-slate-800">
              Building Business Relationships
            </p>
          </div>
        </div>

        <div>
          <p className="font-bold uppercase tracking-widest text-amber-600">
            {profile.label}
          </p>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">
            {profile.title}
          </h2>

          {profile.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="mt-6 leading-8 text-slate-600"
            >
              {paragraph}
            </p>
          ))}

          <div className="mt-8 space-y-4">
            {profile.commitments.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-amber-500"
                />

                <p className="text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-widest text-amber-600">
              {vision.label}
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
              {vision.title}
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              {vision.description}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-slate-950 p-9 text-white shadow-lg md:p-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-amber-500">
                <Eye size={32} className="text-slate-950" />
              </div>

              <h3 className="mt-7 text-2xl font-extrabold text-amber-400">
                Our Vision
              </h3>

              <p className="mt-5 text-lg leading-8 text-slate-200">
                {vision.vision}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-9 shadow-lg md:p-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-amber-100">
                <Target size={32} className="text-amber-600" />
              </div>

              <h3 className="mt-7 text-2xl font-extrabold text-slate-900">
                Our Mission
              </h3>

              <ul className="mt-5 space-y-4">
                {vision.mission.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={20}
                      className="mt-1 shrink-0 text-amber-500"
                    />

                    <span className="leading-7 text-slate-600">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY VALUES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="font-bold uppercase tracking-widest text-amber-600">
            {valuesSection.label}
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
            {valuesSection.title}
          </h2>

          <p className="mt-5 leading-7 text-slate-600">
            {valuesSection.description}
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {content.values.map((item, index) => {
            const Icon = iconMap[item.icon] || CheckCircle2;

            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 p-9 transition duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                  <Icon size={32} />
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-amber-500 px-6 py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-950 md:text-4xl">
              {cta.title}
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-slate-800">
              {cta.description}
            </p>
          </div>

          <Link
            to={cta.buttonTarget || "/#contact"}
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-slate-950 px-8 py-4 font-bold text-white transition hover:bg-slate-800"
          >
            {cta.buttonLabel}
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
