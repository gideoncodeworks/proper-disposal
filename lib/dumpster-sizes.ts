export type DumpsterSize = {
  slug: string;
  yards: number;
  name: string;
  tagline: string;
  price: number;
  includedTons: number;
  overagePerTon: number;
  rentalDays: number;
  extraDayFee: number;
  dimensions: {
    length: string;
    width: string;
    height: string;
  };
  capacity: string;
  bestFor: string[];
  useCases: string[];
  pickupTruckLoads: number;
};

export const DUMPSTER_SIZES: DumpsterSize[] = [
  {
    slug: "10-yard",
    yards: 10,
    name: "10 Yard Roll-Off",
    tagline: "The small job workhorse",
    price: 349,
    includedTons: 2,
    overagePerTon: 65,
    rentalDays: 7,
    extraDayFee: 12,
    dimensions: { length: "12 ft", width: "8 ft", height: "3.5 ft" },
    capacity: "~3 pickup truck loads",
    bestFor: ["Garage cleanouts", "Small bathroom remodels", "Yard debris"],
    useCases: [
      "Cleaning out a single-car garage or shed",
      "Bathroom demo (tub, tile, vanity)",
      "Deck removal (up to 300 sq ft)",
      "Small landscaping projects",
    ],
    pickupTruckLoads: 3,
  },
  {
    slug: "15-yard",
    yards: 15,
    name: "15 Yard Roll-Off",
    tagline: "Popular pick for kitchen & bath",
    price: 399,
    includedTons: 2,
    overagePerTon: 65,
    rentalDays: 7,
    extraDayFee: 12,
    dimensions: { length: "16 ft", width: "8 ft", height: "4.5 ft" },
    capacity: "~4.5 pickup truck loads",
    bestFor: ["Kitchen remodels", "Roofing (up to 35 squares)", "Basement cleanouts"],
    useCases: [
      "Full kitchen tear-out with cabinets and countertops",
      "Roof tear-off up to ~35 squares of shingles",
      "Finished basement demo",
      "Estate cleanout for a smaller home",
    ],
    pickupTruckLoads: 4,
  },
  {
    slug: "20-yard",
    yards: 20,
    name: "20 Yard Roll-Off",
    tagline: "Our most rented size",
    price: 449,
    includedTons: 3,
    overagePerTon: 65,
    rentalDays: 7,
    extraDayFee: 15,
    dimensions: { length: "22 ft", width: "8 ft", height: "4.5 ft" },
    capacity: "~6 pickup truck loads",
    bestFor: ["Whole-house cleanouts", "Roofing (up to 50 squares)", "Deck & fence tear-outs"],
    useCases: [
      "Whole-house cleanout for a 2,000+ sq ft home",
      "Roof tear-off up to ~50 squares",
      "Full deck and railing removal",
      "Medium remodels with multiple rooms",
    ],
    pickupTruckLoads: 6,
  },
  {
    slug: "30-yard",
    yards: 30,
    name: "30 Yard Roll-Off",
    tagline: "Big renovation muscle",
    price: 499,
    includedTons: 4,
    overagePerTon: 65,
    rentalDays: 7,
    extraDayFee: 15,
    dimensions: { length: "22 ft", width: "8 ft", height: "6 ft" },
    capacity: "~9 pickup truck loads",
    bestFor: ["Major renovations", "New construction", "Commercial cleanouts"],
    useCases: [
      "Whole-house gut renovation",
      "New construction jobsite debris",
      "Multi-room additions",
      "Retail or small commercial buildout debris",
    ],
    pickupTruckLoads: 9,
  },
  {
    slug: "40-yard",
    yards: 40,
    name: "40 Yard Roll-Off",
    tagline: "Heavy commercial hauler",
    price: 599,
    includedTons: 5,
    overagePerTon: 65,
    rentalDays: 7,
    extraDayFee: 18,
    dimensions: { length: "22 ft", width: "8 ft", height: "8 ft" },
    capacity: "~12 pickup truck loads",
    bestFor: ["Commercial demo", "Large construction sites", "Industrial cleanouts"],
    useCases: [
      "Commercial building demolition debris",
      "Large-scale construction jobsites",
      "Warehouse or factory cleanouts",
      "Multi-property estate cleanups",
    ],
    pickupTruckLoads: 12,
  },
];

export const PROHIBITED_ITEMS = [
  "Paints, stains, solvents",
  "Motor oil, fuels, propane tanks",
  "Tires (charge applies)",
  "Batteries (car or industrial)",
  "Refrigerators & appliances containing freon",
  "Asbestos or contaminated soil",
  "Medical or hazardous waste",
  "Loose loads exceeding container height",
];

export function getSizeBySlug(slug: string): DumpsterSize | undefined {
  return DUMPSTER_SIZES.find((s) => s.slug === slug);
}
