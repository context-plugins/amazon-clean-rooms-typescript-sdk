import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeSpecificationSchema, type ChangeSpecification } from "./change-specification.js";
import {
  specificationTypeChangeInputSchema,
  type SpecificationTypeChangeInput,
} from "./specification-type-change-input.js";

export type ChangeInput = {
  /**
   * The type of specification for the change. Currently supports MEMBER for member-related changes.
   */
  specificationType: SpecificationTypeChangeInput;
  /** Exactly one member is set. */
  specification: ChangeSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeInputSchema: Schema<ChangeInput> = s.object<ChangeInput>(
  {
    specificationType: specificationTypeChangeInputSchema,
    specification: changeSpecificationSchema,
  },
  { additionalProperties: s.json() },
);
