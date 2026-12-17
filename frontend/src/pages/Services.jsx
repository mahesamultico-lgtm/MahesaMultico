import { ArrowRight, BriefcaseBusiness, Building2, Handshake, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/common/SectionHeading";

const services = [
  {
    icon: <BriefcaseBusiness size={32} />,
    title: "Business Solutions",
    description: "Solusi profesional yang mendukung kebutuhan dan perkembangan bisnis.",
  },
  {
    icon: <Building2 size={32} />,
    title: "Corporate Services",
    description: "Dukungan layanan untuk kebutuhan operasional dan perusahaan.",
  },
  {
    icon: <Handshake size={32} />,
    title: "Business Partnership",
    description: "Membangun kolaborasi dan hubungan kerja sama yang berkelanjutan.",
  },
  {
    icon: <Settings size={32} />,
    title: "Professional Support",
    description: "Dukungan profesional dengan fokus pada kualitas dan kepuasan mitra.",
  },
];

export default function Services() {
  return (
    <main>
      <section className="bg-slate-900 px-6 py-24 text-center text-white">
        <p className="mb-3 font-bold uppercase tracking-widest text-amber-400">What We Do</p>
        <h1 className="text-4xl font-extrabold md:text-5xl">Our Services</h1>
        <p className="mx-auto mt-5 max-w-2xl text-slate-300">
          Layanan profesional untuk mendukung kebutuhan mitra bisnis.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading
          eyebrow="Our Expertise"
          title="Solutions for Your Business"
          description="Kami berkomitmen menghadirkan layanan berkualitas melalui pendekatan profesional."
        />
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article key={service.title} className="rounded-xl border border-slate-200 p-7 hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-6 text-amber-600">{service.icon}</div>
              <h3 className="mb-3 text-xl font-bold">{service.title}</h3>
              <p className="mb-6 leading-7 text-slate-600">{service.description}</p>
              <Link to="/#contact" className="font-bold text-amber-600">
                Learn More <ArrowRight className="ml-1 inline" size={16} />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
