"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, X } from "lucide-react";

export function PromoBanner() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-4">
      <div className="relative flex min-h-[56px] sm:h-[62px] items-center justify-between gap-3 rounded-full bg-[#fcf3fb] border border-[#f9ccdd]/60 px-4 sm:px-6 py-2">
        <div className="flex flex-wrap items-center justify-center gap-3 mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 text-[13px] sm:text-[14px] font-medium leading-[19.6px] text-[#0d0c22]">
            <Sparkles className="h-4 w-4 text-[#ea4c89] shrink-0" />
            <span>
              Now serving 14 Kanpur localities — home nursing, physiotherapy,
              lab collection &amp; companionship.
            </span>
          </span>
          <Link
            href="/book"
            className="inline-flex h-8 items-center justify-center rounded-full border border-[#e7e7e9] bg-[#ffffff] px-4 text-[12px] font-bold leading-[12px] text-[#0d0c22] hover:border-[#d8d6d5] transition-colors shrink-0"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#6e6d7a] hover:bg-[#fdedf3] hover:text-[#0d0c22] cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
