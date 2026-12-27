import { useEffect, useState } from 'react';

/** Goes from scene to scene while `plays` is true. `next` and `waitOf` must keep their identity between two renders. */
export const usePlay = <Scene>(first: Scene, next: (scene: Scene) => Scene, waitOf: (scene: Scene) => number, plays: boolean): [Scene, (scene: Scene) => void] => {
  const [scene, setScene] = useState(first);

  useEffect(() => {
    if (!plays) return;
    const timer = setTimeout(() => setScene(next(scene)), waitOf(scene));
    return (): void => clearTimeout(timer);
  }, [scene, next, waitOf, plays]);

  return [scene, setScene];
};
