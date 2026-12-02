// One Pound, One Perfect Banana Cake — make.fun entry program.
// Writes one complete classic banana cake recipe (one pound / 454 g each
// of flour, butter, sugar, eggs and very ripe bananas, with mixing and
// baking steps, two variations and three fail-proof tips) to /output/entry.txt.
// Gate: 1-1000 characters, UTF-8, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Heat oven to 175C (350F). Line a 23cm round tin.
Cream 1 lb/454 g soft butter and 1 lb/454 g sugar until pale, 3 min. Beat in 8 large eggs (1 lb/454 g shelled), one at a time. Mash 1 lb/454 g peeled black-spotted bananas (about 4), leaving lumps. Fold in 1 lb/454 g flour, 2 tsp baking powder, 1/2 tsp bicarbonate of soda, 1/2 tsp salt, then bananas, just until mixed. Tip into the tin; smooth the top. Bake 55-65 min until a skewer comes out clean, top springs back. Cool 10 min in the tin, then turn out. Slice warm: custardy banana-flecked crumb, caramel edges, toasted-banana smell.

Variations: (1) Upside-down: banana slices and brown sugar under the batter. (2) Chocolate swirl: 100 g dark-chocolate chunks and 1 tbsp cocoa marbled in.

Tips: (1) Moist crumb: stop mixing once the flour disappears; beating squeezes moisture out. (2) Even rise: room-temperature butter and eggs, oven fully hot before the tin goes in. (3) Banana flavour: bananas black all over; yellow ones taste faint.`;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry is ${entry.length} characters, gate needs 1-1000`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
