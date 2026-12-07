import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataEncryptionMetadata = {
  /**
   * Indicates whether encrypted tables can contain cleartext data (TRUE) or are to
   * cryptographically process every column (FALSE).
   */
  allowCleartext: boolean;
  /**
   * Indicates whether Fingerprint columns can contain duplicate entries (TRUE) or are to contain
   * only non-repeated values (FALSE).
   */
  allowDuplicates: boolean;
  /**
   * Indicates whether Fingerprint columns can be joined on any other Fingerprint column with a
   * different name (TRUE) or can only be joined on Fingerprint columns of the same name (FALSE).
   */
  allowJoinsOnColumnsWithDifferentNames: boolean;
  /**
   * Indicates whether NULL values are to be copied as NULL to encrypted tables (TRUE) or
   * cryptographically processed (FALSE).
   */
  preserveNulls: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataEncryptionMetadataSchema: Schema<DataEncryptionMetadata> = s.object<DataEncryptionMetadata>(
  {
    allowCleartext: s.boolean(),
    allowDuplicates: s.boolean(),
    allowJoinsOnColumnsWithDifferentNames: s.boolean(),
    preserveNulls: s.boolean(),
  },
  { additionalProperties: s.json() },
);
