"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm transition-colors"
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-inset bg-slate-50/50 hover:bg-slate-100/80 transition-colors"
              aria-expanded={isOpen}
            >
              <span className="font-bold text-sm sm:text-base text-[#0A2540] flex items-center gap-2.5">
                <HelpCircle className="h-4 w-4 text-blue-600 shrink-0" />
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-blue-600" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 py-4 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed bg-white">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
