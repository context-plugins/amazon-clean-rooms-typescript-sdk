import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parentTypeSchema, type ParentType } from "./parent-type.js";
import {
  typeAwsCleanRoomsServiceIntermediatetablesApiSchema,
  type TypeAwsCleanRoomsServiceIntermediatetablesApi,
} from "./type-aws-clean-rooms-service-intermediatetables-api.js";

export type IntermediateTableDependency = {
  /** The unique identifier of the dependency table. */
  id: string;
  /** The name of the dependency table. */
  name: string;
  /** The type of the dependency table. */
  type: TypeAwsCleanRoomsServiceIntermediatetablesApi;
  /**
   * The type of dependency, either direct or indirect. A direct dependency is a table explicitly
   * referenced in the stored query. An indirect dependency is a table referenced through another
   * intermediate table.
   */
  parentType: ParentType;
  /** The Amazon Web Services account ID of the member who owns the dependency table. */
  creatorAccountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableDependencySchema: Schema<IntermediateTableDependency> =
  s.object<IntermediateTableDependency>(
    {
      id: s.string(),
      name: s.string(),
      type: typeAwsCleanRoomsServiceIntermediatetablesApiSchema,
      parentType: parentTypeSchema,
      creatorAccountId: s.string(),
    },
    { additionalProperties: s.json() },
  );
