import type { DumpsterSize } from "@/lib/dumpster-sizes";

/**
 * Renders a stylized roll-off container as SVG, scaled proportionally
 * to real dimensions so the 10-yd looks noticeably smaller than the 40-yd.
 * The 40-yd fills the box; every other size scales relative to it.
 */
export default function DumpsterVisual({
  size,
  className,
}: {
  size: DumpsterSize;
  className?: string;
}) {
  const REF_LEN = 22;
  const REF_HEIGHT = 8;

  const lengthFt = parseFloat(size.dimensions.length);
  const heightFt = parseFloat(size.dimensions.height);

  const wPct = (lengthFt / REF_LEN) * 100;
  const hPct = (heightFt / REF_HEIGHT) * 100;

  const boxW = wPct * 1.6;
  const boxH = hPct * 0.9;

  const x = (200 - boxW) / 2;
  const y = 105 - boxH;

  return (
    <svg
      viewBox="0 0 200 120"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="100" cy="112" rx="70" ry="4" fill="rgba(0,0,0,0.08)" />

      <g>
        <rect x={x} y={y} width={boxW} height={boxH} rx="1" fill="#0a0a0a" />
        <path
          d={`M ${x + 6} ${y + boxH - 4} L ${x + boxW - 6} ${y + boxH - 4}`}
          stroke="#7cc142"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <rect x={x + 2} y={y + 1} width={boxW - 4} height="2" fill="#7cc142" opacity="0.9" />
        <rect x={x + 3} y={y + 3} width="1.5" height={boxH - 6} fill="rgba(255,255,255,0.06)" />
        <rect x={x + boxW - 4.5} y={y + 3} width="1.5" height={boxH - 6} fill="rgba(255,255,255,0.06)" />
        <text
          x={x + boxW / 2}
          y={y + boxH / 2 + 2.5}
          textAnchor="middle"
          fill="#7cc142"
          fontSize="7"
          fontWeight="800"
          fontFamily="Inter, system-ui, sans-serif"
          letterSpacing="0.5"
        >
          {size.yards} YD
        </text>
        <circle cx={x + 8} cy={y + boxH + 1.5} r="2.5" fill="#1f1f1f" />
        <circle cx={x + boxW - 8} cy={y + boxH + 1.5} r="2.5" fill="#1f1f1f" />
      </g>
    </svg>
  );
}
