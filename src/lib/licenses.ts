/** Licenses seen on 3D model sites. The field also accepts any other text. */

const CC_DEEDS: Record<string, string> = {
  "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY-ND 4.0": "https://creativecommons.org/licenses/by-nd/4.0/",
  "CC BY-NC 4.0": "https://creativecommons.org/licenses/by-nc/4.0/",
  "CC BY-NC-SA 4.0": "https://creativecommons.org/licenses/by-nc-sa/4.0/",
  "CC BY-NC-ND 4.0": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
};

export const LICENSE_SUGGESTIONS = [
  ...Object.keys(CC_DEEDS),
  "Commercial license (subscription)",
  "Written permission from creator",
];

/** The Creative Commons deed for a license, when the text names one exactly. */
export function licenseUrl(license: string): string | undefined {
  return CC_DEEDS[license.trim().toUpperCase()];
}

export function isNonCommercialLicense(license: string): boolean {
  return /\bNC\b|non-?commercial/i.test(license);
}
