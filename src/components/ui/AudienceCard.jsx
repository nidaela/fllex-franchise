import React from "react";

const AudienceCard = ({ title, problem, solution, badge, targetId }) => {
  const handleActivate = () => {
    const el = document.getElementById(targetId);
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });

    // Move focus to the heading of the target section for accessibility
    const heading = el.querySelector('h2, h3, [role="heading"]');
    if (heading) {
      setTimeout(() => heading.focus?.(), 10);
    }
  };

  const onKeyDown = e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleActivate(e);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`See details for ${title}`}
      aria-controls={targetId}
      onClick={handleActivate}
      onKeyDown={onKeyDown}
      className="
        group rounded-2xl border border-slate-200 bg-white
        transition-all duration-200 ease-out
        hover:-translate-y-0.5 hover:shadow-lg hover:border-slate-300
        focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2
        motion-reduce:transition-none
        cursor-pointer
      "
    >
      <div className="p-5">
        <div className="font-semibold text-slate-900">{title}</div>
        <div className="mt-2 text-sm text-slate-700">
          <span className="font-semibold">Problem:</span> {problem}{" "}
          <span className="font-semibold">Solution:</span> {solution}
        </div>
        {badge && (
          <div className="mt-3 inline-flex rounded-full bg-lime-200/60 px-3 py-1 text-xs font-bold text-slate-800">
            {badge}
          </div>
        )}
      </div>
    </div>
  );
};

export default AudienceCard;
