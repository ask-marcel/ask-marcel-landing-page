/** What the app window shows: which talk, and how many of its lines. */
export type TalkScene = { talk: number; line: number; chosen: boolean };

type Talks = readonly { lines: readonly { id: string }[] }[];

const lastLineOf = (talks: Talks, talk: number): number => (talks.at(talk)?.lines.length ?? 1) - 1;

/** One line more. After the last one: the talk again when the visitor chose it, and the next kind of work when not. */
export const nextScene =
  (talks: Talks) =>
  ({ talk, line, chosen }: TalkScene): TalkScene => {
    if (line < lastLineOf(talks, talk)) return { talk, line: line + 1, chosen };
    return { talk: chosen ? talk : (talk + 1) % talks.length, line: 0, chosen };
  };

/** A talk that nobody plays shows all its lines at once. */
export const chooseTalk = (talks: Talks, talk: number, plays: boolean): TalkScene => ({ talk, line: plays ? 0 : lastLineOf(talks, talk), chosen: true });

/** What the window shows: with less motion no line comes later, so the talk is there complete. */
export const shownScene = (talks: Talks, scene: TalkScene, calm: boolean): TalkScene => (calm ? { ...scene, line: lastLineOf(talks, scene.talk) } : scene);

/** How long a scene stays, in milliseconds: the time before the next line, or the time to read the end. */
export const waitOf =
  (talks: Talks) =>
  ({ talk, line }: TalkScene): number =>
    line < lastLineOf(talks, talk) ? 1400 : 5000;
