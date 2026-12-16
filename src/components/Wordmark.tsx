import { BRAND_NAME } from "@/data/config";

export const Wordmark = () => (
  <span className="funnel-wordmark">
    {BRAND_NAME}
    <span className="funnel-wordmark-dot" aria-hidden="true">.</span>
  </span>
);
