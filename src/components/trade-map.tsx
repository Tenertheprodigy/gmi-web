"use client";
import { useState } from "react";
import { Globe2 } from "lucide-react";
const regions = [
  {
    name: "Europe",
    x: 520,
    y: 120,
    text: "Illustrating the potential for agricultural trade between Nigerian suppliers and European buyers, subject to market requirements.",
  },
  {
    name: "Middle East",
    x: 590,
    y: 195,
    text: "Illustrating potential sourcing and buyer connections across Middle Eastern markets, subject to commercial and regulatory assessment.",
  },
  {
    name: "Asia",
    x: 740,
    y: 180,
    text: "Illustrating potential import and export connections with Asian markets, including agricultural products, equipment and supplies.",
  },
  {
    name: "North America",
    x: 220,
    y: 155,
    text: "Illustrating potential overseas buyer relationships in North America, subject to product and destination requirements.",
  },
];
export function TradeMap() {
  const [active, setActive] = useState(0);
  return (
    <div className="trade-map">
      <svg
        viewBox="0 0 960 450"
        role="img"
        aria-label={`Illustrative trade route from Nigeria to ${regions[active].name}. No active trading corridor is claimed.`}
      >
        <defs>
          <pattern
            id="map-dots"
            x="0"
            y="0"
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.35" fill="#92a58c" opacity=".65" />
          </pattern>
        </defs>
        <g fill="url(#map-dots)">
          <path d="M74 92l40-31 73-21 47 10 35-14 48 26 19 31-43 16-22 48-40 28-21 42-38-14-18-40-46-17-22-43zM225 221l36 10 31 36 39 13 1 41-28 44-13 43-24-27-8-48-25-37-20-44zM360 44l45-18 32 13-9 39-36 24-27-25zM456 107l29-29 29 7 26-20 45 5 25 38-23 20-44-2-24 21-47-7zM461 163l56-14 42 29 26 45-13 49-27 31-17 46-25-9-14-59-24-25-26-53zM558 82l66-30 84 9 65-9 61 24 53 30-25 33-39 9-23 34-38 13-28 35-35-15-22 30-22-42-41-31-27 0-29-37zM719 252l26 8 24 20 37 10 19 19-16 8-35-14-35-5zM787 321l38-23 45 17 19 38-19 24-51-4-36-23zM900 375l12-10 7 23-14 14zM591 312l13-19 8 29-13 19z" />
        </g>
        {regions.map((region, i) => (
          <g key={region.name}>
            <path
              className={i === active ? "trade-route active" : "trade-route"}
              d={`M485 234 Q${(485 + region.x) / 2} ${Math.min(234, region.y) - 100} ${region.x} ${region.y}`}
              fill="none"
              stroke={i === active ? "#d4b77e" : "#81917a"}
              strokeWidth={i === active ? 2 : 1}
              strokeDasharray="5 7"
            />
            <circle
              cx={region.x}
              cy={region.y}
              r={i === active ? 5 : 3}
              fill={i === active ? "#e2c389" : "#a1b199"}
            />
          </g>
        ))}
        <circle cx="485" cy="234" r="17" fill="#c2a16b" opacity=".18" />
        <circle cx="485" cy="234" r="6" fill="#dfc18a" />
        <text
          x="466"
          y="266"
          fill="#f5f2e9"
          fontSize="15"
          fontFamily="sans-serif"
        >
          Nigeria
        </text>
      </svg>
      <div
        className="map-controls"
        role="group"
        aria-label="Explore illustrative trade regions"
      >
        {regions.map((r, i) => (
          <button
            key={r.name}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            {r.name}
          </button>
        ))}
      </div>
      <p className="map-description" aria-live="polite">
        {regions[active].text}
      </p>
      <p className="map-note">
        <Globe2 size={14} />
        Illustrative routes only. These do not represent confirmed active
        trading corridors.
      </p>
    </div>
  );
}
