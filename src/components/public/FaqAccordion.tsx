"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/config/faqs";

interface FaqAccordionProps {
  items: Pick<FaqItem, "question" | "answer">[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <Accordion.Root type="single" collapsible className="space-y-3">
      {items.map((item, idx) => (
        <Accordion.Item
          key={item.question}
          value={`faq-${idx}`}
          className="rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] px-5 transition-colors data-[state=open]:border-[#173D32]/50"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-4 text-left font-heading text-[15px] font-semibold text-[#282D2A] hover:text-[#173D32] cursor-pointer">
              <span>{item.question}</span>
              <ChevronDown className="h-4 w-4 shrink-0 text-[#565E59] transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-[#173D32]" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden pb-4 text-[14px] text-[#565E59] leading-[1.65]">
            {item.answer}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
