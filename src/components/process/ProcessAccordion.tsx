"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

export function ProcessAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion.Root
      type="single"
      collapsible
      defaultValue="faq-0"
      className="divide-y divide-hairline border-y border-hairline"
    >
      {items.map((item, idx) => (
        <Accordion.Item key={item.q} value={`faq-${idx}`} className="group">
          <Accordion.Header>
            <Accordion.Trigger className="flex w-full items-center justify-between gap-6 py-6 text-left font-serif text-[1.35rem] font-normal leading-snug text-charcoal transition-colors hover:text-bronze-deep sm:text-[1.6rem]">
              <span>{item.q}</span>
              <Plus
                className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:text-charcoal"
                strokeWidth={1.35}
                aria-hidden="true"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden pb-6 pr-4 text-[14.5px] leading-relaxed text-graphite sm:pr-8 sm:text-[15px]">
            {item.a}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
