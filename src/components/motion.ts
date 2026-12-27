import type { CSSProperties } from 'react';

/**
 * A piece of a card that comes in with the one movement of the card. The card says its stage in `data-stage`.
 * With no stage, with less motion or with no script the piece is simply there.
 */
export const enters = 'group-data-[stage=playing]/card:motion-safe:animate-enter group-data-[stage=waiting]/card:motion-safe:opacity-0';

/** When in the movement a piece comes, in milliseconds. */
export const after = (milliseconds: number): CSSProperties => ({ animationDelay: `${milliseconds}ms` });
