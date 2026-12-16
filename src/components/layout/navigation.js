import { Compass, Home, LineChart, ShoppingBasket } from "lucide-react";

export const NAV_ITEMS = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/stocks", label: "Stocks", icon: LineChart },
  { to: "/basket", label: "Basket", icon: ShoppingBasket },
];
