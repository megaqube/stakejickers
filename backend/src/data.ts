export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  imageUrl: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Cosmic Cat",
    price: 4.99,
    category: "Animals",
    description: "A cool cat floating in space.",
    imageUrl: "https://placehold.co/200x200/4a90e2/white?text=Cosmic+Cat"
  },
  {
    id: 2,
    name: "Pixel Pizza",
    price: 3.50,
    category: "Food",
    description: "Retro 8-bit pizza slice.",
    imageUrl: "https://placehold.co/200x200/e67e22/white?text=Pixel+Pizza"
  },
  {
    id: 3,
    name: "Glitch Ghost",
    price: 5.25,
    category: "Abstract",
    description: "A spooky ghost with a glitch effect.",
    imageUrl: "https://placehold.co/200x200/9b59b6/white?text=Glitch+Ghost"
  },
  {
    id: 4,
    name: "Neon Ninja",
    price: 6.00,
    category: "Characters",
    description: "Stealthy ninja with neon outlines.",
    imageUrl: "https://placehold.co/200x200/2ecc71/white?text=Neon+Ninja"
  },
  {
    id: 5,
    name: "Boba Bear",
    price: 4.50,
    category: "Animals",
    description: "Cute bear drinking bubble tea.",
    imageUrl: "https://placehold.co/200x200/f1c40f/white?text=Boba+Bear"
  },
  {
    id: 6,
    name: "Cyber Coffee",
    price: 3.99,
    category: "Food",
    description: "Futuristic caffeine fix.",
    imageUrl: "https://placehold.co/200x200/34495e/white?text=Cyber+Coffee"
  }
];

export const categories = ["All", "Animals", "Food", "Abstract", "Characters"];
