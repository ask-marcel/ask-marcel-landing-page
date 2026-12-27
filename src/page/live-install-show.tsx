import type { FC } from 'react';
import { InstallShow } from '../components/organisms/install-show';
import { getPageConfig } from '../config/page-config';
import { useCalm } from '../lib/hooks/use-calm';
import { useInView } from '../lib/hooks/use-in-view';
import { usePause } from '../lib/hooks/use-pause';
import { usePlay } from '../lib/hooks/use-play';
import { filmStills, installFilm } from '../lib/play/install-film';
import { plays } from '../lib/play/plays';

const { film: show, install } = getPageConfig();
const { message, did } = show.screen;
const film = installFilm(message, did.length);
const stills = filmStills(message, did.length);
const next = (moment: number): number => (moment + 1) % film.length;
const wait = (moment: number): number => film.at(moment)?.wait ?? 0;

/** With less motion the three still pictures stand in the place of the film, so it never plays. */
export const LiveInstallShow: FC = () => {
  const calm = useCalm();
  const { place, inView } = useInView();
  const { paused, toggle } = usePause();
  const [moment] = usePlay(0, next, wait, plays({ inView, paused, calm }));
  const frame = film.at(moment)?.frame ?? stills[0]!;

  return (
    <InstallShow
      {...show}
      frame={frame}
      stills={stills}
      allSteps={install.allSteps}
      requirements={install.description}
      steps={install.steps}
      paused={paused}
      onTogglePause={toggle}
      place={place}
    />
  );
};

LiveInstallShow.displayName = 'LiveInstallShow';
