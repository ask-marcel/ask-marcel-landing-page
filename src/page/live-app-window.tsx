import type { FC } from 'react';
import type { AppWindowProps } from '../components/organisms/app-window';
import { AppWindow } from '../components/organisms/app-window';
import { useCalm } from '../lib/hooks/use-calm';
import { useInView } from '../lib/hooks/use-in-view';
import { usePause } from '../lib/hooks/use-pause';
import { usePlay } from '../lib/hooks/use-play';
import { getPageConfig } from '../config/page-config';
import { plays } from '../lib/play/plays';
import { chooseTalk, nextScene, shownScene, waitOf } from '../lib/play/talk-scene';

const { app } = getPageConfig();
const next = nextScene(app.talks);
const wait = waitOf(app.talks);

/** Holds the clock here and not in the page, so a new line renders the window again and not every section. */
export const LiveAppWindow: FC = () => {
  const calm = useCalm();
  const { place, inView } = useInView();
  const { paused, toggle } = usePause();
  const [scene, setScene] = usePlay({ talk: 0, line: 0, chosen: false }, next, wait, plays({ inView, paused, calm }));
  const shown = shownScene(app.talks, scene, calm);
  const props: AppWindowProps = {
    ...app,
    talk: shown.talk,
    line: shown.line,
    spoken: scene.chosen ? scene.talk : 0,
    paused,
    onTogglePause: toggle,
    onChoose: (talk) => setScene(chooseTalk(app.talks, talk, plays({ inView: true, paused, calm }))),
  };

  return (
    <div ref={place}>
      <AppWindow {...props} />
    </div>
  );
};

LiveAppWindow.displayName = 'LiveAppWindow';
