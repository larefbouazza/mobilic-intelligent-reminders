import { frenchFormatDateStringOrTimeStamp } from "./time";

export const NEVER_USED_TOKRIZE_LABEL = "N'a jamais utilisé Tokrize";

export const formatLastActiveDate = lastActiveAt => {
  if (!lastActiveAt) return "";
  return frenchFormatDateStringOrTimeStamp(lastActiveAt * 1000);
};
