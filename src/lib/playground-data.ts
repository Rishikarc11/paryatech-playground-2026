export type VariationId = "A" | "B" | "C";
export type SupplierStatus = "Active" | "Pending Review" | "Onboarding" | "Suspended";

export type Supplier = {
  id: string;
  name: string;
  category: string;
  location: string;
  country: string;
  rate: string;
  commission: string;
  status: SupplierStatus;
  code: string;
  email: string;
};

export type DesignComment = {
  id: string;
  author: string;
  role: string;
  variation: VariationId;
  body: string;
  time: string;
};

export const STORAGE_KEYS = {
  suppliers: "paryatech-playground-suppliers",
  selected: "paryatech-playground-selected-variation",
  approved: "paryatech-playground-approved-variation",
  comments: "paryatech-playground-feedback",
  handoff: "paryatech-playground-handoff-checks",
} as const;

export const SAMPLE_SUPPLIERS: Supplier[] = [
  {
    id: "SUP-1042",
    name: "Amadeus Hospitality Connect",
    category: "Hotels & Resorts",
    location: "Zurich",
    country: "Switzerland",
    rate: "$142.00",
    commission: "14.5%",
    status: "Active",
    code: "SUP-1042",
    email: "partners@amadeus-connect.example",
  },
  {
    id: "SUP-1089",
    name: "Nordic Rail Partners",
    category: "Rail & Transit",
    location: "Stockholm",
    country: "Sweden",
    rate: "$88.50",
    commission: "9.0%",
    status: "Active",
    code: "SUP-1089",
    email: "hello@nordicrail.example",
  },
  {
    id: "SUP-1104",
    name: "Pacific Rim Aviation",
    category: "Airlines",
    location: "Singapore",
    country: "Singapore",
    rate: "$415.00",
    commission: "7.5%",
    status: "Pending Review",
    code: "SUP-1104",
    email: "alliances@pacificrim.example",
  },
  {
    id: "SUP-1128",
    name: "Alpine Transfer Network",
    category: "Ground Transport",
    location: "Innsbruck",
    country: "Austria",
    rate: "$64.00",
    commission: "12.0%",
    status: "Onboarding",
    code: "SUP-1128",
    email: "ops@alpinenetwork.example",
  },
  {
    id: "SUP-1152",
    name: "Iberia Boutique Stays",
    category: "Hotels & Resorts",
    location: "Lisbon",
    country: "Portugal",
    rate: "$168.00",
    commission: "16.0%",
    status: "Active",
    code: "SUP-1152",
    email: "trade@iberiastays.example",
  },
  {
    id: "SUP-1179",
    name: "Atlas Car Rentals",
    category: "Car Rental",
    location: "Denver, CO",
    country: "USA",
    rate: "$54.00",
    commission: "11.0%",
    status: "Suspended",
    code: "SUP-1179",
    email: "partners@atlasrentals.example",
  },
];

export const VARIATION_DETAILS: Record<VariationId, { title: string; short: string; focus: string; rationale: string }> = {
  A: {
    title: "Table-first layout",
    short: "Table-first",
    focus: "High-volume operations & status updates",
    rationale: "Dense, scannable rows keep operational work fast and make bulk actions visible at a glance.",
  },
  B: {
    title: "Card-first layout",
    short: "Card-first",
    focus: "Visual scanning & partner onboarding",
    rationale: "Company details and clear actions make discovery friendlier for teams onboarding new partners.",
  },
  C: {
    title: "Split-view layout",
    short: "Split-view",
    focus: "Deep contract inspection & inline editing",
    rationale: "A persistent list beside editable details supports focused review without losing list context.",
  },
};

export const INITIAL_COMMENTS: DesignComment[] = [
  {
    id: "comment-marcus",
    author: "Marcus Chen",
    role: "Staff Engineer",
    variation: "A",
    body: "Variation A maps cleanly to our existing table virtualization. Bulk action bar solves the multi-supplier rate update workflow.",
    time: "2 hours ago",
  },
  {
    id: "comment-priya",
    author: "Priya Nair",
    role: "Senior Product Manager",
    variation: "C",
    body: "Operations leads love inline editing in Variation C, though we should check how it behaves on 1024px tablet viewports.",
    time: "5 hours ago",
  },
  {
    id: "comment-elena",
    author: "Elena Vance",
    role: "Lead Product Designer",
    variation: "B",
    body: "Card-first layout feels great for discovery, but scanning 40+ suppliers at once requires more vertical scrolling than the table.",
    time: "Yesterday",
  },
];

export const DESIGN_TOKENS = [
  { name: "Primary", variable: "light-primary", hex: "#2A1484", family: "Primary" },
  { name: "Primary Container", variable: "primary-container", hex: "#4338CA", family: "Primary" },
  { name: "Secondary", variable: "light-secondary", hex: "#5A5893", family: "Secondary" },
  { name: "Secondary Container", variable: "light-secondary-container", hex: "#E3DFFF", family: "Secondary" },
  { name: "Tertiary", variable: "light-tertiary", hex: "#692400", family: "Tertiary" },
  { name: "Tertiary Container", variable: "tertiary-container", hex: "#AF3400", family: "Tertiary" },
  { name: "Surface", variable: "light-surface", hex: "#FFF8F5", family: "Surface" },
  { name: "Surface Container", variable: "surface-container", hex: "#F6ECE6", family: "Surface" },
  { name: "Surface Bright", variable: "surface-bright", hex: "#FFF8F5", family: "Surface" },
  { name: "Outline", variable: "light-outline", hex: "#777586", family: "Neutral" },
  { name: "Success", variable: "light-success", hex: "#006D30", family: "Semantic" },
  { name: "Warning", variable: "light-warning", hex: "#9B4500", family: "Semantic" },
  { name: "Error", variable: "light-error", hex: "#BF0715", family: "Semantic" },
  { name: "Error Container", variable: "error-container", hex: "#EFDAD6", family: "Semantic" },
  { name: "Info", variable: "light-info", hex: "#2151DA", family: "Semantic" },
];

export function getStatusClass(status: SupplierStatus | string) {
  if (status === "Active" || status === "Approved") return "status-active";
  if (status === "Pending Review" || status === "In Review") return "status-pending";
  if (status === "Onboarding") return "status-onboarding";
  if (status === "Suspended") return "status-suspended";
  return "status-draft";
}