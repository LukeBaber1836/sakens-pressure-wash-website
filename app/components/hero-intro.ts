// The homepage intro: the page holds white for half a second, the video card fades in, then the copy
// fades up with the nav, and the trust pill rises into the card's notch. Once everything has settled, a
// hand-drawn line underlines the phone number. The fades are CSS animations with their delays written
// on the elements, so they run from first paint; these are the scripted cues, in ms from when the
// page's scripts start.
export const HERO_INTRO = {
  copyAt: 1000,
  pillAt: 1800,
  // Half a second after the pill has finished rising.
  underlineAt: 2900,
};

/**
 * Whether to play the intro. It's skipped when motion is reduced, or when the page opens scrolled
 * away from the hero (a reload partway down), where there'd be nothing to see it play on.
 */
export function shouldPlayHeroIntro() {
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    window.scrollY === 0
  );
}
