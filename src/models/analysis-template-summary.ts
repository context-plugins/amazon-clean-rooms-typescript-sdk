import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalysisTemplateSummary = {
  /** The Amazon Resource Name (ARN) of the analysis template. */
  arn: string;
  /** The time that the analysis template summary was created. */
  createTime: string;
  /** The identifier of the analysis template. */
  id: string;
  /** The name of the analysis template. */
  name: string;
  /** The time that the analysis template summary was last updated. */
  updateTime: string;
  /** The Amazon Resource Name (ARN) of the member who created the analysis template. */
  membershipArn: string;
  /** The identifier for a membership resource. */
  membershipId: string;
  /** The unique ARN for the analysis template summary’s associated collaboration. */
  collaborationArn: string;
  /**
   * A unique identifier for the collaboration that the analysis template summary belongs to.
   * Currently accepts collaboration ID.
   */
  collaborationId: string;
  /** The description of the analysis template. */
  description?: string;
  /** Indicates if this analysis template summary generated synthetic data. */
  isSyntheticData?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisTemplateSummarySchema: Schema<AnalysisTemplateSummary> =
  s.object<AnalysisTemplateSummary>(
    {
      arn: s.string(),
      createTime: s.string(),
      id: s.string(),
      name: s.string(),
      updateTime: s.string(),
      membershipArn: s.string(),
      membershipId: s.string(),
      collaborationArn: s.string(),
      collaborationId: s.string(),
      description: s.optional(s.string()),
      isSyntheticData: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
