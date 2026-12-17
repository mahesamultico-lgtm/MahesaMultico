import { useEffect, useState } from "react";

import { API_BASE_URL } from "../services/api";
const resources = ["products", "services", "process_steps", "partnerships", "page_sections"];

export default function useLandingData() {
  const [data, setData] = useState({
    products: [], services: [], process_steps: [], partnerships: [], page_sections: []
  });
  const [loading, setLoading] = useState({
    products: true, services: true, process_steps: true, partnerships: true, page_sections: true
  });
  const [errors, setErrors] = useState({
    products: "", services: "", process_steps: "", partnerships: "", page_sections: ""
  });

  useEffect(() => {
    let cancelled = false;
    resources.forEach(async (resource) => {
      try {
        const response = await fetch(`${API_BASE_URL}/public/${resource}`);
        if (!response.ok) throw new Error(`Gagal mengambil data ${resource}`);
        const result = await response.json();
        if (result.status !== "success") throw new Error(result.message || "Gagal mengambil data");
        if (!cancelled) setData(old => ({ ...old, [resource]: Array.isArray(result.data) ? result.data : [] }));
      } catch (error) {
        console.error(`API ${resource}:`, error);
        if (!cancelled) {
          setErrors(old => ({ ...old, [resource]: error.message }));
          setData(old => ({ ...old, [resource]: [] }));
        }
      } finally {
        if (!cancelled) setLoading(old => ({ ...old, [resource]: false }));
      }
    });
    return () => { cancelled = true; };
  }, []);

  return { data, loading, errors };
}
