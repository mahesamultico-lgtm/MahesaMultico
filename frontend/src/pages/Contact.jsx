import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import SectionHeading from "../components/common/SectionHeading";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <main>
      <section className="bg-slate-900 px-6 py-24 text-center text-white">
        <p className="mb-3 font-bold uppercase tracking-widest text-amber-400">Get in Touch</p>
        <h1 className="text-4xl font-extrabold md:text-5xl">Contact Us</h1>
        <p className="mx-auto mt-5 max-w-2xl text-slate-300">
          Kami siap mendengarkan kebutuhan dan pertanyaan Anda.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Contact Information"
            title="Let's Talk About Your Business"
            description="Silakan hubungi kami melalui informasi berikut atau kirimkan pesan melalui formulir."
          />

          <div className="flex flex-col gap-7">
            <p className="flex items-center gap-4">
              <MapPin className="text-amber-600" />
              <span>Indonesia</span>
            </p>
            <p className="flex items-center gap-4">
              <Mail className="text-amber-600" />
              <span>info@mahesamultico.com</span>
            </p>
            <p className="flex items-center gap-4">
              <Phone className="text-amber-600" />
              <span>+62 000 0000 0000</span>
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 p-8 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold">Send Us a Message</h2>

          {submitted && (
            <p className="mb-5 rounded-lg bg-green-50 p-4 text-sm text-green-700">
              Formulir berhasil divalidasi. Pengiriman ke server belum diaktifkan.
            </p>
          )}

          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold">Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500"
              placeholder="Nama lengkap"
            />
          </div>

          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500"
              placeholder="email@example.com"
            />
          </div>

          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold">Subject</label>
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500"
              placeholder="Subjek pesan"
            />
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-sm font-semibold">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows="5"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500"
              placeholder="Tulis pesan Anda..."
            />
          </div>

          <button type="submit" className="w-full rounded-lg bg-slate-900 px-6 py-4 font-bold text-white hover:bg-amber-600">
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}
