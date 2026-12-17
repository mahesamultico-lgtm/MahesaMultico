import { useState } from "react";

import { API_BASE_URL } from "../services/api";
const initialForm = {
  type: "International Buyer", name: "", company: "", country: "",
  email: "", requirement: "", message: ""
};

export default function useInquiryForm() {
  const [form, setForm] = useState(initialForm);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState("");

  const update = (event) => {
    const { name, value } = event.target;
    setForm(old => ({ ...old, [name]: value }));
  };

  const submitInquiry = async (event) => {
    event.preventDefault();
    setSending(true);
    setSent(false);
    setFormError("");
    try {
      const response = await fetch(`${API_BASE_URL}/public/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiry_type: form.type, name: form.name, company: form.company,
          country: form.country, email: form.email,
          requirement: form.requirement, message: form.message
        })
      });
      const result = await response.json();
      if (!response.ok || result.status !== "success") throw new Error(result.message || "Gagal mengirim inquiry");
      setSent(true);
      setForm(initialForm);
    } catch (error) {
      console.error("Inquiry error:", error);
      setFormError(error.message || "Terjadi kesalahan saat mengirim inquiry.");
    } finally {
      setSending(false);
    }
  };

  return { form, setForm, update, submitInquiry, sending, sent, formError };
}
