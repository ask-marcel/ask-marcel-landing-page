import type { FC } from 'react';
import { RuleMark } from '../../atoms/rule-mark';
import { Disclosure } from '../../molecules/disclosure';

export type QuestionsProps = {
  title: string;
  faqs: { question: string; answer: string }[];
};

export const Questions: FC<QuestionsProps> = ({ title, faqs }) => (
  <section id="faq" className="mx-auto max-w-310 px-5 pt-[clamp(5.25rem,9vw,8.5rem)] md:px-6">
    <RuleMark />
    <div className="grid gap-8 md:grid-cols-[1fr_1.7fr]">
      <h2 className="text-section font-medium">{title}</h2>
      <div className="grid gap-2 max-md:-mx-1.5">
        {faqs.map(({ question, answer }) => (
          <Disclosure key={question} title={question}>
            <p>{answer}</p>
          </Disclosure>
        ))}
      </div>
    </div>
  </section>
);

Questions.displayName = 'Questions';
