/**
 * Initials avatar — replaces the placeholder stock photos from the
 * original mockups with something that reflects the actual logged-in user.
 */
export default function Avatar({ name, size = "w-10 h-10" }) {
  const initials = (name || "?")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <div
      className={`${size} neo-border rounded-full bg-primary-container flex items-center justify-center font-label-bold text-label-bold text-on-primary-container shrink-0`}
    >
      {initials || "?"}
    </div>
  );
}
