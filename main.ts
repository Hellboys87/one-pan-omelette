import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Brown-Butter Cloud Omelette

You need: 3 large eggs, 1 tbsp cold water, 1 tbsp unsalted butter, 30g grated Gruyere, 1 tbsp chives, 1/4 tsp salt, 1 tsp creme fraiche.

1. Whisk eggs, water and salt 30 seconds until frothy.
2. Melt butter in a 20cm non-stick pan over medium heat, 1 minute, until nutty and golden.
3. Pour in eggs and lower heat to medium-low. Stir gently 20 seconds, then stop and let it set 30 seconds.
4. Scatter Gruyere and chives over one half. Cook 30 seconds more, fold in half, slide onto a warm plate, top with creme fraiche.

Variations: (1) Smoky mushroom: swap Gruyere for 40g sauteed mushrooms, 30g smoked Cheddar and a pinch of smoked paprika. (2) Green goddess: add 30g wilted spinach, 1 tbsp pesto and lemon zest before folding.

Tips: (1) Cold water, not milk, makes steam that lifts the eggs. (2) Take it off the heat while the top still looks wet \u2014 it finishes on its own. (3) Never brown the eggs: golden butter, pale eggs, about 2 minutes in the pan.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
// Sealed gate: entry.txt must be UTF-8 text of 1-1000 characters.
// Refuse to write rather than submit an over-limit entry.
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${recipe.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
