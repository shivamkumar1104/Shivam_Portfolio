import { useEffect, useRef, useState } from "react";
import { ChevronDown, Download, ExternalLink, FileDown, FileText } from "lucide-react";

interface ResumeDropdownProps {
  variant?: "icon" | "pill" | "nav" | "mobile-nav";
  align?: "left" | "right";
  direction?: "down" | "up";
  onSelect?: () => void;
}

const RESUME_OPTIONS = [
  {
    label: "Software Engineering Resume",
    sublabel: "Full-Stack · SDE",
    href: "/resume.pdf",
  },
  {
    label: "AI / ML Engineering Resume",
    sublabel: "Machine Learning · GenAI",
    href: "/resume-aiml.pdf",
  },
];

export function ResumeDropdown({
  variant = "icon",
  align = "left",
  direction = "down",
  onSelect,
}: ResumeDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (e.target instanceof Node && !containerRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (variant === "mobile-nav") {
    return (
      <div className="w-full" ref={containerRef}>
        <button
          type="button"
          className="mobile-menu-panel__item w-full justify-between"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="inline-flex items-center gap-2">
            <FileText size={16} aria-hidden="true" />
            <span>Resume</span>
          </span>
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>
        {open && (
          <div className="mt-1 ml-4 flex flex-col gap-1 border-l border-white/10 pl-3">
            {RESUME_OPTIONS.map((opt) => (
              <a
                key={opt.href}
                href={opt.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs text-slate-300 hover:bg-red-600/15 hover:text-red-400 transition-colors"
                onClick={() => {
                  setOpen(false);
                  onSelect?.();
                }}
              >
                <span>{opt.label}</span>
                <ExternalLink size={12} className="shrink-0 opacity-70" />
              </a>
            ))}
          </div>
        )}
      </div>
    );
  }

  const triggerClass =
    variant === "pill"
      ? "site-footer__pill-btn"
      : variant === "nav"
        ? "site-header__link"
        : "hero-icon-link";

  const posClass =
    direction === "up"
      ? `bottom-full mb-2 ${align === "right" ? "right-0" : "left-0"}`
      : `top-full mt-2 ${align === "right" ? "right-0" : "left-0"}`;

  return (
    <div className="relative inline-block" ref={containerRef}>
      <button
        type="button"
        className={triggerClass}
        aria-label="Open resume options"
        aria-expanded={open}
        aria-haspopup="menu"
        title="Resume (SDE & AI/ML)"
        onClick={() => setOpen((prev) => !prev)}
      >
        {variant === "icon" ? (
          <Download aria-hidden="true" size={19} />
        ) : (
          <>
            <FileDown aria-hidden="true" size={15} />
            <span>Resume</span>
            <ChevronDown
              size={13}
              aria-hidden="true"
              className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            />
          </>
        )}
      </button>

      {open && (
        <div
          role="menu"
          className={`absolute ${posClass} z-50 w-64 rounded-xl border border-white/15 bg-[#0B0F19]/95 p-1.5 backdrop-blur-xl shadow-2xl`}
        >
          {RESUME_OPTIONS.map((opt) => (
            <a
              key={opt.href}
              href={opt.href}
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              className="flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-red-600/15 group"
              onClick={() => {
                setOpen(false);
                onSelect?.();
              }}
            >
              <div className="min-w-0">
                <p className="m-0 text-xs font-semibold text-white group-hover:text-red-400 transition-colors">
                  {opt.label}
                </p>
                <p className="m-0 text-[10px] font-mono text-slate-400">{opt.sublabel}</p>
              </div>
              <ExternalLink size={13} className="shrink-0 text-slate-400 group-hover:text-red-400" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
