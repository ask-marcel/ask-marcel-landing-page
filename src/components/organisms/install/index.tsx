import type { FC } from 'react';
import { LinkButton } from '../../atoms/link-button';
import { DownloadCard } from '../../molecules/download-card';
import { SectionHeader } from '../../molecules/section-header';
import type { Step } from '../../molecules/step-list';
import { StepList } from '../../molecules/step-list';
import type { CreateLink } from '../../types';

export type InstallProps = {
  createLink: CreateLink;
  title: string;
  description: string;
  steps: Step[];
  downloads: {
    note: string;
    /** Where a visitor compares the file with the published one. Absent while there is no file. */
    fingerprint?: { name: string; href: string };
    targets: { name: string; detail: string; label: string; href?: string }[];
  };
};

/** The downloads belong to the first step, so they stand inside it. */
export const Install: FC<InstallProps> = ({ createLink, title, description, steps, downloads }) => (
  <section id="install" className="scroll-mt-16 border-t border-primary-200 bg-white py-12 sm:py-28">
    <div className="mx-auto max-w-5xl px-6 lg:px-8">
      <SectionHeader title={title} description={description} />
      <StepList
        steps={steps}
        firstStepSlot={
          <>
            <ul className="mt-4 grid gap-2 sm:grid-cols-3 sm:gap-4">
              {downloads.targets.map((target) => (
                <DownloadCard key={target.name} createLink={createLink} {...target} />
              ))}
            </ul>
            <p className="mt-3 text-sm font-medium text-primary-950">{downloads.note}</p>
            {downloads.fingerprint && (
              <LinkButton Link={createLink(downloads.fingerprint.href)} variant="secondary" size="sm" className="mt-3">
                {downloads.fingerprint.name}
              </LinkButton>
            )}
          </>
        }
      />
    </div>
  </section>
);

Install.displayName = 'Install';
