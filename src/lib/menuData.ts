export interface MenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
  category: "bakery" | "fastfood" | "beverages";
  image: string;
  badge?: string;
}

export const menuItems: MenuItem[] = [
  // Bakery Items
  {
    id: 1,
    name: "Butter Croissant",
    price: 60,
    description: "Flaky, golden-brown croissant with rich butter layers",
    category: "bakery",
    image: "/images/menu/butter-croissant.png",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Chocolate Truffle Cake",
    price: 450,
    description: "Decadent dark chocolate cake with truffle ganache",
    category: "bakery",
    image: "/images/menu/chocolate-truffle-cake.png",
    badge: "Popular",
  },
  {
    id: 3,
    name: "Veg Puff",
    price: 30,
    description: "Crispy puff pastry filled with spiced vegetable mix",
    category: "bakery",
    image: "/images/menu/veg-puff.png",
  },
  {
    id: 4,
    name: "Chicken Puff",
    price: 45,
    description: "Golden puff filled with seasoned chicken stuffing",
    category: "bakery",
    image: "/images/menu/chicken-puff.png",
  },
  {
    id: 5,
    name: "Bread Rolls",
    price: 25,
    description: "Soft, freshly baked bread rolls with a golden crust",
    category: "bakery",
    image: "/images/menu/bread-rolls.png",
  },
  {
    id: 6,
    name: "Pineapple Pastry",
    price: 55,
    description: "Light sponge cake topped with pineapple cream frosting",
    category: "bakery",
    image: "/images/menu/pineapple-pastry.png",
  },
  {
    id: 7,
    name: "Samosa",
    price: 20,
    description: "Crispy triangle filled with spiced potato & peas",
    category: "bakery",
    image: "/images/menu/samosa.png",
    badge: "Value Pick",
  },
  {
    id: 8,
    name: "Black Forest Cake",
    price: 500,
    description: "Classic chocolate sponge with cherry & whipped cream",
    category: "bakery",
    image: "/images/menu/black-forest-cake.png",
  },

  // Fast Food
  {
    id: 9,
    name: "Paneer Burger",
    price: 120,
    description: "Spiced paneer patty with fresh veggies & special sauce",
    category: "fastfood",
    image: "/images/menu/paneer-burger.png",
    badge: "New",
  },
  {
    id: 10,
    name: "Chicken Burger",
    price: 150,
    description: "Juicy chicken patty with lettuce, tomato & cheese",
    category: "fastfood",
    image: "/images/menu/chicken-burger.png",
    badge: "Bestseller",
  },
  {
    id: 11,
    name: "Veg Pizza",
    price: 180,
    description: "Loaded with bell peppers, onions, olives & mozzarella",
    category: "fastfood",
    image: "/images/menu/veg-pizza.png",
  },
  {
    id: 12,
    name: "Chicken Pizza",
    price: 220,
    description: "Topped with seasoned chicken, jalapenos & extra cheese",
    category: "fastfood",
    image: "/images/menu/chicken-pizza.png",
    badge: "Popular",
  },
  {
    id: 13,
    name: "French Fries",
    price: 80,
    description: "Crispy golden fries seasoned with peri-peri spice",
    category: "fastfood",
    image: "/images/menu/french-fries.png",
  },
  {
    id: 14,
    name: "Veg Sandwich",
    price: 70,
    description: "Grilled sandwich with fresh veggies & cheese",
    category: "fastfood",
    image: "/images/menu/veg-sandwich.png",
  },
  {
    id: 15,
    name: "Chicken Shawarma",
    price: 100,
    description: "Wrap filled with grilled chicken, garlic sauce & salad",
    category: "fastfood",
    image: "/images/menu/chicken-shawarma.png",
    badge: "Must Try",
  },
  {
    id: 16,
    name: "Fried Chicken",
    price: 160,
    description: "Crispy fried chicken pieces with spicy coating",
    category: "fastfood",
    image: "/images/menu/fried-chicken.png",
  },

  // Beverages
  {
    id: 17,
    name: "Fresh Lime Soda",
    price: 40,
    description: "Refreshing lime juice with soda & a hint of mint",
    category: "beverages",
    image: "/images/menu/fresh-lime-soda.png",
  },
  {
    id: 18,
    name: "Cold Coffee",
    price: 90,
    description: "Chilled creamy coffee blended with ice cream",
    category: "beverages",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400",
    badge: "Popular",
  },
  {
    id: 19,
    name: "Mango Milkshake",
    price: 100,
    description: "Thick & creamy mango shake made with fresh mangoes",
    category: "beverages",
    image: "https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&q=80&w=400",
  },

  {
    id: 21,
    name: "Oreo Shake",
    price: 110,
    description: "Rich milkshake blended with Oreo cookies & cream",
    category: "beverages",
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&q=80&w=400",
    badge: "New",
  },
  {
    id: 22,
    name: "Fruit Juice",
    price: 60,
    description: "Freshly squeezed seasonal fruit juice",
    category: "beverages",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=400",
  },
];

export const categories = [
  { key: "all", label: "All Items", icon: "🍽️" },
  { key: "bakery", label: "Bakery Items", icon: "🥐" },
  { key: "fastfood", label: "Fast Food", icon: "🍔" },
  { key: "beverages", label: "Beverages", icon: "☕" },
];
