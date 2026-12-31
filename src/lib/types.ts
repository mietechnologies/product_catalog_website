/** Core product types for the MieTech catalog */

/** Kinds of product the catalog sells. Matches `productType` on the backend. */
export type ProductType = "miniature" | "print";

/** Credit for a third-party 3D model. Omitted/null for in-house models. */
export interface Attribution {
  creator?: string | null;
  modelUrl?: string | null;
  creatorUrl?: string | null;
  /** License at the time the model was downloaded, e.g. "CC BY 4.0" */
  license?: string | null;
  /** YYYY-MM-DD */
  downloadedOn?: string | null;
}

export interface ProductBase {
  slug: string;
  name: string;
  productCode: string; // Format: [M|P]-[XX]-[0000]
  productType: ProductType;
  /** Creature type for miniatures, print category (Toy, Decor, ...) for prints */
  category: string;
  /** Free-form groupings such as "Halloween" */
  collections: string[];
  price: number;
  description: string;
  images: string[]; // 1-5 images
  /** Backend image keys, parallel to `images`; needed to delete or reorder photos */
  imageKeys?: string[];
  thumbnail?: string | null;
  /** Miniatures only */
  size?: ProductSize;
  /** Miniatures only */
  creatureType?: CreatureType;
  attributes: Record<string, string>;
  attribution?: Attribution | null;
  /** Hidden from customers; only admins ever receive an archived product */
  archived?: boolean;
}

/** A standalone product OR a variant of a base item */
export interface Product extends ProductBase {
  parentItemSlug?: string; // If this is a variant, reference to parent item
  baseName?: string; // Product name without the variant name
}

/** A base item that groups variants together */
export interface BaseItem {
  slug: string;
  name: string;
  productCode?: string; // Base items may not have a product code
  description: string;
  image: string; // Primary display image
  productType: ProductType;
  category: string;
  collections: string[];
  creatureType?: CreatureType;
  size?: ProductSize; // Representative size
  hasVariants: boolean;
  variants: Product[];
  priceRange?: { min: number; max: number };
  attribution?: Attribution | null;
  archived?: boolean;
}

/** Catalog listing card — flattened for grid display */
export interface CatalogEntry {
  slug: string;
  name: string;
  productCode?: string;
  image: string;
  price?: number;
  priceRange?: { min: number; max: number };
  productType: ProductType;
  category: string;
  collections: string[];
  size?: ProductSize;
  creatureType?: CreatureType;
  hasVariants: boolean;
  type: "product" | "item"; // Determines navigation: /product/[slug] or /item/[slug]
  archived?: boolean;
}

export type ProductSize =
  | "Tiny"
  | "Small"
  | "Medium"
  | "Large"
  | "Huge"
  | "Gargantuan";

export type CreatureType =
  | "Aberration"
  | "Beast"
  | "Celestial"
  | "Construct"
  | "Dragon"
  | "Elemental"
  | "Fey"
  | "Fiend"
  | "Giant"
  | "Humanoid"
  | "Monstrosity"
  | "Ooze"
  | "Plant"
  | "Terrain"
  | "Undead";

export const CREATURE_TYPES: CreatureType[] = [
  "Aberration",
  "Beast",
  "Celestial",
  "Construct",
  "Dragon",
  "Elemental",
  "Fey",
  "Fiend",
  "Giant",
  "Humanoid",
  "Monstrosity",
  "Ooze",
  "Plant",
  "Terrain",
  "Undead",
];

export type PrintCategory =
  | "Cosplay & Props"
  | "Decor"
  | "Desk & Office"
  | "Figurine"
  | "Gaming Accessories"
  | "Jewelry"
  | "Kitchen"
  | "Lighting"
  | "Organization"
  | "Planters & Garden"
  | "Toy"
  | "Other";

export const PRINT_CATEGORIES: PrintCategory[] = [
  "Cosplay & Props",
  "Decor",
  "Desk & Office",
  "Figurine",
  "Gaming Accessories",
  "Jewelry",
  "Kitchen",
  "Lighting",
  "Organization",
  "Planters & Garden",
  "Toy",
  "Other",
];

export const PRODUCT_TYPES: { value: ProductType; label: string }[] = [
  { value: "miniature", label: "Miniatures" },
  { value: "print", label: "Prints" },
];

/** Categories offered for each product type */
export const CATEGORIES_BY_TYPE: Record<ProductType, readonly string[]> = {
  miniature: CREATURE_TYPES,
  print: PRINT_CATEGORIES,
};

export const PRODUCT_SIZES: ProductSize[] = [
  "Tiny",
  "Small",
  "Medium",
  "Large",
  "Huge",
  "Gargantuan",
];

export type SortOption = "name-asc" | "price-low" | "price-high";

export interface CatalogFilters {
  query?: string;
  productType?: ProductType;
  category?: string;
  collection?: string;
  size?: ProductSize;
  hasVariants?: boolean;
  priceMin?: number;
  priceMax?: number;
  sort?: SortOption;
  /** Admins only: also list archived products */
  includeArchived?: boolean;
}

// ── Admin payload types ──────────────────────────────────────────────

export interface CreateMiniatureVariant {
  name: string;
  description?: string;
  size: string;
  fileName: string;
  price?: {
    cost?: number;
    wholesale?: number;
    msrp?: number;
  };
}

export interface UpdateVariantPayload {
  name?: string;
  description?: string;
  size?: string;
  collections?: string[];
  /** Applies to the parent miniature (all variants). null removes it. */
  attribution?: Attribution | null;
  price?: {
    cost?: number;
    wholesale?: number;
    msrp?: number;
  };
}

export interface AddVariantPayload {
  name: string;
  size: string;
  fileName: string;
  description?: string;
  price?: {
    cost?: number;
    wholesale?: number;
    msrp?: number;
  };
}

export interface CreateMiniaturePayload {
  baseName: string;
  description?: string;
  category: string;
  collections?: string[];
  attribution?: Attribution;
  variants: CreateMiniatureVariant[];
}

export interface CreatePrintPayload {
  productType: "print";
  name: string;
  description?: string;
  category: string;
  fileName: string;
  collections?: string[];
  attribution?: Attribution;
  price?: {
    cost?: number;
    wholesale?: number;
    msrp?: number;
  };
}

/** API response wrappers */
export interface ApiResponse<T> {
  data: T;
  ok: true;
}

export interface ApiError {
  ok: false;
  error: string;
  status: number;
}

export type ApiResult<T> = ApiResponse<T> | ApiError;

export interface CatalogResponse {
  entries: CatalogEntry[];
  total: number;
}

// ── Backend API response shapes ──────────────────────────────────────

/** Shape of a single item returned by GET /api/catalog/products and GET /api/catalog/products/:productCode */
export interface BackendProductItem {
  archived?: boolean;
  productCode: string;
  productType: ProductType;
  baseName?: string;
  name: string; // "BaseName, VariantName" for miniature variants, the product name for prints
  description?: string;
  variantDescription?: string;
  size?: string; // miniatures only
  category: string;
  collections?: string[];
  thumbnail: string | null;
  images: Record<string, string>; // { "0": "url", "1": "url" }
  attribution?: Attribution | null;
  /** null unless the viewer is a signed-in admin */
  cost?: number | null;
  /** null unless the viewer is a signed-in admin (or, later, a retailer) */
  wholesale?: number | null;
  msrp: number;
}

/** Shape of POST /api/admin/catalog/products */
export interface CreateProductResponse {
  message: string;
  product: {
    id: string;
    productType: ProductType;
    name: string;
    /** Set for prints, which are their own sellable unit */
    productCode: string | null;
    /** Miniature variants, in the order they were sent */
    variants: { productCode: string }[];
  };
}

/** A private proof-of-license file (admin only) */
export interface LicenseProof {
  id: string;
  fileName: string;
  sizeBytes: number;
  note: string | null;
  uploadedAt: string;
}

/** Shape of the admin license proof list and upload responses */
export interface LicenseProofsResponse {
  proofs: LicenseProof[];
}

/** Shape of the admin image endpoints' responses (upload, delete, reorder) */
export interface BackendImagesResponse {
  message: string;
  images: Record<string, string>; // { "0": "url", "1": "url" }; key "0" is the cover
}

/** Shape of GET /api/catalog/products response */
export interface BackendCatalogResponse {
  page: number;
  totalPages: number;
  totalItems: number;
  items: BackendProductItem[];
}

/** Shape of GET /api/catalog/products/meta (frontend keeps only what it needs) */
export interface ProductMeta {
  collections: string[];
}
