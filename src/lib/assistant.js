import { STOCKS } from "../data/stocks";
import { formatINR, formatPercent } from "./format";

export const ASSISTANT_SUGGESTIONS = [
  "Top IT stocks",
  "How does a basket work?",
  "Equal vs custom split",
  "What is a SIP?",
];

const SECTOR_ALIASES = {
  it: "IT",
  tech: "IT",
  software: "IT",
  bank: "Banking",
  banking: "Banking",
  auto: "Automobile",
  automobile: "Automobile",
  car: "Automobile",
  energy: "Energy",
  oil: "Energy",
  fmcg: "FMCG",
  pharma: "Pharma",
  health: "Pharma",
  power: "Power",
  metal: "Metals",
  steel: "Metals",
  telecom: "Telecom",
  finance: "Finance",
  infra: "Infrastructure",
  infrastructure: "Infrastructure",
  consumer: "Consumer",
};

const TOPICS = [
  {
    keywords: ["basket", "how", "start", "work"],
    text: "A basket is a group of stocks you invest in together. Pick the companies, choose how much goes into each, review the split and confirm. It takes four short steps.",
  },
  {
    keywords: ["split", "equal", "custom", "allocation", "allocate"],
    text: "With an equal split, your amount is divided evenly across every stock. With a custom split, you set an amount or percentage for each one. Either way the total must add up to 100%, with at least ₹100 per stock.",
  },
  {
    keywords: ["sip", "monthly", "systematic"],
    text: "A SIP (systematic investment plan) invests a fixed amount every month. You can start one from any stock page, with a minimum of ₹100 a month.",
  },
  {
    keywords: ["gainer", "gainers", "top", "best", "up"],
    stocks: () => [...STOCKS].sort((a, b) => b.change - a.change).slice(0, 4),
    text: "Today’s top gainers in the sample market:",
  },
  {
    keywords: ["loser", "losers", "down", "worst", "fall"],
    stocks: () => [...STOCKS].sort((a, b) => a.change - b.change).slice(0, 4),
    text: "Today’s biggest decliners in the sample market:",
  },
];

const tokenize = (question) => question.toLowerCase().match(/[a-z&]+/g) ?? [];

const toResult = (stock) => ({
  symbol: stock.symbol,
  name: stock.name,
  price: formatINR(stock.price),
  change: formatPercent(stock.change),
  positive: stock.change >= 0,
});

/**
 * Answers common questions from the app's own sample data. Matching is
 * keyword based: a sector mention wins, then a company, then a topic.
 */
export function answerQuestion(question) {
  const words = tokenize(question);

  const sectorWord = words.find((word) => SECTOR_ALIASES[word]);
  if (sectorWord) {
    const sector = SECTOR_ALIASES[sectorWord];
    const matches = STOCKS.filter((stock) => stock.sector === sector).sort((a, b) => b.change - a.change);
    return {
      text: `${matches.length} ${sector} companies are listed. Here they are, sorted by today’s change:`,
      stocks: matches.slice(0, 4).map(toResult),
    };
  }

  const company = STOCKS.find((stock) =>
    words.some((word) => word.length > 2 && (stock.symbol.toLowerCase() === word || stock.name.toLowerCase().includes(word)))
  );
  if (company) {
    return {
      text: `${company.name} (${company.symbol}) is in the ${company.sector} sector and trades on the ${company.exchange}.`,
      stocks: [toResult(company)],
    };
  }

  const topic = TOPICS.map((item) => ({
    ...item,
    score: item.keywords.filter((keyword) => words.includes(keyword)).length,
  }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)[0];

  if (topic) {
    return { text: topic.text, stocks: topic.stocks ? topic.stocks().map(toResult) : [] };
  }

  return {
    text: "I can help with sectors (like IT or Banking), company prices, how baskets work, allocation splits and SIPs. Try one of the suggestions below.",
    stocks: [],
  };
}
