import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idMappingTableInputSourceSchema,
  type IdMappingTableInputSource,
} from "./id-mapping-table-input-source.js";

export type IdMappingTableInputReferenceProperties = {
  /** The input source of the ID mapping table. */
  idMappingTableInputSource: IdMappingTableInputSource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingTableInputReferencePropertiesSchema: Schema<IdMappingTableInputReferenceProperties> =
  s.object<IdMappingTableInputReferenceProperties>(
    {
      idMappingTableInputSource: s.array(s.lazy(() => idMappingTableInputSourceSchema)),
    },
    { additionalProperties: s.json() },
  );
