import { Car, Cpu, Fuel, Landmark, Pill, ShoppingCart } from "lucide-react";

export const NAV_LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#sectors", label: "Sectors" },
  { href: "#ask", label: "Ask" },
];

export const JOURNEY_STEPS = ["Select", "Allocate", "Review", "Confirm", "Track"];

/** Sample baskets shown in the hero card. Each tab walks through the same journey. */
export const SAMPLE_BASKETS = {
  Balanced: { investor: "Sneha S.", symbol: "RELIANCE", name: "Reliance Industries", amount: "₹3,500", share: "35%", total: "₹10,000", stocks: 4, change: "+1.82%" },
  Banking: { investor: "Rahul M.", symbol: "HDFCBANK", name: "HDFC Bank", amount: "₹6,250", share: "25%", total: "₹25,000", stocks: 4, change: "+0.94%" },
  Tech: { investor: "Priya K.", symbol: "INFY", name: "Infosys", amount: "₹1,670", share: "33%", total: "₹5,000", stocks: 3, change: "+1.26%" },
};

export function describeStep(step, basket) {
  switch (step) {
    case 0:
      return { title: `${basket.symbol} added to basket`, meta: `${basket.investor} · ${basket.name}`, status: "Selecting…" };
    case 1:
      return { title: `${basket.amount} · ${basket.share} to ${basket.symbol}`, meta: `${basket.investor} · Custom split`, status: "Allocating…" };
    case 2:
      return { title: `${basket.total} across ${basket.stocks} stocks`, meta: `${basket.investor} · Allocation adds up to 100%`, status: "Reviewing…" };
    case 3:
      return { title: "Basket confirmed", meta: `${basket.investor} · No real money moved`, status: "Confirmed" };
    default:
      return { title: `${basket.total} basket`, meta: `${basket.investor} · ${basket.change} today`, status: "Tracking…" };
  }
}

export const SECTOR_CARDS = [
  { label: "Banking", icon: Landmark, position: { top: "4%", left: "18%" }, tilt: "rotateX(28deg) rotateZ(-18deg)", delay: "0s" },
  { label: "Automobile", icon: Car, position: { top: "30%", left: "8%" }, tilt: "rotateY(-24deg) rotateZ(-6deg)", delay: "-2s" },
  { label: "Pharma", icon: Pill, position: { top: "66%", left: "14%" }, tilt: "rotateX(-18deg) rotateZ(-24deg)", delay: "-4s" },
  { label: "IT", icon: Cpu, position: { top: "12%", right: "10%" }, tilt: "rotateY(22deg) rotateZ(18deg)", delay: "-1s" },
  { label: "Energy", icon: Fuel, position: { top: "58%", right: "4%" }, tilt: "rotateY(-20deg) rotateZ(10deg)", delay: "-3s" },
  { label: "FMCG", icon: ShoppingCart, position: { top: "80%", right: "20%" }, tilt: "rotateX(24deg) rotateZ(-32deg)", delay: "-5s" },
];

export const REVEAL_LINES = [
  "Markets come in many sectors.",
  "Choosing the right mix takes real work.",
  "With a basket, it just follows your plan.",
];

export const INVESTOR_TAGS = [
  { name: "Sneha", role: "Long-term investor", position: { top: "14%", left: "22%" } },
  { name: "Rahul", role: "First basket", position: { bottom: "10%", right: "18%" } },
  { name: "Priya", role: "Monthly SIP", position: { bottom: "6%", left: "34%" } },
];

export const STEPS = [
  { title: "Pick companies", text: "Search 30 large Indian companies by name, symbol or sector." },
  { title: "Set your split", text: "Divide your amount equally or assign your own percentages." },
  { title: "Review and confirm", text: "Check every allocation before the basket is saved." },
];
