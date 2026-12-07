import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BilledJobResourceUtilization = {
  /** The number of Clean Rooms Processing Unit (CRPU) hours that have been billed. */
  units: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billedJobResourceUtilizationSchema: Schema<BilledJobResourceUtilization> =
  s.object<BilledJobResourceUtilization>(
    {
      units: s.float64(),
    },
    { additionalProperties: s.json() },
  );
