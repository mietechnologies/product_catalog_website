"use client";

import Select from "@/components/ui/Select";
import { cn } from "@/lib/utils";
import { CATEGORIES_BY_TYPE, PRODUCT_SIZES } from "@/lib/types";
import type { CatalogFilters, SortOption } from "@/lib/types";

const PRICE_PRESETS = [
  { label: "Under $10", min: 0, max: 10 },
  { label: "$10 – $25", min: 10, max: 25 },
  { label: "$25 – $50", min: 25, max: 50 },
  { label: "$50+", min: 50, max: undefined },
];

interface FiltersBarProps {
  filters: CatalogFilters;
  onChange: (filters: Partial<CatalogFilters>) => void;
  /** Collections in use, for the collection filter */
  collections?: string[];
  /** Admins only: offer to include archived products */
  canShowArchived?: boolean;
}

function FilterToggle({
  label,
  ariaLabel,
  checked,
  onChange,
}: {
  label: string;
  ariaLabel: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      className={cn(
        "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
        checked
          ? "border-accent bg-accent/10 text-accent-dark"
          : "border-neutral/30 bg-surface text-neutral-dark hover:border-neutral"
      )}
    >
      <span
        className={cn(
          "inline-block h-3 w-3 rounded-full transition-colors",
          checked ? "bg-accent" : "bg-neutral/30"
        )}
      />
      {label}
    </button>
  );
}

export default function FiltersBar({
  filters,
  onChange,
  collections = [],
  canShowArchived = false,
}: FiltersBarProps) {
  const { productType } = filters;
  // Size and variants only apply to miniatures
  const showMiniatureFilters = productType !== "print";
  const activePricePreset = PRICE_PRESETS.findIndex(
    (p) =>
      p.min === filters.priceMin &&
      (p.max === undefined
        ? filters.priceMax === undefined
        : p.max === filters.priceMax)
  );

  function togglePricePreset(idx: number) {
    if (idx === activePricePreset) {
      onChange({ priceMin: undefined, priceMax: undefined });
    } else {
      const preset = PRICE_PRESETS[idx];
      onChange({ priceMin: preset.min, priceMax: preset.max });
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        {/* Category: creature type for miniatures, print category for prints */}
        {productType && (
          <Select
            aria-label={productType === "miniature" ? "Filter by creature type" : "Filter by category"}
            placeholder={productType === "miniature" ? "All Creature Types" : "All Categories"}
            value={filters.category ?? ""}
            onChange={(e) => onChange({ category: e.target.value || undefined })}
            options={CATEGORIES_BY_TYPE[productType].map((t) => ({ value: t, label: t }))}
          />
        )}

        {/* Collection */}
        {collections.length > 0 && (
          <Select
            aria-label="Filter by collection"
            placeholder="All Collections"
            value={filters.collection ?? ""}
            onChange={(e) => onChange({ collection: e.target.value || undefined })}
            options={collections.map((c) => ({ value: c, label: c }))}
          />
        )}

        {/* Size */}
        {showMiniatureFilters && (
          <Select
            aria-label="Filter by size"
            placeholder="All Sizes"
            value={filters.size ?? ""}
            onChange={(e) =>
              onChange({
                size: (e.target.value || undefined) as CatalogFilters["size"],
              })
            }
            options={PRODUCT_SIZES.map((s) => ({ value: s, label: s }))}
          />
        )}

        {/* Has Variants toggle */}
        {showMiniatureFilters && (
          <FilterToggle
            label="Has Variants"
            ariaLabel="Show only items with variants"
            checked={filters.hasVariants === true}
            onChange={(on) => onChange({ hasVariants: on || undefined })}
          />
        )}

        {/* Archived products (admins) */}
        {canShowArchived && (
          <FilterToggle
            label="Show Archived"
            ariaLabel="Show archived products"
            checked={filters.includeArchived === true}
            onChange={(on) => onChange({ includeArchived: on || undefined })}
          />
        )}

        {/* Sort */}
        <div className="ml-auto">
          <Select
            aria-label="Sort results"
            value={filters.sort ?? ""}
            onChange={(e) =>
              onChange({
                sort: (e.target.value || undefined) as SortOption | undefined,
              })
            }
            placeholder="Sort by..."
            options={[
              { value: "name-asc", label: "Name A–Z" },
              { value: "price-low", label: "Price: Low to High" },
              { value: "price-high", label: "Price: High to Low" },
            ]}
          />
        </div>
      </div>

      {/* Price preset chips */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Price range filters">
        {PRICE_PRESETS.map((preset, idx) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => togglePricePreset(idx)}
            aria-pressed={idx === activePricePreset}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              idx === activePricePreset
                ? "border-primary bg-solid text-white"
                : "border-neutral/30 bg-surface text-neutral-dark hover:border-neutral hover:bg-neutral/5"
            )}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}
