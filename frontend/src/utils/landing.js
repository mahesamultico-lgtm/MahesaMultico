
import { API_ORIGIN } from "../services/api";

export function getImageUrl(imageUrl) {
  if (!imageUrl) return "";

  if (/^(https?:)?\/\//i.test(imageUrl)) {
    return imageUrl;
  }

  const normalizedPath = imageUrl.startsWith("/")
    ? imageUrl
    : `/${imageUrl}`;

  return `${API_ORIGIN}${normalizedPath}`;
}

export function getPartnershipFeatures(features) {
  if (Array.isArray(features)) {
    return features
      .filter(Boolean)
      .map((item) => String(item).trim())
      .filter(Boolean);
  }

  if (typeof features !== "string" || !features.trim()) {
    return [];
  }

  try {
    const parsed = JSON.parse(features);

    if (Array.isArray(parsed)) {
      return parsed
        .filter(Boolean)
        .map((item) => String(item).trim())
        .filter(Boolean);
    }
  } catch {
    // Teks biasa, bukan JSON.
  }

  return features
    .split(/\r?\n|,/)
    .map((item) => item.replace(/^[-•*]\s*/, "").trim())
    .filter(Boolean);
}

export function getPartnershipHref(target) {
  return target && String(target).trim()
    ? String(target).trim()
    : "#contact";
}
