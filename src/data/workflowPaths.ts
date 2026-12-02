import { SMALL_BUSINESS_PATH } from "./smallBusiness";

export const workflowPath = (slug: string): string =>
  `${SMALL_BUSINESS_PATH}/${slug}`;

export const workflowDemoPath = (slug: string): string =>
  `${workflowPath(slug)}/demo`;
