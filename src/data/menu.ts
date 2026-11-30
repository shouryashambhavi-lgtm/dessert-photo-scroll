// Product data for the Baker's Castle site.
// Prices mapped from Baker's Castle menu cards & supplied price list.

import { withBase } from "@/lib/utils";

type AssetPointer = { url: string };

// Load every photo pointer once, keyed by file name (e.g. "d-000").
const dessertFiles = import.meta.glob<AssetPointer>("../assets/desserts/*.asset.json", {
  eager: true,
  import: "default",
});
const customFiles = import.meta.glob<AssetPointer>("../assets/custom/*.asset.json", {
  eager: true,
  import: "default",
});

function photo(id: string): string {
  const url = dessertFiles[`../assets/desserts/${id}.webp.asset.json`]?.url ?? "";
  return url ? withBase(url) : "";
}

export type Category =
  "Cheesecakes" | "Pastries" | "Pies" | "Cinnamon Rolls" | "Brownies & Bakes" | "Other Desserts";

export type Dessert = {
  name: string;
  category: Category;
  image: string;
  containsEgg: boolean;
  price: string;
};

export type Cake = {
  name: string;
  size: string;
  image: string;
  eggless: boolean;
  price: string;
};

export const desserts: Dessert[] = [
  {
    name: "Caramel Cream Cheesecake",
    category: "Cheesecakes",
    image: photo("d-000"),
    containsEgg: true,
    price: "₹150",
  },
  {
    name: "Chocolate Ganache Cheesecake",
    category: "Cheesecakes",
    image: photo("d-001"),
    containsEgg: true,
    price: "₹199",
  },
  {
    name: "New York Cheesecake – Blueberry",
    category: "Cheesecakes",
    image: photo("d-005"),
    containsEgg: false,
    price: "₹240",
  },
  {
    name: "New York Cheesecake – Caramel",
    category: "Cheesecakes",
    image: photo("d-010"),
    containsEgg: false,
    price: "₹280",
  },
  {
    name: "New York Cheesecake – Lotus Biscoff",
    category: "Cheesecakes",
    image: photo("d-018"),
    containsEgg: false,
    price: "₹255",
  },
  {
    name: "Classic New York Style Cheesecake",
    category: "Cheesecakes",
    image: photo("d-015"),
    containsEgg: false,
    price: "₹280",
  },
  {
    name: "Lotus Biscoff Cheesecake Slice",
    category: "Cheesecakes",
    image: photo("d-011"),
    containsEgg: true,
    price: "₹255",
  },
  {
    name: "Kiwi Cheesecake Pastry",
    category: "Cheesecakes",
    image: photo("d-012"),
    containsEgg: true,
    price: "₹150",
  },
  {
    name: "Blueberry Cheesecake (1 Slice)",
    category: "Cheesecakes",
    image: photo("d-013"),
    containsEgg: true,
    price: "₹150",
  },
  {
    name: "Curly Chocolate Pastry",
    category: "Pastries",
    image: photo("d-007"),
    containsEgg: false,
    price: "₹99",
  },
  {
    name: "Chocolate Truffle Pastry",
    category: "Pastries",
    image: photo("d-020"),
    containsEgg: false,
    price: "₹85",
  },
  {
    name: "Pineapple Pastry Box",
    category: "Pastries",
    image: photo("d-023"),
    containsEgg: false,
    price: "₹90",
  },
  {
    name: "Mississippi Mud Pie",
    category: "Pies",
    image: photo("d-003"),
    containsEgg: false,
    price: "₹160",
  },
  {
    name: "Belgian Chocolate Cheese Pie Slice",
    category: "Pies",
    image: photo("d-006"),
    containsEgg: false,
    price: "₹199",
  },
  {
    name: "Walnut Caramel Pie",
    category: "Pies",
    image: photo("d-016"),
    containsEgg: false,
    price: "₹180",
  },
  {
    name: "Cinnamon Roll",
    category: "Cinnamon Rolls",
    image: photo("d-017"),
    containsEgg: false,
    price: "₹180",
  },
  {
    name: "Lotus Biscoff Cinnamon Roll",
    category: "Cinnamon Rolls",
    image: photo("d-002"),
    containsEgg: false,
    price: "₹195",
  },
  {
    name: "Blueberry Cinnamon Roll",
    category: "Cinnamon Rolls",
    image: photo("d-021"),
    containsEgg: false,
    price: "₹180",
  },
  {
    name: "Coffee Brownie",
    category: "Brownies & Bakes",
    image: photo("d-004"),
    containsEgg: false,
    price: "₹120",
  },
  {
    name: "Italian Tiramisu",
    category: "Other Desserts",
    image: photo("d-022"),
    containsEgg: false,
    price: "₹95",
  },
];

export const cakes: Cake[] = [
  {
    name: "Eggless Chocolate Crunch Cake",
    size: "500 grams",
    image: photo("d-008"),
    eggless: true,
    price: "₹450",
  },
  {
    name: "Eggless Chocolate Truffle Cake",
    size: "500 grams",
    image: photo("d-009"),
    eggless: true,
    price: "₹450",
  },
  {
    name: "Eggless Chocolate Chips Cake",
    size: "500 grams",
    image: photo("d-025"),
    eggless: true,
    price: "₹450",
  },
  {
    name: "Eggless Fresh Pineapple Cake",
    size: "500 grams",
    image: photo("d-024"),
    eggless: true,
    price: "₹450",
  },
  {
    name: "Pineapple Cake",
    size: "1 kg",
    image: photo("d-014"),
    eggless: false,
    price: "₹800",
  },
];

// Categories in display order, only those that actually have products.
export const categories: Category[] = [
  "Cheesecakes",
  "Pastries",
  "Pies",
  "Cinnamon Rolls",
  "Brownies & Bakes",
  "Other Desserts",
].filter((c) => desserts.some((d) => d.category === c)) as Category[];

export const customCakes: string[] = Object.keys(customFiles)
  .sort()
  .map((key) => customFiles[key]?.url ?? "")
  .filter((url) => url !== "")
  .map(withBase);
