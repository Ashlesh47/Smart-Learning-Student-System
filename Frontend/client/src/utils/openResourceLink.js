function normalizeUrl(rawLink) {
  const trimmed = rawLink?.trim();
  if (!trimmed) return null;

  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(withProtocol);

    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname || !url.hostname.includes(".")) return null;

    return url.toString();
  } catch {
    return null;
  }
}

function openInBrowser(url) {
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export function openResourceLink(link, trainerName, navigate) {
  const url = normalizeUrl(link);

  if (!url) {
    navigate("/technical-error", {
      state: { trainerName: trainerName || "your trainer" },
    });
    return;
  }

  openInBrowser(url);
}
