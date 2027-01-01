"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/config/faqs";

interface FaqAccordionProps {
  items: Pick<FaqItem, "question" | "answer">[];
  headingAs?: "h2" | "h3";
}

export function FaqAccordion({
  items,
  headingAs = "h3",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const HeadingTag = headingAs;

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const triggerId = `faq-trigger-${idx}`;
        return (
          <div
            key={item.question}
            className={`rounded-lg border bg-[#FFFFFF] px-5 transition-colors ${
              isOpen ? "border-[#173D32]/50" : "border-[#DDD7CA]"
            }`}
          >
            <HeadingTag>
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="group flex w-full items-center justify-between gap-4 py-4 text-left font-heading text-[15px] font-semibold text-[#282D2A] hover:text-[#173D32] cursor-pointer"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#565E59] transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[#173D32]" : ""
                  }`}
                />
              </button>
            </HeadingTag>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={`grid transition-all duration-200 ease-in-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100 pb-4"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden text-[14px] text-[#565E59] leading-[1.65]">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
