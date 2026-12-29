/** Removes the query and the anchor: they can hold a name or an address of a visitor, and the page is the same without them. */
export const withoutQuery = <Sent extends { url: string }>(event: Sent): Sent => ({ ...event, url: event.url.replace(/[?#].*$/, '') });

/** Vercel gives this value while it builds the published site. A local build, a test and a preview count nobody. */
export const countsVisits = ({ VERCEL_ENV }: { [name: string]: string | undefined }): boolean => VERCEL_ENV === 'production';
