import { TextStatistic } from "../../../util/statistic";
import { ARB } from "../arb";

export interface ARBValidation {
  [key: string]: TextStatistic;
}

export enum InvalidType {
  notExcluded = "Not excluded",
  keyNotFound = "Key does not exist",
  invalidLineBreaks = "Incorrect number of line breaks",
  invalidParameters = "Incorrect number of parameters",
  invalidParameterName = "Incorrect parameter name",
  invalidParentheses = "Incorrect number of parentheses",
  undecodedHtmlEntityExists = "Undecoded html entity exists",
  sourceChanged = "Source value changed since the last translation",
  notInHistory = "Not in translation history",
  unusedKey = "Key does not exist in source",
}

export interface ValidationResult {
  // undefined for InvalidType.unusedKey (the key is not in the source)
  sourceValidationData?: TextStatistic;
  invalidType: InvalidType;
  invalidMessage?: string;
  sourceARB: ARB;
  targetARB: ARB;
  key: string;
}
