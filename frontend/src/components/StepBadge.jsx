const STEPS = {
  cleanse: { n: "01", label: "Cleanse" },
  treat: { n: "02", label: "Treat" },
  moisturize: { n: "03", label: "Moisturize" },
  protect: { n: "04", label: "Protect" },
  tools: { n: "—", label: "Tool" },
};

export default function StepBadge({ category }) {
  const step = STEPS[category] || { n: "—", label: category };
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-moss-dark bg-sage px-2 py-0.5 rounded-full">
      <span className="opacity-70">{step.n}</span>
      <span>{step.label}</span>
    </span>
  );
}
