import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idNamespaceAssociationSummarySchema,
  type IdNamespaceAssociationSummary,
} from "./id-namespace-association-summary.js";

export type ListIdNamespaceAssociationsOutput = {
  /** The token value provided to access the next page of results. */
  nextToken?: string;
  /** The summary information of the ID namespace associations that you requested. */
  idNamespaceAssociationSummaries: IdNamespaceAssociationSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIdNamespaceAssociationsOutputSchema: Schema<ListIdNamespaceAssociationsOutput> =
  s.object<ListIdNamespaceAssociationsOutput>(
    {
      nextToken: s.optional(s.string()),
      idNamespaceAssociationSummaries: s.array(s.lazy(() => idNamespaceAssociationSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
