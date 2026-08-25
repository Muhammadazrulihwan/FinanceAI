/**
 * Neo-brutalist progress bar: thick border, hard fill, no gradients.
 * `percent` is clamped 0-100. `tone` picks the fill color.
 */
const TONE_CLASSES = {
  secondary: "bg-secondary-container",
  magenta: "bg-magenta-accent",
  tertiary: "bg-tertiary-container",
  primary: "bg-primary-container",
  "secondary-dim": "bg-secondary-fixed-dim",
};

export default function ProgressBar({ percent, tone = "secondary", height = "h-8" }) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div className={`${height} w-full neo-border bg-surface-container overflow-hidden`}>
      <div
        className={`h-full ${TONE_CLASSES[tone] || TONE_CLASSES.secondary} transition-all duration-700`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
