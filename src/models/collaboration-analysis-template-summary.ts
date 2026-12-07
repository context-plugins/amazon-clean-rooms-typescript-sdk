import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CollaborationAnalysisTemplateSummary = {
  /** The Amazon Resource Name (ARN) of the analysis template. */
  arn: string;
  /** The time that the summary of the analysis template in a collaboration was created. */
  createTime: string;
  /** The identifier of the analysis template. */
  id: string;
  /** The name of the analysis template. */
  name: string;
  /** The time that the summary of the analysis template in the collaboration was last updated. */
  updateTime: string;
  /** The unique ARN for the analysis template’s associated collaboration. */
  collaborationArn: string;
  /**
   * A unique identifier for the collaboration that the analysis templates belong to. Currently
   * accepts collaboration ID.
   */
  collaborationId: string;
  /**
   * The identifier used to reference members of the collaboration. Currently only supports Amazon
   * Web Services account ID.
   */
  creatorAccountId: string;
  /** The description of the analysis template. */
  description?: string;
  /** Indicates if this collaboration analysis template uses synthetic data generation. */
  isSyntheticData?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationAnalysisTemplateSummarySchema: Schema<CollaborationAnalysisTemplateSummary> =
  s.object<CollaborationAnalysisTemplateSummary>(
    {
      arn: s.string(),
      createTime: s.string(),
      id: s.string(),
      name: s.string(),
      updateTime: s.string(),
      collaborationArn: s.string(),
      collaborationId: s.string(),
      creatorAccountId: s.string(),
      description: s.optional(s.string()),
      isSyntheticData: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
