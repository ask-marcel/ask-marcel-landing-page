import type { FC } from 'react';

/** One script tag for each schema.org object. */
export const JsonLd: FC<{ entries: object[] }> = ({ entries }) => (
  <>
    {entries.map((entry) => {
      const json = JSON.stringify(entry);
      return <script key={json} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
    })}
  </>
);

JsonLd.displayName = 'JsonLd';
