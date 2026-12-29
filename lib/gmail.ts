export function normalizeGmail(
  email: string
): string {
  const [localPart, domain] = email
    .trim()
    .toLowerCase()
    .split("@");
  if (domain !== "gmail.com") {
    return email.trim().toLowerCase();
  }
  return `${localPart.replace(
    /\./g,
    ""
  )}@${domain}`;
}
