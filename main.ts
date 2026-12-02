import { mkdirSync, writeFileSync } from "node:fs";

// One short pitch for the 1 kg high-protein pizza: a whole kilo baked at
// home, protein carried by the crust itself, and eaten like Friday night.
const PITCH =
  "Tonight, bake a whole kilo of pizza and eat like you mean it. Fold 250 g Greek yogurt into 200 g flour for a crust that bakes golden and chewy, protein before a topping even lands. Press it into a tray, spread 120 g tomato sauce, then 150 g mozzarella, bubbling brown at the edges, and 100 g shredded chicken over spinach. One tray, one kilo, about 110 g of protein. No lonely slice while everyone else eats. Fifteen minutes in a hot home oven feeds two hungry people, or one very determined one. It tastes like Friday night, not a diet. Bake the kilo, eat the kilo, feel full, not punished.";

if (PITCH.length < 1 || PITCH.length > 600 || PITCH.trim().length === 0) {
  throw new Error(`pitch must be 1-600 characters, got ${PITCH.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
