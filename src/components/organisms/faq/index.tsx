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
    <section id="faq" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader title={title} description={description} />
        <ul className="grid gap-6 lg:grid-cols-2">
          {faqs.map((item) => (
            <li key={item.question}>
              {/* `group` belongs on the element that receives [open], so group-open:* can match. */}
              <details className="group rounded-md border border-primary-200 bg-white transition-colors hover:border-primary-300">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between p-6 text-lg font-semibold text-primary-950">
                  <span>{item.question}</span>
                  <span className="ml-4 shrink-0 transform transition-transform duration-300 group-open:rotate-180">
                    <ChevronDownIcon className="size-5 text-accent-600" />
                  </span>
                </summary>
                <div className="mx-6 mb-6 border-t border-primary-100 pt-4">
                  <p dangerouslySetInnerHTML={{ __html: item.answer }} className="text-sm leading-relaxed text-primary-700"></p>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
