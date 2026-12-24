# Terminum homepage: build spec

December 22, 2026

Rebuild the Terminum homepage so that it looks like the Figma file and moves like the demo. Every distance, duration and easing below is the value the demo runs today; scroll values may still be tuned.

## Sources and rules

| Source | Use it for |
| --- | --- |
| [Figma file](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-291) | Layout, components, variables, copy. Read the annotations on the frames. |
| [Demo](../demo) | Motion, responsive behaviour, interaction. Plain HTML, CSS and JavaScript, no libraries. |
| [Components and type](COMPONENTS.md), [tokens](../tokens/tokens.css) | Component variants, text styles, token values. |
| [Team and Contact](PAGES.md) | The other two pages. |
| [Motion values](../demo/motion.config.js) | Every distance, duration and easing in one file. |
| [Figma annotations](FIGMA-ANNOTATIONS.md) | The annotations as text, with a link to each layer. |

Content that is not in the main layout sits in separate Figma sections:

- [Hero stages](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-11162)
- [Use case tabs](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=20-9377)
- [How it works, accordion and UI screens](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=19-7200)
- [FAQs](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-11235)
- [Migration tabs and agent commands](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=29-3576)

Rules when sources differ:

1. Motion and behaviour: this spec, then the demo.
2. Look and copy: the Desktop / Light frame in Figma.
3. The tablet and mobile frames show an older content order in two places. Follow desktop there (see Tablet and mobile).
4. Do not ship `tuner.js`, `tuner.css` or the “Tune motion” button. They are review tools.

## Layout and tokens

The page has three layouts. The navigation bar is sticky on all of them, and one “stage” is the visible height below it: `100svh − navigation height`.

|  | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Width | 1200px and up | 768 to 1199px | below 768px |
| Figma frame | 1600 | 834 | 390 |
| Navigation height | 72px | 72px | 64px |
| Blue panel margin | 12px | 12px | 8px |
| Page margin | 52px | 40px | 20px |
| Content width, max | 1240px | 754px | 350px |
| H1 | 46 to 60px, 3.75vw | 52px | 40px |
| H2 | 50 to 68px, 4.25vw | 54px | 40px |
| H3 | 48px | 40px | 32px |
| Stat number | 72px | 60px | 56px |

- From 1100 to 1400px wide, large body copy (Body XL and Body LG) is 16px. Outside that range it is 20px and 18px on desktop, 18px on tablet and 17px on mobile. Headings use Manrope, UI text uses Geist, labels and code use DM Mono. All three are self-hosted in `fonts/`.
- Use the CSS variables in [tokens.css](../tokens/tokens.css), which carry the Figma names: `color/bg/page` is `--color-bg-page`. The demo's own CSS uses shorter names.
- Navigation links collapse into a full-screen menu on tablet and mobile. Mobile also shortens “Register Today” to “Register” and moves “Log in” into the menu.
- The logo is one component for light and dark: blue outline, white computer, wordmark in the text colour. The outline is `#0000FD` in light and `#2E2EFF` in dark.

Page order: hero, stats, statement, integrations, use cases, how it works, first deployment in 3 steps, migration, quote, pricing, FAQ, footer. Confirm spacing against the Desktop / Light frame.

## Motion foundations

Scroll animations are a direct function of scroll position, so they run in both directions and stop where the user stops. Never intercept or block the scroll: the “hijack” is `position: sticky` inside a tall container.

1. Keep all values in one config file, as in `motion.config.js`.
2. Run one `requestAnimationFrame` loop that reads `scrollY`.
3. Smooth the position before using it: `pos += (scrollY − pos) × (1 − e^(−dt / 90))`, with `dt` in milliseconds.
4. Turn position into progress: `progress = clamp((pos − start) / length, 0, 1)`, then apply the easing.
5. Measure positions again on resize, on content height change and after fonts load.

| Setting | Config key | Value |
| --- | --- | --- |
| Scroll smoothing | `smoothing` | 90ms |
| Hold on intro | `heroHold1` | 200px |
| Intro to deployment ready | `heroMove1` | 500px, easeInOutCubic |
| Hold on deployment ready | `heroHold2` | 700px |
| Ready to deployment failed | `heroMove2` | 500px, easeOutCubic |
| Hold on deployment failed | `heroHold3` | 900px |
| Delay between blueprint cards | `cardStagger` | 0.06 of the 500px |
| Deployment steps on load | `introStep` | 520ms each |
| Headline word stays | `wordHold` | 3000ms |
| Headline word shuffle | `wordMove`, `wordGlyph` | 800ms, a new random letter every 50ms |
| Statement fill | `statementScroll` | 1400px, linear |
| Accordion item | `accordionStep` | 700px each, plus a 100px buffer (accordionBuffer) and a 500ms minimum time (accordionDwell) |
| Processing chip | `flowStep` | 420ms each |
| Stagger between items in a UI panel | `flowStagger` | 90ms × 1.5 |
| Fade in | `flowFade` | 450ms |
| Stats count up | `countUp` | 1400ms, easeOutCubic |

```js
easeOutCubic   = t => 1 - (1 - t) ** 3
easeInOutCubic = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2
```

## Hero: three moments over 2800px

The hero stays pinned under the navigation bar for 2800px of scroll while the blue panel plays three moments. The container is `stage + 2800px + stage` tall. The extra stage lets the next section slide up over the panel while it is still pinned.

| Scroll | What the user sees |
| --- | --- |
| 0 to 200px | Intro, still. |
| 200 to 700px | Transition to “Your deployment is ready”. |
| 700 to 1400px | Deployment ready, still. |
| 1400 to 1900px | Transition to “or is it?”. |
| 1900 to 2800px | Deployment failed, still. |
| After 2800px | The rest of the page passes over the pinned panel, then normal scroll. |

### Rotating headline word

- The word after “Deploy your” rotates between “app.”, “agent.” and “SaaS.”, then starts again. The full stop belongs to the word.
- Each word stays for 3000ms, then its letters shuffle into the next word in 800ms without sliding or fading. A shuffling letter shows a random letter from `bcdghnpqsvxz` every 50ms, capitalized in the first position only when the next word begins with a capital.
- Letter `c` starts at `c / longer length × 0.3` of the change and settles at `0.4 + 0.6 × c / new length`. Extra letters disappear 0.3 of the change after they start.
- Stack hidden copies of the words in one grid cell and place the visible word on top, so the line always reserves the width of the longest word. Keep “your” and the rotating word on the same line.
- Screen readers get the fixed headline “Deploy your app, SaaS or agent. Our agent keeps it running”. With reduced motion the word stays on “app.”
- Do not start a shuffle while the tab is hidden.

### On load

- The deployment card shows five steps. Each one turns from spinner to green check, 520ms apart.
- The last step keeps spinning until the user starts to scroll, then it completes.

### Intro to deployment ready

- The panel covers the right half of the screen: 50vw minus the 12px margin. Its left edge moves to the page margin and covers the hero text. Animate `clip-path: inset(0 0 0 X round 16px)`, not width, so the texture does not stretch.
- The deployment card keeps its centre and changes from 472 × 356 to 434 × 470. It never moves sideways.
- The steps fade out in the first 40% of the transition. The publish summary fades in between 30% and 70%.
- The status tag crossfades from “Deploying” to “Live”.
- The stone and lime shapes slide out to the bottom right.
- The headline “Your deployment is ready” is uncovered by the panel edge.

### Deployment ready to failed

- Five blueprint cards slide out from behind the deployment card. They start at its centre at 72% scale and 14° of extra rotation, and settle at 100% and their final angle.
- The tag crossfades to “Deployment Needs Attention”, and the check icon to the annoyed face, between 10% and 60% of the transition.
- “or is it?” fades in between 45% and 85%. Reserve its space from the start so the headline does not move.

Final centre of each blueprint card, measured from the centre of the deployment card:

| Card | x | y |
| --- | --- | --- |
| Receipt | 320px | 191px |
| Support email | 284px | −259px |
| Bill spike | −318px | 215px |
| Vulnerability | −351px | −175px |
| SEO audit | −44px | −309px |

The card cluster scales down as one group when the panel is shorter than 880px or narrower than 720px.

## Stats and statement

- **Stats:** each number counts up from 0 once, when 60% of it is visible. It lasts 1400ms, and on desktop each stat starts 120ms after the previous one.
- **Statement:** the section is `stage + 1400px` tall and its text is pinned in the vertical centre. Words change from `text/ghost` to `text/primary` one after another, linear with scroll. The section releases when the last word is full.

## Interactive sections

### Navigation links

- Links to a section of the page scroll smoothly and stop with the section right below the navigation bar. This applies to the desktop navigation, the mobile menu, the logo and the “Use Cases” button in the hero.
- The scroll takes up to 1200ms with easeInOutCubic (`navScroll`, `navEase`): `1200 × min(1, 0.4 + distance / 4000)`.
- Measure the target on every frame, so a layout change on the way does not cause a wrong landing.
- A wheel, touch, click or key press from the user cancels it at once. With reduced motion it jumps directly.
- “Why Terminum” goes to the stats, “Use Cases”, “How it works”, “Pricing” and “FAQ” to their sections.

### Use cases

- Four tabs: SaaS, Apps, Agents, Websites. A tab changes the app image, the deployment panel, the headline, the copy, the tags and the button label.
- The active tab background slides to the new tab.
- The three deployment steps appear 450ms apart. Each spinner turns into a check 350ms after it appears.
- The section keeps the height of its tallest tab, so the page does not jump.

### How it works, desktop

- The blue visual is 50vw minus the margin and one stage tall, sticky under the navigation bar.
- The accordion is sticky 40px below the navigation bar. It advances one item every 700px, 2800px in total. An item changes only once the scroll is 100px past its edge, in either direction, and stays open for at least 500ms. After a fast flick, go straight to the item that matches the scroll position.
- A click on an item opens it and scrolls to that item’s position, so scroll and state always agree. A click on the open item closes it. Only one item is open at a time.
- Items open and close by animating `grid-template-rows` from `0fr` to `1fr`, 500ms, `cubic-bezier(.65, 0, .35, 1)`.
- The UI in the visual replays every time its item opens, in this order:
  1. Each processing chip spins for 420ms, then shows its result icon.
  2. The panel fades in, followed by its content, staggered.
  3. The bottom line draws and the last chip appears.
- On tablet and mobile each item’s visual is as tall as its UI, with 20px above and below.

### Everything else

| Element | Behaviour |
| --- | --- |
| Agent selector | Dropdown with Claude, Codex and Gemini CLI. The command on the right changes with the selection. |
| Copy buttons | Copy the command or the email address and confirm with a short message. |
| Migration tabs | Vercel, Railway, Cloudflare. Terminal lines appear one by one, 380ms apart, on each selection. |
| FAQ | One item open at a time. A click on the open item closes it. |
| Deploy, Register, Get Started, Log in and plan buttons | Open `https://app.terminum.ai`. |

## Tablet and mobile

The hero keeps the same idea: the blue panel pins and plays the same three moments over the same 2800px.

- The hero text scrolls away normally. When the blue panel reaches the navigation bar it pins, one stage tall, and the 2800px start there.
- The panel is already full width, so there is no left-edge movement. The headline fades in above the card instead, and the card moves down to the centre of the space left below it.
- The deployment steps start when 45% of the panel is visible.
- On mobile, multiply the horizontal offsets of the blueprint cards by 0.66. They may run off the panel edges.
- The statement pins and fills the same way as on desktop.
- How it works is a regular accordion with no pinning. Each item contains its own copy and its own UI visual, which plays when the item opens. The first item is open on load.

Where the Figma tablet and mobile frames differ from desktop, follow desktop:

- The stats sit below the blue panel, not inside it.
- “Your first deployment” has no “from Your Dashboard / with Your Agent” tabs. The three steps come first and the agent command follows.

## Dark mode, accessibility and performance

**Dark mode**

- The footer toggle switches it by changing one attribute on the root element. The page starts in light mode.
- Use the Dark values of the Figma variables. Accent text turns lime, and the headline highlight turns blue.
- The app screenshots, the how-it-works panels and the Pro plan stay light.

**Accessibility**

- With `prefers-reduced-motion`, scroll moments switch instantly halfway through each transition, the statement is already full, the stats show their final value, and timed sequences finish at once.
- Tabs use `role="tab"` with arrow keys. Accordion buttons set `aria-expanded`. Every control shows a visible focus ring.
- The statement is read as one sentence by screen readers, not word by word.

**Performance**

- Scroll frames change `transform`, `opacity` and `clip-path`. The one exception is the deployment card, which changes width and height.
- Use `svh` for stage height so mobile browser bars do not cause jumps.
- No parent of a sticky element may have `overflow: hidden`. Use `overflow-x: clip` on the body.

## Content to confirm before launch

The demo and Figma contain copy and numbers that the client has not confirmed.

- [ ] Security intro: “We scan every live commit for vulnerable packages and leaked secrets, and re-check your dependencies daily.”
- [ ] Deployment steps in the Apps, Agents and Websites tabs, which are example stories.
- [ ] Railway and Cloudflare terminal output, which uses example numbers.
- [ ] The Codex and Gemini CLI commands, tested against the live MCP server.
- [ ] “Start for free” in Pricing, because the plans show no free tier.
- [ ] The customer quote, which is a placeholder.
- [ ] Destinations for Blog, Team, Contact, Docs, the social links and the legal pages.

## Acceptance checklist

Test at 1600 × 900, 1280 × 720, 834 × 1112 and 390 × 844, in light and dark.

- [ ] The hero stays pinned for 2800px and each moment starts at the scroll position in the table.
- [ ] Scrolling back plays every hero moment in reverse.
- [ ] The deployment card centre does not move on desktop.
- [ ] The hero headline keeps its line breaks and height with all three rotating words.
- [ ] The headline does not move when “or is it?” appears.
- [ ] The stats section slides over the pinned panel with no gap or jump.
- [ ] The statement is empty when it pins and full when it releases.
- [ ] Scrolling down, the accordion changes at 800, 1500 and 2200px. Scrolling up, it changes at 2000, 1300 and 600px. A fast flick never flashes through the items, and a click never leaves it out of step with the scroll.
- [ ] On tablet and mobile the blue panel pins and the accordion does not.
- [ ] There is no horizontal scroll at any width.
- [ ] With reduced motion on, all content is reachable and readable.
- [ ] The tuning panel is not in the production build.
