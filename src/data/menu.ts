export type MenuCategoryId = "egg" | "maggi" | "combos" | "extras";

export type FoodVisualType =
  | "boiled-egg"
  | "half-fry"
  | "egg-omelette"
  | "masala-omelette"
  | "cheese-omelette"
  | "egg-bhurji"
  | "double-omelette"
  | "bread-omelette"
  | "plain-maggi"
  | "masala-maggi"
  | "veg-maggi"
  | "cheese-maggi"
  | "egg-maggi"
  | "special-maggi"
  | "combo-platter"
  | "chai-bun";

export interface MenuItemData {
  id: string;
  name: string;
  category: MenuCategoryId;
  price: number; // Editable sample price in INR
  description: string;
  tag?: string;
  spiceLevel: "Mild" | "Medium" | "Chatpata";
  isBestSeller?: boolean;
  visualType: FoodVisualType;
  cookingTime: string;
}

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  label: string;
  hindiSubtitle: string;
  accentColor: string;
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: "egg",
    label: "Egg Specials",
    hindiSubtitle: "Tawa Anda Corner",
    accentColor: "#F59E0B",
  },
  {
    id: "maggi",
    label: "Maggi Corner",
    hindiSubtitle: "Pahadi & Street Style",
    accentColor: "#EA580C",
  },
  {
    id: "combos",
    label: "Special Combos",
    hindiSubtitle: "Thela Value Plates",
    accentColor: "#DC2626",
  },
  {
    id: "extras",
    label: "Street Extras",
    hindiSubtitle: "Add-ons & Sips",
    accentColor: "#15803D",
  },
];

/**
 * NOTE: All prices below are editable sample prices for demonstration.
 * Update these values in this central file to match actual stall pricing.
 */
export const MENU_ITEMS: MenuItemData[] = [
  // EGG ITEMS
  {
    id: "boiled-egg",
    name: "Boiled Egg",
    category: "egg",
    price: 30,
    description: "Farm-fresh boiled eggs dusted with black salt, jeera masala, and fresh coriander.",
    spiceLevel: "Mild",
    visualType: "boiled-egg",
    cookingTime: "3 min",
  },
  {
    id: "half-fry",
    name: "Half Fry",
    category: "egg",
    price: 40,
    description: "Runny golden-yolk sunny side up, crisped on a buttered iron tawa with pepper.",
    tag: "Street Classic",
    spiceLevel: "Mild",
    isBestSeller: true,
    visualType: "half-fry",
    cookingTime: "4 min",
  },
  {
    id: "egg-omelette",
    name: "Egg Omelette",
    category: "egg",
    price: 45,
    description: "Fluffy whipped two-egg omelette folded hot off the tawa with butter.",
    spiceLevel: "Mild",
    visualType: "egg-omelette",
    cookingTime: "4 min",
  },
  {
    id: "masala-omelette",
    name: "Masala Omelette",
    category: "egg",
    price: 55,
    description: "Loaded with crunchy onions, green chillies, tomatoes, and our secret street masala.",
    tag: "Bestseller",
    spiceLevel: "Chatpata",
    isBestSeller: true,
    visualType: "masala-omelette",
    cookingTime: "5 min",
  },
  {
    id: "cheese-omelette",
    name: "Cheese Omelette",
    category: "egg",
    price: 75,
    description: "Melted gooey cheese folded inside a golden spiced omelette with herbs.",
    tag: "Kids Fav",
    spiceLevel: "Mild",
    visualType: "cheese-omelette",
    cookingTime: "5 min",
  },
  {
    id: "egg-bhurji",
    name: "Egg Bhurji",
    category: "egg",
    price: 65,
    description: "Smoky, spiced street-style scrambled eggs tossed with butter, onions, and pav.",
    tag: "Hot & Smoky",
    spiceLevel: "Chatpata",
    isBestSeller: true,
    visualType: "egg-bhurji",
    cookingTime: "6 min",
  },
  {
    id: "double-egg-omelette",
    name: "Double Egg Omelette",
    category: "egg",
    price: 65,
    description: "Extra-hearty double-egg tawa omelette with toasted buttered edges.",
    spiceLevel: "Medium",
    visualType: "double-omelette",
    cookingTime: "5 min",
  },
  {
    id: "bread-omelette",
    name: "Bread Omelette",
    category: "egg",
    price: 60,
    description: "Crispy butter-toasted bread fused right onto a spiced masala omelette.",
    tag: "Evening Hit",
    spiceLevel: "Medium",
    isBestSeller: true,
    visualType: "bread-omelette",
    cookingTime: "5 min",
  },

  // MAGGI ITEMS
  {
    id: "plain-maggi",
    name: "Plain Maggi",
    category: "maggi",
    price: 40,
    description: "Classic steaming hot noodles cooked just right with signature tastemaker.",
    spiceLevel: "Mild",
    visualType: "plain-maggi",
    cookingTime: "4 min",
  },
  {
    id: "masala-maggi",
    name: "Masala Maggi",
    category: "maggi",
    price: 55,
    description: "Extra street-style tadka with green chillies, butter, and roasted spices.",
    tag: "Spicy Hit",
    spiceLevel: "Chatpata",
    isBestSeller: true,
    visualType: "masala-maggi",
    cookingTime: "5 min",
  },
  {
    id: "vegetable-maggi",
    name: "Vegetable Maggi",
    category: "maggi",
    price: 65,
    description: "Tossed with sweet corn, peas, capsicum, carrots, and crunchy onions.",
    spiceLevel: "Medium",
    visualType: "veg-maggi",
    cookingTime: "6 min",
  },
  {
    id: "cheese-maggi",
    name: "Cheese Maggi",
    category: "maggi",
    price: 80,
    description: "Creamy, ultra-cheesy Maggi topped with melted cheddar and chilli flakes.",
    tag: "Creamy",
    spiceLevel: "Mild",
    isBestSeller: true,
    visualType: "cheese-maggi",
    cookingTime: "6 min",
  },
  {
    id: "egg-maggi",
    name: "Egg Maggi",
    category: "maggi",
    price: 75,
    description: "Two-in-one street comfort: masala Maggi tossed with fluffy scrambled egg.",
    tag: "Protein Pack",
    spiceLevel: "Medium",
    visualType: "egg-maggi",
    cookingTime: "6 min",
  },
  {
    id: "special-maggi",
    name: "Dil Vich Kitchen Special Maggi",
    category: "maggi",
    price: 95,
    description: "Our signature loaded Maggi with veggies, melted cheese, butter tadka, and half fry on top.",
    tag: "Chef's Crown",
    spiceLevel: "Chatpata",
    isBestSeller: true,
    visualType: "special-maggi",
    cookingTime: "7 min",
  },

  // SPECIAL COMBOS
  {
    id: "combo-chai-bread-omelette",
    name: "Shaam Ka Adda Combo",
    category: "combos",
    price: 99,
    description: "Bread Omelette + Plain Maggi + Masala Chai. Complete roadside evening meal.",
    tag: "Best Value",
    spiceLevel: "Medium",
    isBestSeller: true,
    visualType: "combo-platter",
    cookingTime: "8 min",
  },
  {
    id: "combo-cheese-lovers",
    name: "Double Cheese Street Feast",
    category: "combos",
    price: 145,
    description: "Cheese Maggi + Cheese Omelette with extra buttered pav on the side.",
    tag: "Shareable",
    spiceLevel: "Mild",
    visualType: "combo-platter",
    cookingTime: "9 min",
  },
  {
    id: "combo-bhurji-maggi",
    name: "Anda Bhurji & Masala Maggi",
    category: "combos",
    price: 115,
    description: "Smoky Egg Bhurji paired with steaming hot Masala Maggi.",
    spiceLevel: "Chatpata",
    visualType: "combo-platter",
    cookingTime: "8 min",
  },

  // EXTRAS
  {
    id: "masala-chai",
    name: "Cutting Masala Chai",
    category: "extras",
    price: 20,
    description: "Adrak-elaichi kadak chai brewed fresh in a kullad-style cup.",
    spiceLevel: "Mild",
    visualType: "chai-bun",
    cookingTime: "3 min",
  },
  {
    id: "butter-pav",
    name: "Toasted Butter Pav (2 pcs)",
    category: "extras",
    price: 25,
    description: "Soft pav toasted on the tawa with Amul-style butter and chaat masala.",
    spiceLevel: "Mild",
    visualType: "chai-bun",
    cookingTime: "2 min",
  },
];
