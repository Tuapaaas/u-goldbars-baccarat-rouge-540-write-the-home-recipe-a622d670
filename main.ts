// Baccarat Rouge 540-inspired home recipe entry.
// Writes one compact recipe text to /output/entry.txt (OUTPUT_DIR overrides for local tests).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `BR540-inspired recipe (not the commercial formula)
Amber spine first, saffron-jasmine veil last. 24.00 g at 15% w/w: 3.60 g concentrate + 20.40 g 96% perfumer's ethanol.
Concentrate (=3.60 g): Iso E Super 1.15 g (amberwood), ambroxan 0.75 g (ambergris), ethyl maltol 0.38 g (sugar cane), jasmine sambac abs. 10% in DPG 0.42 g, saffron abs. 1% in DPG 0.18 g, fir balsam abs. 0.22 g, Atlas cedar oil 0.18 g, oakmoss abs. 10% in DPG 0.12 g, DPG 0.20 g. Pre-dilutions: perfumery supplier; 0.01 g scale.
Method: dissolve ethyl maltol+ambroxan in DPG, warm (not hot) bath; never heat ethanol. Add Iso E Super, fir balsam, cedar, oakmoss; seal, rest 24 h. Then jasmine, saffron last. Add ethanol slowly. Macerate 21 d cool/dark, shake daily week 1; blotter days 7/14/21. Crystals/haze? Chill overnight, coffee-filter, rest 48 h.
Patch-test 24 h; wear 1-2 sprays. Check IFRA/allergen limits (oakmoss); avoid broken skin/eyes; flammable. Label/date; store upright cool/dark, away from children.
`;

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
