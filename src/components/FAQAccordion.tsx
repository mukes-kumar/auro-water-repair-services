import {Plus} from 'lucide-react';
import {useId, useState} from 'react';

export interface FAQItem {
  question: string;
  answer: string;
}

export function FAQAccordion({items}: {items: FAQItem[]}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-[#d6e6ed] border-t border-b border-[#d6e6ed] dark:divide-[#1a3b59] dark:border-[#1a3b59]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-btn-${index}`;

        return (
          <div key={item.question}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#0369a1] dark:hover:text-[#22d3ee]"
            >
              <span className="font-[Manrope] text-[16px] font-semibold text-[#082036] sm:text-[17px] dark:text-[#f2f8fa]">
                {item.question}
              </span>
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d6e6ed] text-[#3f586e] transition-transform duration-200 dark:border-[#1a3b59] dark:text-[#98b4c9] ${
                  isOpen ? 'rotate-45 border-[#0891b2] text-[#0891b2] dark:border-[#22d3ee] dark:text-[#22d3ee]' : ''
                }`}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-6 text-[15px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
