import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the schema, indicating if it is ready to query. */
export const StatusSchemaStatusDetail = {
  Ready: "READY",
  NotReady: "NOT_READY",
} as const;
export type StatusSchemaStatusDetail =
  | (typeof StatusSchemaStatusDetail)[keyof typeof StatusSchemaStatusDetail]
  | (string & {});

export const statusSchemaStatusDetailSchema: EnumSchema<StatusSchemaStatusDetail> =
  s.enumOf<StatusSchemaStatusDetail>(StatusSchemaStatusDetail);
