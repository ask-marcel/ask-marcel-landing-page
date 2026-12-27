/**
 * The page on GitHub for the release whose files the buttons give. It comes from the address of the
 * files, so a new release changes one address: `links.releaseFiles` in the catalogue.
 */
export const releasePageOf = (releaseFiles: string): string => releaseFiles.replace(/\/latest\/download$/, '/latest').replace(/\/download\/([^/]+)$/, '/tag/$1');
