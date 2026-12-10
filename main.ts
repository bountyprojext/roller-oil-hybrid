// Budget hybrid: the same amber-saffron idea as a skin oil, no alcohol, small batch.
// A 10 ml roller keeps the cost of the absolutes down while the Ambroxan does the projecting.

type DropCount = { ingredient: string; drops: number };

const rollerFormula: DropCount[] = [
  { ingredient: "ambroxan-10pct", drops: 16 },
  { ingredient: "iso-e-super", drops: 10 },
  { ingredient: "ethyl-maltol-10pct", drops: 7 },
  { ingredient: "hedione", drops: 5 },
  { ingredient: "atlas-cedarwood", drops: 4 },
  { ingredient: "fir-balsam-absolute", drops: 3 },
  { ingredient: "jasmine-sambac-10pct", drops: 3 },
  { ingredient: "safranal-1pct", drops: 1 },
  { ingredient: "oakmoss-10pct", drops: 1 },
];

const instructions = `BR540-inspired perfume oil, 10 ml roller at 25%. Buy all items from a perfumery supplier: Ambroxan, Iso E Super, Hedione, ethyl maltol, safranal, absolutes, fractionated coconut oil. Concentrate, 50 drops (2.5 ml at 20 drops/ml): Ambroxan 10% in DPG 16, Iso E Super 10, ethyl maltol 10% in DPG 7 (sugar-cane note), Hedione 5, Atlas cedarwood oil 4, fir balsam absolute 3, jasmine sambac absolute 10% 3, safranal 1% in DPG 1 (saffron; 2 drops already turns harsh), oakmoss absolute 10% 1. Blend in the roller bottle in order: Ambroxan, Iso E Super, oakmoss, cedarwood, fir balsam; roll between palms 30 seconds. Then Hedione, jasmine, ethyl maltol; safranal last. Top with 7.5 ml fractionated coconut oil to reach 10 ml, fit the roller ball, invert 20 times. Macerate 14 days dark at 18-22C, inverting 5 times daily; oil rounds saffron, deepens amber. Roll 2 passes on each wrist and neck side; patch-test 24 hours first, never on broken skin. Store upright away from sunlight; use within 6 months.`;

// Guard rails, then hand the text to the harness or the terminal.
import { existsSync, writeFileSync } from "node:fs";

const totalDrops = rollerFormula.reduce((acc, row) => acc + row.drops, 0);
if (totalDrops !== 50) throw new Error(`roller concentrate must be 50 drops, got ${totalDrops}`);
if (instructions.length > 1000) throw new Error(`entry exceeds gate: ${instructions.length} chars`);
console.error(`drops=${totalDrops} chars=${instructions.length}`);
if (existsSync("/output")) writeFileSync("/output/entry.txt", instructions);
else console.log(instructions);
