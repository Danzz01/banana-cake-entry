import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'ONE-POUND BANANA CAKE. Heat oven to 325F (165C); grease a 9x5-in loaf pan. 1 lb (454 g) each: flour, butter, sugar, eggs (9 large), very ripe bananas (3-4, mashed). 1) Cream butter + sugar 4 min until pale. 2) Beat in eggs one by one, then bananas + 1 tsp vanilla. 3) Fold in flour + 1 tsp baking soda + 1/2 tsp salt, just until no streaks. 4) Bake 65-70 min until a skewer comes out clean and the crust is deep gold. Cool 10 min, turn out, slice warm. The crumb is moist and buttery, the banana loud and caramel-sweet. Variations: 1) Cinnamon streusel: top with 1/2 cup flour, 1/4 cup brown sugar, 1/4 cup butter, 1 tsp cinnamon rubbed to crumbs. 2) Rum raisin: soak 1/2 cup raisins in 2 tbsp rum, fold in. Tips: 1) Bananas must be black-spotted; yellow ones stay bland. 2) Room-temperature eggs and butter keep the batter from curdling. 3) A skewer with a few moist crumbs is done; a wet skewer needs 5 more min.';

// Gate: the entry must be 1-1000 characters and not only whitespace.
// Shorter is better — the tie-break favours smaller text, so the recipe
// is written tight and every line earns its place.
if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry outside the gate: ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
