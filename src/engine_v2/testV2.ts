import { resolveV2State } from "./resolveV2State";
import { formatV2Prompt } from "./formatV2Prompt";
import type {
  BaseAxisId,
  IntensityId,
  LookRoleId,
  StyleLayerId,
} from "./types";

function runTest(
  baseAxisId: BaseAxisId,
  styleLayerId: StyleLayerId | null,
  intensityId: IntensityId,
  lookRoleId: LookRoleId
) {
  const state = resolveV2State({
    baseAxisId,
    styleLayerId,
    forceLayerId: null,
    intensityId,
    lookRoleId,
  });

  const prompt = formatV2Prompt(state);

  console.log("===================================");
  console.log("BaseAxis:", baseAxisId);
  console.log("StyleLayer:", styleLayerId ?? "NONE");
  console.log("Intensity:", intensityId);
  console.log("LookRole:", lookRoleId);
  console.log("POSITIVE:");
  console.log(prompt.positive);
  console.log("NEGATIVE:");
  console.log(prompt.negative);
}

function runAllTests() {
  runTest("LATEX_SURFACE", null, "MID", "REPRESENTATIVE");
  runTest("LATEX_SURFACE", "CHAMPAGNE", "HIGH", "GLAM");
  runTest("LATEX_SURFACE", "POWER", "HIGH", "INTENSITY");
  runTest("LATEX_SURFACE", "DARK_MINIMAL", "HIGH", "CHARACTER");

  runTest("LATEX_SURFACE", null, "MID", "REPRESENTATIVE");
  runTest("COATED_SURFACE", null, "MID", "REPRESENTATIVE");
  runTest("METALLIC_SURFACE", null, "MID", "REPRESENTATIVE");
  runTest("VOID_SURFACE", null, "MID", "REPRESENTATIVE");
  runTest("FLOW_SURFACE", null, "MID", "REPRESENTATIVE");
}

runAllTests();
