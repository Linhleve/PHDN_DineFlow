// features/user/menu/constants/mock.tsx
import { MenuItem } from "../types"

export const MOCK_MENU: MenuItem[] = [
  // ================= APPETIZERS (MÓN KHAI VỊ) =================
  {
    id: "escargots-bourguignon",
    name: "Escargots Bourguignon",
    price: 28.0,
    category: "Appetizers",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=800&auto=format&fit=crop&q=80",
    isAvailable: true,
    description: "Burgundy snails baked in wild garlic, fresh parsley, and high-grade French churned butter.",
    isSignature: true,
    serves: "1",
    weight: "150g"
  },
  {
    id: "tuna-tartare-luxury",
    name: "Ahi Tuna Tartare",
    price: 26.0,
    category: "Appetizers",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80",
    isAvailable: true,
    description: "Line-caught yellowfin tuna diced with avocado, soy-ginger dressing, and taro crisp chips.",
    isGlutenFree: true
  },
  {
    id: "foie-gras-luxury",
    name: "Foie Gras Torchón",
    price: 45.0,
    category: "Appetizers",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&auto=format&fit=crop&q=80",
    isAvailable: true,
    description: "Artisanal duck liver parfait accompanied by fig compote, toasted brioche, and aged balsamic glaze.",
    isSignature: true
  },

  // ================= MAIN COURSES (MÓN CHÍNH) =================
  {
    id: "wagyu-ribeye",
    name: "Wagyu Ribeye",
    price: 58.0,
    category: "Main Courses",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80",
    isAvailable: true,
    description: "A-grade Wagyu beef accompanied by roasted garlic confit, marrow butter, and a reduction of aged balsamic.",
    isSignature: true,
    isGlutenFree: true,
    serves: "1",
    weight: "450g"
  },
  {
    id: "truffle-risotto",
    name: "Truffle Risotto",
    price: 42.0,
    category: "Main Courses",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800&auto=format&fit=crop&q=80",
    isAvailable: true,
    description: "Acquerello rice slow-cooked in forest mushroom broth, finished with seasonal black truffle and 24-month aged Parmigiano.",
  },
  {
    id: "glazed-atlantic-salmon",
    name: "Glazed Atlantic Salmon",
    price: 38.0,
    category: "Main Courses",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&auto=format&fit=crop&q=80",
    isAvailable: true,
    description: "Miso-glazed salmon with charred asparagus, pickled ginger, and a light citrus emulsion.",
    serves: "1",
    weight: "300g"
  },

  // ================= SIDES (MÓN ĂN KÈM) =================
  {
    id: "truffle-fries",
    name: "Truffle Parmesan Frites",
    price: 12.0,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&auto=format&fit=crop&q=80",
    isAvailable: true,
    description: "Hand-cut golden potatoes tossed in white truffle oil, rosemary, and freshly grated Grana Padano.",
  },
  {
    id: "creamed-spinach",
    name: "Steaked Creamed Spinach",
    price: 10.0,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=800&auto=format&fit=crop&q=80",
    isAvailable: true,
    description: "Fresh baby spinach folded in a rich, nutmeg-infused mornay sauce with roasted shallots.",
  },

  // ================= DESSERTS (MÓN TRÁNG MIỆNG) =================
  {
    id: "molten-lava-cake",
    name: "Molten Lava Cake",
    price: 18.0,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&auto=format&fit=crop&q=80",
    isAvailable: true,
    description: "70% Valrhona dark chocolate cake with a warm flowing center, served with Tahitian vanilla bean gelato.",
  },
  {
    id: "classic-tiramisu",
    name: "Signature Tiramisu",
    price: 16.0,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&auto=format&fit=crop&q=80",
    isAvailable: true,
    description: "Layers of espresso-soaked ladyfingers, velvety mascarpone sabayon, and a heavy dusting of premium cocoa.",
  },

  // ================= DRINKS (ĐỒ UỐNG) =================
  {
    id: "smoked-old-fashioned",
    name: "Smoked Old Fashioned",
    price: 20.0,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&auto=format&fit=crop&q=80",
    isAvailable: true,
    description: "Premium bourbon whisky, Angostura bitters, smoked with cherrywood bark at your table.",
    isSignature: true
  },
  {
    id: "chardonay-reserve",
    name: "Chardonnay Napa Valley",
    price: 22.0,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&auto=format&fit=crop&q=80",
    isAvailable: true,
    description: "Crisp white wine with notes of green apple, toasted oak, and a buttery, elegant finish.",
  }
];