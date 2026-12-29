import type { FC, Ref } from 'react';
import { LinkButton } from '../../atoms/link-button';
import { Marcel } from '../../atoms/marcel';
import type { CardStage, CreateLink, Mood, Tone } from '../../types';

export type GetMarcelProps = {
  createLink: CreateLink;
  title: { keep: string; rest: string };
  /** The way back up to the files. */
  cta: { name: string; href: string };
  stage?: CardStage;
  place?: Ref<HTMLElement>;
};

const team: { tone: Tone; mood: Mood }[] = [
  { tone: 'mail', mood: 'done' },
  { tone: 'meetings', mood: 'awake' },
  { tone: 'slides', mood: 'done' },
  { tone: 'tasks', mood: 'waiting' },
  { tone: 'documents', mood: 'done' },
];

/** The last words of the page, and one button. The files and the steps stand further up, one time. */
export const GetMarcel: FC<GetMarcelProps> = ({ createLink, title, cta, stage = 'still', place }) => (
  <section ref={place} data-stage={stage} className="group/card mx-auto max-w-310 px-5 pt-[clamp(5.25rem,9vw,8.5rem)] md:px-6">
    <div className="mb-5.5 flex gap-1 min-[23rem]:gap-2.5">
      {team.map((member) => (
        <Marcel key={member.tone} {...member} life="once" className="w-[clamp(3.1rem,7vw,5.75rem)]" />
      ))}
    </div>
    <h2 className="mb-7 max-w-230 text-section font-medium text-balance md:mb-9">
      <span className="block">{title.keep}</span> <span className="block">{title.rest}</span>
    </h2>
    <LinkButton Link={createLink(cta.href)}>{cta.name}</LinkButton>
  </section>
);

GetMarcel.displayName = 'GetMarcel';
