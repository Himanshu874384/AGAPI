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
          className="rounded-[12px] border border-[#e7e7e9] bg-[#ffffff] px-5 transition-colors data-[state=open]:border-[#d8d6d5]"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-bold text-[#0d0c22] hover:text-[#ea4c89] cursor-pointer">
              <span>{item.question}</span>
              <ChevronDown className="h-4 w-4 shrink-0 text-[#6e6d7a] transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-[#ea4c89]" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden pb-4 text-[14px] text-[#524b63] leading-[21px]">
            {item.answer}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
