import { describe, expect, it } from 'bun:test';
import type { ReactElement, ReactNode } from 'react';
import { Children, isValidElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import copy from '../../data/copy/en.json';
import { PauseButton } from '../components/atoms/pause-button';
import { DecisionScreen } from '../components/molecules/decision-screen';
import { AppWindow } from '../components/organisms/app-window';
import { InstallShow } from '../components/organisms/install-show';
import { getPageConfig } from '../config/page-config';
import { useAnswer } from '../lib/hooks/use-answer';
import { usePause } from '../lib/hooks/use-pause';
import { filmStills } from '../lib/play/install-film';
import HomePage from './home-page';
import { WorkCards } from './work-section';

type Pressable = ReactElement<{ onClick: () => void; children: ReactNode }>;

/** The buttons that a component draws itself, in their order on the page. */
const buttonsOf = (node: ReactNode): Pressable[] =>
  Children.toArray(node).flatMap((child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) return [];
    return child.type === 'button' ? [child as Pressable] : buttonsOf(child.props.children);
  });

const { app, film, install, work } = getPageConfig();
const { yes, no } = work.screens.day;
const page = renderToStaticMarkup(<HomePage year={2031} />);
const noChange = (): void => undefined;

describe('the visitor who answers the decision', () => {
  it.each([
    ['Yes', 0, yes],
    ['Not now', 1, no],
  ])('gives the answer that stands on the button: %s', (label, index, expected) => {
    const given: unknown[] = [];
    const button = buttonsOf(DecisionScreen({ ...work.screens.day, onAnswer: (answer) => given.push(answer) }) as ReactNode).at(index)!;
    button.props.onClick();

    expect(button.props.children).toBe(label);
    expect(given).toEqual([expected]);
  });

  it.each([
    ['Yes', yes, no],
    ['Not now', no, yes],
  ])('sees the result of %s in the first card, and a screen reader reads it out', (_, answer, other) => {
    const [, live = '', ...more] = renderToStaticMarkup(<WorkCards answer={answer} onAnswer={noChange} />).split('aria-live="polite"');
    const result = live.slice(0, live.indexOf('</p>'));

    expect(more).toEqual([]);
    expect(result).toContain(answer.strong);
    expect(result).toContain(answer.soft);
    expect(result).not.toContain(other.strong);
  });

  it('keeps the answer that he gave', () => {
    const Visitor = (): string => {
      const { answer, choose } = useAnswer();
      if (!answer) choose(no);
      return answer?.strong ?? 'none';
    };

    expect(renderToStaticMarkup(<Visitor />)).toBe(no.strong);
  });
});

describe('the visitor who pauses a film', () => {
  it('stops it with the button, and starts it again with the same button', () => {
    const states: boolean[] = [];
    const Visitor = (): null => {
      const { paused, toggle } = usePause();
      states.push(paused);
      if (states.length < 3) buttonsOf(PauseButton({ control: app.control, paused, onToggle: toggle }) as ReactNode)[0]!.props.onClick();
      return null;
    };
    renderToStaticMarkup(<Visitor />);

    expect(states).toEqual([false, true, false]);
  });

  it.each([true, false])('stops each movement in the install film too, when paused is %p', (paused) => {
    const stills = filmStills(film.screen.message, film.screen.did.length);
    const markup = renderToStaticMarkup(
      <InstallShow {...film} {...install} requirements="" frame={stills[0]!} stills={stills} paused={paused} onTogglePause={noChange} place={null} />
    );

    expect(markup.includes('[animation-play-state:paused]')).toBe(paused);
    expect(markup).toContain(`>${paused ? film.control.play : film.control.pause}<span class="sr-only"> ${film.control.what}</span>`);
  });
});

describe('the visitor who chooses a talk', () => {
  it('gets the talk of the button that he pressed', () => {
    const chosen: number[] = [];
    const window = AppWindow({ ...app, talk: 0, line: 0, spoken: 0, paused: false, onTogglePause: noChange, onChoose: (talk) => chosen.push(talk) });
    buttonsOf(window as ReactNode).forEach((button) => button.props.onClick());

    expect(chosen).toEqual(app.talks.map((_, index) => index));
  });
});

describe('what the page tells about itself', () => {
  it('says beside the cards that all examples are invented', () => {
    expect(copy.work.note).toBe('All examples are invented.');
    expect(page.slice(page.indexOf('id="features"'), page.indexOf('id="limits"'))).toContain(copy.work.note);
  });

  it('starts a talk that needs the daily plan with the order for it', () => {
    const [slides, documents] = ['slides', 'documents'].map((id) => app.talks.find((talk) => talk.id === id)!.lines[0]!.text);

    expect([slides, documents]).toEqual([expect.stringContaining('Ask Marcel, make my plan'), expect.stringContaining('Ask Marcel, make my plan')]);
  });

  it('ends the install film as the real install ends, with the sentence for a new session', () => {
    expect(copy.film.ready).toContain('Open a new session');
    expect(copy.film.ready).toContain('"first Ask Marcel run"');
    expect(copy.film.note).toContain('again after about a day');
  });

  it('warns beside the files that Safari on a Mac can unzip them', () => {
    expect(page.slice(page.indexOf('id="install"'))).toContain('On a Mac, use Chrome or Edge: Safari can unzip the file.');
  });
});

describe('a visitor with no mouse, no script or a printer', () => {
  it('skips the menu and nothing else', () => {
    expect(page).toMatch(/^<a href="\/?#content"/);
    expect(page).toContain('<main id="content">');
  });

  it('sees no button that needs a script', () => {
    const needScript = [...page.matchAll(/<button[^>]*class="([^"]*)"/g)].map(([tag, look = '']) => ({ tag, look }));
    const inVisibleGroup = needScript.filter(({ tag, look }) => !/noscript:hidden/.test(look) && !tag.includes('aria-pressed="true"'));

    // Yes and Not now go away together with the row that they stand in.
    expect(inVisibleGroup).toHaveLength(2);
    expect(page).toMatch(/<div class="[^"]*noscript:hidden[^"]*"><button[^>]*>Yes<\/button><button[^>]*>Not now<\/button><\/div>/);
  });

  it('can scroll the open menu when the screen is low', () => {
    const [menu = ''] = /<nav id="mobile-menu"[^>]*>/.exec(page) ?? [];

    expect(menu).toMatch(/max-h-\[calc\(100dvh/);
    expect(menu).toContain('overflow-y-auto');
  });

  it('prints each card complete', () => {
    const waiting = [...page.matchAll(/[^\s"]*opacity-0(?=[\s"])/g)].map((match) => match[0]).filter((name) => name.includes('stage=waiting'));

    expect(waiting.length).toBeGreaterThan(10);
    expect(waiting.filter((name) => !name.includes('not-print:'))).toEqual([]);
  });
});
