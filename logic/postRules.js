const PREVIEW_LENGTH = 90;

export function capitalize(text) {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function buildPreview(body) {
  if (!body) return "";

  const clean = body.replace(/\s+/g, " ").trim();

  if (clean.length <= PREVIEW_LENGTH) return capitalize(clean);

  return capitalize(clean.slice(0, PREVIEW_LENGTH).trimEnd()) + "...";
}