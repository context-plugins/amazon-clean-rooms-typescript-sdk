import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetCollaborationAnalysisTemplateError = {
  /** The Amazon Resource Name (ARN) of the analysis template. */
  arn: string;
  /** An error code for the error. */
  code: string;
  /** A description of why the call failed. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCollaborationAnalysisTemplateErrorSchema: Schema<BatchGetCollaborationAnalysisTemplateError> =
  s.object<BatchGetCollaborationAnalysisTemplateError>(
    {
      arn: s.string(),
      code: s.string(),
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
