/** A film plays only for a visitor who can see it, did not pause it, and did not ask for less motion. */
export const plays = ({ inView, paused, calm }: { inView: boolean; paused: boolean; calm: boolean }): boolean => inView && !paused && !calm;
