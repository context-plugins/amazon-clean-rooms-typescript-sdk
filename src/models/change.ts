import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeSpecificationSchema, type ChangeSpecification } from "./change-specification.js";
import { specificationTypeSchema, type SpecificationType } from "./specification-type.js";
import {
  typeAwsCleanRoomsServiceChangerequestsApiSchema,
  type TypeAwsCleanRoomsServiceChangerequestsApi,
} from "./type-aws-clean-rooms-service-changerequests-api.js";

export type Change = {
  /** The type of specification for this change. */
  specificationType: SpecificationType;
  /** Exactly one member is set. */
  specification: ChangeSpecification;
  /** The list of change types that were applied. */
  types: TypeAwsCleanRoomsServiceChangerequestsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeSchema: Schema<Change> = s.object<Change>(
  {
    specificationType: specificationTypeSchema,
    specification: changeSpecificationSchema,
    types: s.array(s.lazy(() => typeAwsCleanRoomsServiceChangerequestsApiSchema)),
  },
  { additionalProperties: s.json() },
);
