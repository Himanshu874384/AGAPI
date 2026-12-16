import type { ServiceSlug } from "@/types/domain";
import {
  CompanionshipIcon,
  NursingCareIcon,
  PathologyKitIcon,
  PhysioMobilityIcon,
} from "@/components/brand/AgapiIcons";
import { cn } from "@/lib/utils";

interface ServiceArtworkProps {
  slug: ServiceSlug | "family-story";
  compact?: boolean;
  className?: string;
}

/**
 * Simple, non-AI vector editorial plates designed strictly in DESIGN.md tokens:
 * #ffffff cards, #ecebf0 / #faf9fb muted lilac wells, #0d0c22 ink rules, and #ea4c89 / #fdedf3 accents.
 */
export function ServiceArtwork({
  slug,
  compact = false,
  className,
}: ServiceArtworkProps) {
  if (slug === "nursing-at-home") {
    return (
      <div
        className={cn(
          "relative flex h-full w-full items-center justify-center overflow-hidden bg-[#ecebf0] p-4 sm:p-6",
          className
        )}
      >
        <div className="w-full max-w-[300px] rounded-[12px] border border-[#e7e7e9] bg-[#ffffff] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#fdedf3]">
                <NursingCareIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[12px] font-bold text-[#0d0c22] leading-tight">
                  Home Nursing Visit
                </p>
                {!compact && (
                  <p className="text-[10px] text-[#6e6d7a]">
                    ANM / GNM / B.Sc. Verified
                  </p>
                )}
              </div>
            </div>
            <span className="rounded-[4px] bg-[#3a3546] px-1.5 py-0.5 text-[9px] font-extrabold text-[#ffffff]">
              CLINICAL
            </span>
          </div>

          {/* Simple Vitals Waveform & Checklist */}
          <div className="rounded-[8px] bg-[#faf9fb] p-2.5 space-y-2 border border-[#e7e7e9]">
            <svg viewBox="0 0 220 34" className="w-full h-7" aria-hidden="true">
              <path
                d="M4 18H44L56 7L68 27L80 14L92 18H134L146 9L156 25L168 18H216"
                fill="none"
                stroke="#ea4c89"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {!compact && (
              <div className="flex items-center justify-between text-[10px] font-semibold text-[#524b63]">
                <span>Vitals &amp; Wound Care</span>
                <span className="text-[#0d0c22]">Rx Compliant</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (slug === "physiotherapy-at-home") {
    return (
      <div
        className={cn(
          "relative flex h-full w-full items-center justify-center overflow-hidden bg-[#ecebf0] p-4 sm:p-6",
          className
        )}
      >
        <div className="w-full max-w-[300px] rounded-[12px] border border-[#e7e7e9] bg-[#ffffff] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#fdedf3]">
                <PhysioMobilityIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[12px] font-bold text-[#0d0c22] leading-tight">
                  Mobility &amp; Rehab
                </p>
                {!compact && (
                  <p className="text-[10px] text-[#6e6d7a]">
                    BPT / MPT Home Session
                  </p>
                )}
              </div>
            </div>
            <span className="rounded-[4px] bg-[#ecebf0] px-1.5 py-0.5 text-[9px] font-extrabold text-[#524b63]">
              REHAB
            </span>
          </div>

          <div className="rounded-[8px] bg-[#faf9fb] p-2.5 space-y-2 border border-[#e7e7e9]">
            <div className="flex items-center gap-2">
              <div className="h-2 flex-1 rounded-full bg-[#e7e7e9] overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-[#ea4c89]" />
              </div>
              <span className="text-[10px] font-bold text-[#0d0c22] tabular-nums">
                45–60m
              </span>
            </div>
            {!compact && (
              <div className="flex items-center justify-between text-[10px] text-[#524b63]">
                <span>Joint Comfort</span>
                <span>Balance &amp; Gait</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (slug === "pathology-sample-collection") {
    return (
      <div
        className={cn(
          "relative flex h-full w-full items-center justify-center overflow-hidden bg-[#ecebf0] p-4 sm:p-6",
          className
        )}
      >
        <div className="w-full max-w-[300px] rounded-[12px] border border-[#e7e7e9] bg-[#ffffff] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#fdedf3]">
                <PathologyKitIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[12px] font-bold text-[#0d0c22] leading-tight">
                  Doorstep Sample Pickup
                </p>
                {!compact && (
                  <p className="text-[10px] text-[#6e6d7a]">
                    Authorized Partner Labs
                  </p>
                )}
              </div>
            </div>
            <span className="rounded-[4px] bg-[#ecebf0] px-1.5 py-0.5 text-[9px] font-extrabold text-[#524b63]">
              LAB
            </span>
          </div>

          <div className="rounded-[8px] bg-[#faf9fb] p-2.5 flex items-center justify-between border border-[#e7e7e9]">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ea4c89]" />
              <span className="text-[10px] font-semibold text-[#0d0c22]">
                Fasting Slot · 7–10 AM
              </span>
            </div>
            {!compact && (
              <span className="text-[10px] font-semibold text-[#524b63]">
                Digital Report
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (slug === "elderly-companionship") {
    return (
      <div
        className={cn(
          "relative flex h-full w-full items-center justify-center overflow-hidden bg-[#ecebf0] p-4 sm:p-6",
          className
        )}
      >
        <div className="w-full max-w-[300px] rounded-[12px] border border-[#e7e7e9] bg-[#ffffff] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#fdedf3]">
                <CompanionshipIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[12px] font-bold text-[#0d0c22] leading-tight">
                  Elderly Companionship
                </p>
                {!compact && (
                  <p className="text-[10px] text-[#6e6d7a]">
                    Non-Clinical Presence
                  </p>
                )}
              </div>
            </div>
            <span className="rounded-[4px] bg-[#3a3546] px-1.5 py-0.5 text-[9px] font-extrabold text-[#ffffff]">
              CARE
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["Walks", "Reading", "Video Calls"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#e7e7e9] bg-[#faf9fb] px-2.5 py-0.5 text-[10px] font-medium text-[#524b63]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // family-story plate (for About & Footer marquee)
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-[#fdedf3] p-5",
        className
      )}
    >
      <div className="w-full max-w-[360px] rounded-[16px] border border-[#f9ccdd] bg-[#ffffff] p-5 shadow-level-3 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#3a3546]">
            Family Care Circle · Kanpur
          </span>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ea4c89]" />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-[10px] bg-[#faf9fb] border border-[#e7e7e9] p-3">
            <p className="text-[11px] font-bold text-[#0d0c22]">Mother Profile</p>
            <p className="text-[10px] text-[#6e6d7a]">Swaroop Nagar · 208002</p>
          </div>
          <div className="rounded-[10px] bg-[#faf9fb] border border-[#e7e7e9] p-3">
            <p className="text-[11px] font-bold text-[#0d0c22]">Father Profile</p>
            <p className="text-[10px] text-[#6e6d7a]">Civil Lines · 208001</p>
          </div>
        </div>
        {!compact && (
          <div className="rounded-[10px] bg-[#fcf3fb] border border-[#f9ccdd]/70 px-3 py-2 text-[11px] font-medium text-[#0d0c22]">
            Check-in logged · Family Care Update delivered
          </div>
        )}
      </div>
    </div>
  );
}
