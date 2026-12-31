const budgets = ["", "15k", "15k-25k", "25k-40k", "40k-70k", "70k+", "discuss"];

export function contactText(input: unknown, services: string[]) {
  if (!input || typeof input !== "object") return null;
  const { name, email, message, budget = "", service = "" } = input as Record<string, unknown>;
  if (typeof name !== "string" || !name.trim() || name.length > 100 ||
      typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof message !== "string" || !message.trim() || message.length > 5000 ||
      typeof budget !== "string" || !budgets.includes(budget) ||
      typeof service !== "string" || !["", "Other", ...services].includes(service)) return null;

  return [
    "New Message", "Name: " + name.trim(), "Email: " + email,
    "Service: " + service, "Budget: " + budget, "Message: " + message.trim(),
  ].join("\n\n");
}

// Per-process limit. Only trust client addresses supplied by the hosting platform.
export function createLimiter() {
  const windows = new Map<string, { until: number; count: number }>();
  return (key: string, now = Date.now()) => {
    if (windows.size >= 5000) {
      for (const [id, entry] of windows) if (entry.until <= now) windows.delete(id);
    }
    let entry = windows.get(key);
    if (!entry || entry.until <= now) {
      if (windows.size >= 5000) return false;
      entry = { until: now + 60000, count: 0 };
      windows.set(key, entry);
    }
    return ++entry.count <= 5;
  };
}
