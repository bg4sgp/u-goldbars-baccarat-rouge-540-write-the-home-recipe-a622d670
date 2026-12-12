import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Rouge 540 at Home - original inspired-by, not commercial formula (10ml)
Perfumery shop (not food flavour): ambroxan 10%/DPG, amberwood-type 10%, saffron 1%, jasmine sambac 5%, fir balsam 10%, cedar, IFRA oakmoss, ethyl maltol 10% (sugar cane), perfumer alcohol.
Drops (20=1ml): ambroxan 40, amberwood 24, cedar 10, fir 6, oakmoss 2, maltol 8, jasmine 8, saffron 6. Top saffron+jasmine; heart amberwood+ambergris/ambroxan; base fir/cedar/sugar/oakmoss.
Vial, base first: ambroxan/amberwood/cedar/fir/oakmoss, swirl; maltol, jasmine, then saffron. Rest 24h; strip-test, +1 drop saffron/maltol if flat.
Dilute 1.8ml blend + 8.2ml alcohol (18%), amber spray. Macerate cool/dark 3-4wk, shake often; best week 3+, not day 1.
Wear 1-2 sprays, pulse points, no rubbing; projects. Store cool/dark, away from flame (flammable).
Safety: patch-test inner elbow 24h; stop if red/itchy. Oakmoss/jasmine low, IFRA-style sensitiser caution. Avoid broken skin/eyes/children. Label date/ingredients.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${[...entry].length} chars to ${join(outDir, "entry.txt")}`);
