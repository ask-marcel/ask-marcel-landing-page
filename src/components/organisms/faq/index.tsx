import type { FC } from 'react';
import { ChevronDownIcon } from '../../atoms/icons/chevron-down-icon';
import { SectionHeader } from '../../molecules/section-header';

export type FrequentlyAskedQuestionsItem = {
  question: string;
  answer: string;
};

export type FrequentlyAskedQuestionsProps = {
  title: string;
  description: string;
  faqs: FrequentlyAskedQuestionsItem[];
};

export const FrequentlyAskedQuestions: FC<FrequentlyAskedQuestionsProps> = ({ faqs, title, description }) => {
  return (
    <section id="faq" className="scroll-mt-16 py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader title={title} description={description} />
        <ul className="grid gap-3 sm:gap-6 lg:grid-cols-2">
          {faqs.map((item) => (
            <li key={item.question}>
              {/* `group` belongs on the element that receives [open], so group-open:* can match. */}
              <details className="group rounded-md border border-primary-200 bg-white transition-colors hover:border-primary-300">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-5 py-3 text-base font-semibold text-primary-950 sm:p-6 sm:text-lg">
                  <span>{item.question}</span>
                  <span className="ml-4 shrink-0 transform transition-transform duration-300 group-open:rotate-180">
                    <ChevronDownIcon className="size-5 text-accent-600" />
                  </span>
                </summary>
                <div className="mx-5 mb-5 border-t border-primary-100 pt-4">
                  <p className="text-base leading-relaxed text-primary-700">{item.answer}</p>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
