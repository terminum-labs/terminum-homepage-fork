/* Every scroll distance, duration and easing on the page lives here.
   Distances are pixels of page scroll. Durations are milliseconds. */
window.MOTION_DEFAULTS = {
  introStep: 520,           // time between two deployment steps completing on load
  introCompleteHold: 440,   // show all five green checks before changing the card
  introMorph: 640,          // resize to the Live card
  introFade: 240,           // fade each card view

  parallaxBlue: 60,         // hero panel layers: speed in % of the page scroll
  parallaxRock: 80,
  parallaxLime: 95,

  wordHold: 3000,           // hero headline: time each rotating word stays
  wordMove: 800,            // time the letters take to shuffle into the next word
  wordGlyph: 50,            // time each random letter shows during the shuffle

  hostingCreditScroll: 500,
  hostingCreditMove: 300,

  overviewRevealDuration: 480,
  overviewRevealOffset: 12,

  howChipFade: 200,
  howChipStagger: 200,

  navScroll: 1200,          // smooth scroll from a nav link to its section. Short distances take less time
  navEase: 'easeInOutCubic'
};
