export function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function toDateInput(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

export function formatCurrency(value) {
  const num = Number(value) || 0;
  return `₹${num.toLocaleString("en-IN")}`;
}

export function fullName(entity) {
  if (!entity) return "—";
  return `${entity.firstName || ""} ${entity.lastName || ""}`.trim() || "—";
}

// "Name · Faculty" / "Name · Admin office" for an announcement's author
export function authorLabel(announcement) {
  if (announcement?.faculty) return `${fullName(announcement.faculty)} · Faculty`;
  if (announcement?.createdBy) {
    const role = announcement.createdBy.role === "admin" ? "Admin office" : "Faculty";
    return `${fullName(announcement.createdBy)} · ${role}`;
  }
  return "—";
}
