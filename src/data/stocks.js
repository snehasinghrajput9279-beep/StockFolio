
export const STOCKS = [
  { id: 1, name: "Reliance Industries", symbol: "RELIANCE", sector: "Energy", price: 1528.40, change: 1.82, exchange: "NSE" },
  { id: 2, name: "Tata Consultancy Services", symbol: "TCS", sector: "IT", price: 3245.60, change: -0.72, exchange: "NSE" },
  { id: 3, name: "HDFC Bank", symbol: "HDFCBANK", sector: "Banking", price: 1764.20, change: 0.94, exchange: "NSE" },
  { id: 4, name: "Infosys", symbol: "INFY", sector: "IT", price: 1482.30, change: 1.26, exchange: "NSE" },
  { id: 5, name: "Tata Motors", symbol: "TATAMOTORS", sector: "Automobile", price: 684.50, change: -1.15, exchange: "NSE" },
  { id: 6, name: "ICICI Bank", symbol: "ICICIBANK", sector: "Banking", price: 1298.75, change: 0.68, exchange: "NSE" },
  { id: 7, name: "Bharti Airtel", symbol: "BHARTIARTL", sector: "Telecom", price: 1894.20, change: 2.10, exchange: "NSE" },
  { id: 8, name: "ITC", symbol: "ITC", sector: "FMCG", price: 418.60, change: -0.42, exchange: "NSE" },
  { id: 9, name: "Larsen & Toubro", symbol: "LT", sector: "Infrastructure", price: 3568.90, change: 1.34, exchange: "NSE" },
  { id: 10, name: "State Bank of India", symbol: "SBIN", sector: "Banking", price: 812.25, change: 0.56, exchange: "NSE" },
  { id: 11, name: "Hindustan Unilever", symbol: "HINDUNILVR", sector: "FMCG", price: 2385.50, change: -0.35, exchange: "NSE" },
  { id: 12, name: "Maruti Suzuki", symbol: "MARUTI", sector: "Automobile", price: 12450.00, change: 1.08, exchange: "NSE" },
  { id: 13, name: "Bajaj Finance", symbol: "BAJFINANCE", sector: "Finance", price: 6920.30, change: -1.05, exchange: "NSE" },
  { id: 14, name: "Asian Paints", symbol: "ASIANPAINT", sector: "Consumer", price: 2280.40, change: 0.45, exchange: "NSE" },
  { id: 15, name: "Wipro", symbol: "WIPRO", sector: "IT", price: 286.70, change: -0.88, exchange: "NSE" },
  { id: 16, name: "Tata Steel", symbol: "TATASTEEL", sector: "Metals", price: 154.25, change: 1.65, exchange: "NSE" },
  { id: 17, name: "Titan Company", symbol: "TITAN", sector: "Consumer", price: 3420.80, change: 0.92, exchange: "NSE" },
  { id: 18, name: "Sun Pharmaceutical", symbol: "SUNPHARMA", sector: "Pharma", price: 1785.60, change: 1.12, exchange: "NSE" },
  { id: 19, name: "NTPC", symbol: "NTPC", sector: "Power", price: 342.15, change: 0.74, exchange: "NSE" },
  { id: 20, name: "Power Grid Corporation", symbol: "POWERGRID", sector: "Power", price: 318.90, change: -0.26, exchange: "NSE" },
  { id: 21, name: "Bharat Petroleum", symbol: "BPCL", sector: "Energy", price: 298.45, change: 1.45, exchange: "NSE" },
  { id: 22, name: "TVS Motor Company", symbol: "TVSMOTOR", sector: "Automobile", price: 2480.70, change: 2.35, exchange: "NSE" },
  { id: 23, name: "Adani Ports", symbol: "ADANIPORTS", sector: "Infrastructure", price: 1385.20, change: -0.64, exchange: "NSE" },
  { id: 24, name: "Mahindra & Mahindra", symbol: "M&M", sector: "Automobile", price: 2950.50, change: 1.75, exchange: "NSE" },
  { id: 25, name: "Axis Bank", symbol: "AXISBANK", sector: "Banking", price: 1120.35, change: -0.55, exchange: "NSE" },
  { id: 26, name: "Coal India", symbol: "COALINDIA", sector: "Energy", price: 386.40, change: 0.82, exchange: "NSE" },
  { id: 27, name: "Nestle India", symbol: "NESTLEIND", sector: "FMCG", price: 2245.90, change: 0.38, exchange: "NSE" },
  { id: 28, name: "HCL Technologies", symbol: "HCLTECH", sector: "IT", price: 1640.25, change: -0.48, exchange: "NSE" },
  { id: 29, name: "Dr. Reddy's Laboratories", symbol: "DRREDDY", sector: "Pharma", price: 1265.80, change: 0.95, exchange: "NSE" },
  { id: 30, name: "Eternal", symbol: "ETERNAL", sector: "Technology", price: 285.60, change: 1.30, exchange: "NSE" },
];


export const SECTORS = ["All", ...new Set(STOCKS.map((stock) => stock.sector))];

export const getStockBySymbol = (symbol) =>
  STOCKS.find((stock) => stock.symbol.toLowerCase() === String(symbol).toLowerCase());
