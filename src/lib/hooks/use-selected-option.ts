import { useState } from 'react';

/** Which option of the example decision is chosen. The first one is the option that the agent proposes. */
export const useSelectedOption = (): { selected: number; select: (index: number) => void } => {
  const [selected, setSelected] = useState(0);
  return { selected, select: setSelected };
};
