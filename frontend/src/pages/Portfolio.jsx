import { useState } from "react";
import SectionHeading from "../components/common/SectionHeading";

const projects = [
  {
    title: "Corporate Development",
    category: "Business",
    image: "photo-1497366811353-6870744d04b2",
    description: "Pengembangan kebutuhan bisnis dan perusahaan.",
  },
  {
    title: "Business Collaboration",
    category: "Partnership",
    image: "photo-1521737711867-e3b97375f902",
    description: "Kolaborasi dan kerja sama dengan mitra bisnis.",
  },
  {
    title: "Technology Solutions",
    category: "Technology",
    image: "photo-1498050108023-c5249f4df085",
    description: "Pemanfaatan teknologi untuk mendukung operasional.",
  },
  {
    title: "Professional Workspace",
    category: "Business",
    image: "photo-1497366754035-f200968a6e72",
    description: "Lingkungan kerja yang profesional dan produktif.",
  },
];

const categories = ["All", "Business", "Partnership", "Technology"];

export default function Portfolio() {
  const [active, setActive] = useState("All");

  const filtered = active === "All"
    ? projects
    : projects.filter((project) => project.category === active);

  return (
    <main>
      <section className="bg-slate-900 px-6 py-24 text-center text-white">
        <p className="mb-3 font-bold uppercase tracking-widest text-amber-400">Our Work</p>
        <h1 className="text-4xl font-extrabold md:text-5xl">Our Portfolio</h1>
        <p className="mx-auto mt-5 max-w-2xl text-slate-300">
          Beberapa contoh bidang pekerjaan dan solusi yang kami hadirkan.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading
          eyebrow="Our Portfolio"
          title="Explore Our Work"
          description="Temukan gambaran pekerjaan dan bidang layanan kami."
        />

        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`rounded-lg px-5 py-3 text-sm font-bold transition ${
                active === category
                  ? "bg-amber-500 text-slate-950"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {filtered.map((project) => (
            <article key={project.title} className="overflow-hidden rounded-xl border border-slate-200">
              <img
                src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=1000&q=85`}
                alt={project.title}
                className="h-64 w-full object-cover"
              />
              <div className="p-7">
                <p className="mb-2 text-sm font-bold text-amber-600">{project.category}</p>
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="mt-3 text-slate-600">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
