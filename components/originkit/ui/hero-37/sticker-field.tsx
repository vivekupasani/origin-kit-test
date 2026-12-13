/* eslint-disable */
// Delivered by Originkit · stack: nextjs · styling: tailwind
"use client";

import { Sticker } from "@/components/originkit/ui/hero-37/sticker";
import { shadowRatio } from "@/components/originkit/ui/hero-37/sticker-geometry";

/**
 * The six loose stickers scattered around the copy (Figma 1457:1546-1598 on the
 * phone, 1457:1446-1489 on the tablet, 1457:1077-1304 on desktop).
 *
 * They re-place rather than scale: each frame scatters them differently around
 * its own column, so every position is that frame's own. Both coordinates are
 * percentages of the stage: x follows the capped frame width, while y scales
 * with the viewport so the stickers remain inside the hero at different heights.
 */

/** Card 62 on the phone, 82 from the tablet up — as a rotated 19.87deg box. */
const CW = { mobile: 79.382, ipad: 104.986 };

/** Drive is the one tilted the other way (17.93deg), so its box is tighter. */
const CCW = { mobile: 78.076, ipad: 103.259 };

/**
 * Figma's rest shadow on a loose card: 0.776 at 82, 0.587 at 62 — the same
 * ratio, so one statement covers both frames. It is resolved against each
 * sticker's own box, which differs with the tilt.
 */
const LOOSE_SHADOW = { x: 0.776, y: 0.776, blur: 0.772 };

const STICKERS = [
  {
    name: "calendar",
    label: "Google Calendar",
    size: CW,
    shadow: shadowRatio(LOOSE_SHADOW, CW.ipad),
    className:
      "left-[4.229%] top-[13.158%] ipad:left-[8.065%] ipad:top-[10.503%] desktop-sm:left-[16.736%] desktop-sm:top-[17.205%]",
  },
  {
    name: "gmail",
    label: "Gmail",
    size: CW,
    shadow: shadowRatio(LOOSE_SHADOW, CW.ipad),
    className:
      "left-[71.642%] top-[6.636%] ipad:left-[77.285%] ipad:top-[4.944%] desktop-sm:left-[72.653%] desktop-sm:top-[11.558%]",
  },
  {
    name: "github",
    label: "GitHub",
    size: CW,
    shadow: shadowRatio(LOOSE_SHADOW, CW.ipad),
    className:
      "left-[8.657%] top-[55.584%] ipad:left-[4.839%] ipad:top-[55.958%] desktop-sm:left-[16.736%] desktop-sm:top-[51.43%]",
  },
  {
    name: "claude",
    label: "Claude",
    size: CW,
    shadow: shadowRatio(LOOSE_SHADOW, CW.ipad),
    /*
      Lifted 20px on the phone, above Figma's y512.47 — a called change, not a
      measurement. It sits as a translate rather than a smaller `top` so the
      design's own coordinate stays legible beside the correction, and it is
      cleared at `ipad:` where the tablet frame places the card on its own.
    */
    className:
      "left-[56.468%] top-[58.636%] -translate-y-[20px] ipad:left-[67.07%] ipad:top-[55.279%] ipad:translate-y-0 desktop-sm:left-[79.866%] desktop-sm:top-[47.608%]",
  },
  {
    name: "drive",
    label: "Google Drive",
    size: CCW,
    shadow: shadowRatio(LOOSE_SHADOW, CCW.ipad),
    className:
      "left-[15.92%] top-[69.908%] ipad:left-[9.677%] ipad:top-[71.756%] desktop-sm:left-[21.688%] desktop-sm:top-[71.558%]",
  },
  {
    name: "jira",
    label: "Jira",
    size: CW,
    shadow: shadowRatio(LOOSE_SHADOW, CW.ipad),
    className:
      "left-[74.876%] top-[74.828%] ipad:left-[79.973%] ipad:top-[82.436%] desktop-sm:left-[77.861%] desktop-sm:top-[84.927%]",
  },
];

export const StickerField = () => (
  <>
    {STICKERS.map((sticker) => (
      <Sticker
        key={sticker.name}
        {...sticker}
        className={`z-20 ${sticker.className}`}
      />
    ))}
  </>
);
