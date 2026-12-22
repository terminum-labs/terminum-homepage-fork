/* Every scroll distance, duration and easing on the page lives here.
   Distances are pixels of page scroll. Durations are milliseconds. */
window.MOTION_DEFAULTS = {
  smoothing: 90,            // time constant of the scroll follow. 0 = locked to the scrollbar

  introStep: 520,           // time between two deployment steps completing on load
  introCompleteHold: 440,   // show all five green checks before changing the card
  introMorph: 640,          // resize to the Live card
  introFade: 240,           // fade each card view

  wordHold: 2000,           // hero headline: time each rotating word stays (SaaS, App, Agent)
  wordMove: 600,            // time one word takes to replace the previous one

  statementScroll: 1400,    // pinned word fill
  statementEase: 'linear',

  accordionStep: 700,       // scroll per accordion item (desktop only)
  accordionBuffer: 100,     // extra scroll past the edge of an item before it changes, in either direction
  accordionDwell: 500,      // shortest time an item stays open while scrolling, so a fast flick does not flash through them
  flowStep: 420,            // time each processing chip spins before its check
  flowStagger: 90,          // delay between items fading in inside the panel
  flowFade: 450,            // duration of one fade in

  countUp: 1400,            // stats count up

  navScroll: 1200,          // smooth scroll from a nav link to its section. Short distances take less time
  navEase: 'easeInOutCubic'
};
