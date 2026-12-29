import { isHttpUrl } from "@/lib/utils";
import { isNonCommercialLicense, LICENSE_SUGGESTIONS } from "@/lib/licenses";
import type { Attribution } from "@/lib/types";
import Input from "@/components/ui/Input";

export interface AttributionForm {
  creator: string;
  creatorUrl: string;
  modelUrl: string;
  license: string;
  downloadedOn: string;
}

export function toAttributionForm(attribution?: Attribution | null): AttributionForm {
  return {
    creator: attribution?.creator ?? "",
    creatorUrl: attribution?.creatorUrl ?? "",
    modelUrl: attribution?.modelUrl ?? "",
    license: attribution?.license ?? "",
    downloadedOn: attribution?.downloadedOn ?? "",
  };
}

/** The API shape of the form, or null when every field is blank. Blank fields are sent as null. */
export function toAttribution(form: AttributionForm): Attribution | null {
  const attribution: Attribution = {
    creator: form.creator.trim() || null,
    creatorUrl: form.creatorUrl.trim() || null,
    modelUrl: form.modelUrl.trim() || null,
    license: form.license.trim() || null,
    downloadedOn: form.downloadedOn || null,
  };
  return Object.values(attribution).some(Boolean) ? attribution : null;
}

function isBadUrl(value: string): boolean {
  return value.trim() !== "" && !isHttpUrl(value.trim());
}

export function isAttributionValid(form: AttributionForm): boolean {
  return !isBadUrl(form.modelUrl) && !isBadUrl(form.creatorUrl);
}

const FIELDS: {
  key: keyof AttributionForm;
  label: string;
  type?: string;
  placeholder?: string;
  maxLength?: number;
}[] = [
  { key: "creator", label: "Creator", placeholder: "e.g. Jane Sculptor" },
  { key: "creatorUrl", label: "Creator profile URL", type: "url", placeholder: "https://…" },
  { key: "modelUrl", label: "Model URL", type: "url", placeholder: "https://…" },
  { key: "license", label: "License when downloaded", placeholder: "e.g. CC BY 4.0", maxLength: 100 },
  { key: "downloadedOn", label: "Downloaded on", type: "date" },
];

interface AttributionFieldsProps {
  value: AttributionForm;
  onChange: (value: AttributionForm) => void;
  idPrefix: string;
}

/** Creator, links, and license inputs for a third-party 3D model. */
export default function AttributionFields({ value, onChange, idPrefix }: AttributionFieldsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {FIELDS.map(({ key, label, type, ...inputProps }) => {
        const id = `${idPrefix}-${key}`;
        const invalid = type === "url" && isBadUrl(value[key]);
        return (
          <div key={key}>
            <label htmlFor={id} className="block text-sm font-medium text-neutral-dark mb-1">
              {label}
            </label>
            <Input
              id={id}
              type={type}
              list={key === "license" ? `${idPrefix}-licenses` : undefined}
              value={value[key]}
              onChange={(e) => onChange({ ...value, [key]: e.target.value })}
              aria-invalid={invalid}
              {...inputProps}
            />
            {invalid && (
              <p className="mt-1 text-xs text-red-600">
                {label} must start with http:// or https://
              </p>
            )}
            {key === "license" && isNonCommercialLicense(value.license) && (
              <p className="mt-1 text-xs text-red-600" role="alert">
                Non-commercial licenses don&apos;t allow selling prints unless the creator gave
                separate permission.
              </p>
            )}
          </div>
        );
      })}
      <datalist id={`${idPrefix}-licenses`}>
        {LICENSE_SUGGESTIONS.map((license) => (
          <option key={license} value={license} />
        ))}
      </datalist>
    </div>
  );
}
