import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Amazon Web Services Region where the Glue table is located. This parameter is required to
 * uniquely identify and access tables across different Regions.
 */
export const RegionGlueTableReference = {
  UsWest1: "us-west-1",
  UsWest2: "us-west-2",
  UsEast1: "us-east-1",
  UsEast2: "us-east-2",
  AfSouth1: "af-south-1",
  ApEast1: "ap-east-1",
  ApSouth2: "ap-south-2",
  ApSoutheast1: "ap-southeast-1",
  ApSoutheast2: "ap-southeast-2",
  ApSoutheast3: "ap-southeast-3",
  ApSoutheast5: "ap-southeast-5",
  ApSoutheast4: "ap-southeast-4",
  ApSoutheast7: "ap-southeast-7",
  ApSouth1: "ap-south-1",
  ApNortheast3: "ap-northeast-3",
  ApNortheast1: "ap-northeast-1",
  ApNortheast2: "ap-northeast-2",
  CaCentral1: "ca-central-1",
  CaWest1: "ca-west-1",
  EuSouth1: "eu-south-1",
  EuWest3: "eu-west-3",
  EuSouth2: "eu-south-2",
  EuCentral2: "eu-central-2",
  EuCentral1: "eu-central-1",
  EuNorth1: "eu-north-1",
  EuWest1: "eu-west-1",
  EuWest2: "eu-west-2",
  MeSouth1: "me-south-1",
  MeCentral1: "me-central-1",
  IlCentral1: "il-central-1",
  SaEast1: "sa-east-1",
  MxCentral1: "mx-central-1",
  ApEast2: "ap-east-2",
} as const;
export type RegionGlueTableReference =
  | (typeof RegionGlueTableReference)[keyof typeof RegionGlueTableReference]
  | (string & {});

export const regionGlueTableReferenceSchema: EnumSchema<RegionGlueTableReference> =
  s.enumOf<RegionGlueTableReference>(RegionGlueTableReference);
