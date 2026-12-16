import { useId, useMemo, useState } from "react";
import { CHART_PERIODS, generateCandles } from "../../lib/chartData";
import { formatNumber } from "../../lib/format";
import SegmentedControl from "../ui/SegmentedControl";
import styles from "./StockChart.module.css";

const WIDTH = 800;
const HEIGHT = 280;
const PADDING = { top: 16, right: 64, bottom: 28, left: 8 };
const PLOT_WIDTH = WIDTH - PADDING.left - PADDING.right;
const PLOT_HEIGHT = HEIGHT - PADDING.top - PADDING.bottom;
const GRID_LINES = 4;

const CHART_TYPES = [
  { value: "line", label: "Line" },
  { value: "candles", label: "Candles" },
];

export default function StockChart({ stock }) {
  const gradientId = useId();
  const [period, setPeriod] = useState("1M");
  const [type, setType] = useState("line");
  const [hovered, setHovered] = useState(null);

  const candles = useMemo(() => generateCandles(stock, period), [stock, period]);

  const scale = useMemo(() => {
    const highs = candles.map((candle) => candle.high);
    const lows = candles.map((candle) => candle.low);
    const max = Math.max(...highs);
    const min = Math.min(...lows);
    const padding = (max - min) * 0.08 || stock.price * 0.01;
    const top = max + padding;
    const bottom = min - padding;
    const step = PLOT_WIDTH / candles.length;

    return {
      top,
      bottom,
      step,
      x: (index) => PADDING.left + step * (index + 0.5),
      y: (value) => PADDING.top + ((top - value) / (top - bottom)) * PLOT_HEIGHT,
    };
  }, [candles, stock.price]);

  const first = candles[0];
  const last = candles[candles.length - 1];
  const isUp = last.close >= first.open;
  const tone = isUp ? "var(--color-positive)" : "var(--color-negative)";
  const active = hovered === null ? last : candles[hovered];

  const linePath = candles
    .map((candle, index) => `${index ? "L" : "M"}${scale.x(index).toFixed(1)},${scale.y(candle.close).toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${scale.x(candles.length - 1)},${PADDING.top + PLOT_HEIGHT} L${scale.x(0)},${PADDING.top + PLOT_HEIGHT} Z`;

  const gridValues = Array.from({ length: GRID_LINES }, (_, index) => {
    const value = scale.top - ((scale.top - scale.bottom) * (index + 0.5)) / GRID_LINES;
    return { value, y: scale.y(value) };
  });

  const xLabels = candles.filter((candle, index) => index === 0 || candle.label !== candles[index - 1].label);
  const candleWidth = Math.max(3, scale.step * 0.6);

  return (
    <div className={styles.chart}>
      <div className={styles.toolbar}>
        <SegmentedControl options={CHART_PERIODS} value={period} onChange={setPeriod} label="Time period" size="sm" />
        <SegmentedControl options={CHART_TYPES} value={type} onChange={setType} label="Chart type" size="sm" />
      </div>

      <dl className={styles.ohlc}>
        {[
          ["Open", active.open],
          ["High", active.high],
          ["Low", active.low],
          ["Close", active.close],
        ].map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className="tabular">{formatNumber(value)}</dd>
          </div>
        ))}
      </dl>

      <svg
        className={styles.svg}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`${stock.name} ${period} price chart (illustrative)`}
        onMouseLeave={() => setHovered(null)}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={tone} stopOpacity="0.16" />
            <stop offset="100%" stopColor={tone} stopOpacity="0" />
          </linearGradient>
        </defs>

        {gridValues.map((grid) => (
          <g key={grid.y}>
            <line className={styles.grid} x1={PADDING.left} x2={WIDTH - PADDING.right} y1={grid.y} y2={grid.y} />
            <text className={styles.axis} x={WIDTH - PADDING.right + 10} y={grid.y + 4}>
              {Math.round(grid.value).toLocaleString("en-IN")}
            </text>
          </g>
        ))}

        {xLabels.map((candle) => (
          <text key={candle.index} className={styles.axis} x={scale.x(candle.index)} y={HEIGHT - 8}>
            {candle.label}
          </text>
        ))}

        {type === "line" ? (
          <>
            <path d={areaPath} fill={`url(#${gradientId})`} />
            <path d={linePath} fill="none" stroke={tone} strokeWidth="2" strokeLinejoin="round" />
          </>
        ) : (
          candles.map((candle, index) => {
            const color = candle.close >= candle.open ? "var(--color-positive)" : "var(--color-negative)";
            const bodyTop = scale.y(Math.max(candle.open, candle.close));
            const bodyHeight = Math.max(1, Math.abs(scale.y(candle.open) - scale.y(candle.close)));
            return (
              <g key={candle.index}>
                <line x1={scale.x(index)} x2={scale.x(index)} y1={scale.y(candle.high)} y2={scale.y(candle.low)} stroke={color} />
                <rect x={scale.x(index) - candleWidth / 2} y={bodyTop} width={candleWidth} height={bodyHeight} fill={color} />
              </g>
            );
          })
        )}

        {hovered !== null && (
          <>
            <line className={styles.crosshair} x1={scale.x(hovered)} x2={scale.x(hovered)} y1={PADDING.top} y2={PADDING.top + PLOT_HEIGHT} />
            <circle cx={scale.x(hovered)} cy={scale.y(active.close)} r="4" fill={tone} stroke="var(--color-surface)" strokeWidth="2" />
          </>
        )}

        {candles.map((candle, index) => (
          <rect
            key={candle.index}
            x={PADDING.left + scale.step * index}
            y={PADDING.top}
            width={scale.step}
            height={PLOT_HEIGHT}
            fill="transparent"
            onMouseEnter={() => setHovered(index)}
          />
        ))}
      </svg>
    </div>
  );
}
