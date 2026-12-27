import type { AnchorHTMLAttributes, ComponentType } from 'react';

/** A link element supplied by the application, typed against plain HTML anchor attributes. */
export type LinkComponent = ComponentType<AnchorHTMLAttributes<HTMLAnchorElement>>;

/**
 * Builds a link component for an href. Injected by the page shell so the design system
 * renders navigation without knowing which router or framework provides it.
 */
export type CreateLink = (href: string) => LinkComponent;

/** The six colours of Marcel: his own one, and one for each kind of work. */
export type Tone = 'you' | 'mail' | 'meetings' | 'slides' | 'tasks' | 'documents';

/** Where Marcel looks and what he holds. */
export type Mood = 'awake' | 'reading' | 'writing' | 'waiting' | 'done';

/** Finished and quiet, not yet seen, or in its one movement. */
export type CardStage = 'still' | 'waiting' | 'playing';

/** The pill at the foot of a card: what happened, and one more word on it. */
export type CardResult = { strong: string; soft: string };
