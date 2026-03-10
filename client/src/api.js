const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:3001") + "/api";

export async function getCritique(image, description) {
  const formData = new FormData();
  if (image) formData.append("image", image);
  formData.append("description", description);

  const res = await fetch(`${API_BASE}/critique`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to get critique");
  }
  return res.json();
}

export async function getIdeas(topic) {
  const res = await fetch(`${API_BASE}/idea`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to generate ideas");
  }
  return res.json();
}

export async function getChallenge(difficulty) {
  const res = await fetch(`${API_BASE}/challenge`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ difficulty }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to generate challenge");
  }
  return res.json();
}
