export type Platform = { id: string; name: string; detail: string; status: string };

export type DownloadTarget = {
  name: string;
  detail: string;
  /** The text of the button, or of the label that replaces it. */
  label: string;
  /** Only a platform with a published file has an address: with no address there is no button. */
  href?: string;
};

type DownloadTexts = { button: string; coming: string; releaseFiles: string };

/** Fails closed: every status other than `ready` shows the label and gives no address. */
export const toDownloadTarget = ({ id, name, detail, status }: Platform, { button, coming, releaseFiles }: DownloadTexts): DownloadTarget => {
  if (status !== 'ready') return { name, detail, label: coming };
  return { name, detail, label: button.replace('{name}', name), href: `${releaseFiles}/ask-marcel-${id}.zip` };
};
