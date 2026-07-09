# Frontend & UX Audit: moldcell.md

## Finding 1

**Area**: Perceived performance

**Observation**: The primary hero banner images on the homepage load without prioritization, causing a noticeable delay when network throttling (Fast 3G) is applied. DevTools reveals that standard `<img>` tags are used without priority hints, causing them to compete with third-party tracking scripts.

**Why it matters**: Users on slow mobile data connections experience a blank space where the most important marketing message should be. This visual delay degrades trust and increases bounce rates before the user even sees the current promotional offers.

**Suggested fix**: Add `<link rel="preload">` in the document head specifically for the first slide's image. Apply `fetchpriority="high"` directly to the hero `<img>` tag to ensure the browser fetches it before lower-priority assets.

---

## Finding 2

**Area**: Accessibility

**Observation**: When navigating the main header menu and footer links using the `Tab` key, there are no visible focus indicators. The site's CSS appears to set `outline: none;` on anchor tags without providing a custom visual fallback.

**Why it matters**: Users relying on keyboard navigation or screen readers cannot visually determine which interactive element is currently selected. This creates a severe barrier for accessibility, making it nearly impossible for these users to browse subscription plans or access support.

**Suggested fix**: Implement a global `:focus-visible` pseudo-class that applies a clear 2px solid border or outline using the Moldcell brand purple. Remove any overarching `outline: none;` rules from the global CSS reset.

---

## Finding 3

**Area**: Responsive design

**Observation**: On smaller mobile viewports (e.g., under 375px), the quick options menu located immediately below the main promotional banner clips the content without allowing scrolling, making peripheral options completely inaccessible.

**Why it matters**: A broken navigation layout acts as a hard blocker. Users are physically prevented from seeing or tapping specific service categories, leading to immediate frustration and a direct loss in conversion for the hidden offerings.

**Suggested fix 1**: Refactor the options menu from a flat horizontal list into a responsive CSS Grid layout (e.g., `grid-template-columns: repeat(2, 1fr)`). This ensures all options remain visible and tappable on the screen without requiring the user to guess that horizontal scrolling might exist.

**Suggested fix 2**: Apply `overflow-x: auto` and `overscroll-behavior-x: contain` to the options container, while ensuring the child items use `flex-wrap: nowrap` or `white-space: nowrap`. To keep the UI clean, hide the default scrollbar using `::-webkit-scrollbar { display: none; }` while maintaining native touch-swiping.

---

## Finding 4

**Area**: UX

**Observation**: After clicking "Add to cart", the user is presented with a 3-option modal ("Go to cart", "Continue shopping", "Place order"), but there is no micro-interaction or animation confirming the item was successfully added. The only visual change is the static incrementation of the cart counter.

**Why it matters**: While providing clear next steps is good practice, the lack of immediate visual feedback (like a cart bounce or an active success state) leaves users momentarily uncertain if their click registered. This degrades the premium feel of the shopping experience.

**Suggested fix**: Implement a subtle CSS keyframe animation on the cart icon (e.g., a brief pulse or scale effect) the exact moment the item is added. Pair this with a transient success state or checkmark within the button itself before the 3-option modal takes focus.

---

## Finding 5

**Area**: Responsive design

**Observation**: At viewport widths under 500px, the "News" (Noutăți) section lacks proper flex-wrapping or responsive constraints, causing its content to overflow the parent container horizontally. This layout break disrupts the document flow, creating unintended blank white spaces when scrolling above the overflowing div.

**Why it matters**: A broken layout with horizontal scrolling glitches and white gaps on mobile devices makes the platform look unpolished and technically unstable. It frustrates users who have to awkwardly pan around the small screen, increasing the chance they will bounce from the page.

**Suggested fix**: Apply a `@media (max-width: 500px)` query to switch the news container to `flex-wrap: wrap` or a single-column CSS Grid (`grid-template-columns: 1fr`). Additionally, ensure the `body` or main wrapper has `overflow-x: hidden` to catch any stray horizontal overflows.