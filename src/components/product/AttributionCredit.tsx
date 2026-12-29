import { cn, isHttpUrl } from "@/lib/utils";
import { licenseUrl } from "@/lib/licenses";
import type { Attribution } from "@/lib/types";

interface AttributionCreditProps {
  attribution?: Attribution | null;
  className?: string;
}

/** Links out when given a usable URL, otherwise renders the text alone. */
function CreditText({ href, children }: { href?: string | null; children: string }) {
  const url = href?.trim();
  if (!url || !isHttpUrl(url)) {
    return <span className="font-medium text-gray-900">{children}</span>;
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="font-medium text-primary hover:text-primary-light transition-colors underline-offset-2 hover:underline"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** "3D model by {creator}" credit and license. Renders nothing for in-house models. */
export default function AttributionCredit({ attribution, className }: AttributionCreditProps) {
  const creator = attribution?.creator?.trim();
  const modelUrl = attribution?.modelUrl?.trim();
  const creatorUrl = attribution?.creatorUrl?.trim();
  const license = attribution?.license?.trim();
  const hasCredit = Boolean(creator || modelUrl || creatorUrl);

  if (!hasCredit && !license) return null;

  return (
    <div className={cn("text-sm text-neutral", className)}>
      {hasCredit && (
        <p>
          <CreditText href={modelUrl}>3D model</CreditText> by{" "}
          <CreditText href={creatorUrl}>{creator || "original creator"}</CreditText>
        </p>
      )}
      {license && (
        <p>
          License: <CreditText href={licenseUrl(license)}>{license}</CreditText>
        </p>
      )}
    </div>
  );
}
