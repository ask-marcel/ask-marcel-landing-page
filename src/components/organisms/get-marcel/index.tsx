import type { FC, Ref } from 'react';
import { LinkButton } from '../../atoms/link-button';
import { Marcel } from '../../atoms/marcel';
import type { DownloadLinkProps } from '../../molecules/download-link';
import { DownloadLink } from '../../molecules/download-link';
import type { CardStage, CreateLink, Mood, Tone } from '../../types';

export type GetMarcelProps = {
  createLink: CreateLink;
  title: { keep: string; rest: string };
  /** For a visitor on a phone or a tablet, which cannot run Marcel. */
  phone: string;
  downloads: {
    note: string;
    /** Where a visitor compares the file with the published one. Absent while there is no file. */
    fingerprint?: { name: string; href: string };
    targets: Omit<DownloadLinkProps, 'createLink'>[];
  };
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

export const GetMarcel: FC<GetMarcelProps> = ({ createLink, title, phone, downloads, stage = 'still', place }) => (
  <section id="install" ref={place} data-stage={stage} className="group/card mx-auto max-w-310 px-5 pt-[clamp(5.25rem,9vw,8.5rem)] md:px-6">
    <div className="mb-5.5 flex gap-1 min-[23rem]:gap-2.5">
      {team.map((member) => (
        <Marcel key={member.tone} {...member} life="once" className="w-[clamp(3.1rem,7vw,5.75rem)]" />
      ))}
    </div>
    <h2 className="max-w-230 text-section font-medium text-balance">
      <span className="block">{title.keep}</span> <span className="block">{title.rest}</span>
    </h2>
    <p className="mt-5 hidden text-lead pointer-coarse:block">{phone}</p>
    <ul className="mt-8 grid gap-3 max-md:-mx-1.5 md:mt-10 md:grid-cols-3">
      {downloads.targets.map((target) => (
        <DownloadLink key={target.name} createLink={createLink} {...target} />
      ))}
    </ul>
    <p className="my-4 max-w-190 text-soft">{downloads.note}</p>
    {downloads.fingerprint && (
      <LinkButton Link={createLink(downloads.fingerprint.href)} variant="secondary" size="sm">
        {downloads.fingerprint.name}
      </LinkButton>
    )}
  </section>
);

GetMarcel.displayName = 'GetMarcel';
