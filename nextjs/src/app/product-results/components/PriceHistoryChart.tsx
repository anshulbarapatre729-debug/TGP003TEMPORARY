'use client';

import React, { useRef } from 'react';
import { ProductData } from '../data/mockProductData';

type PriceHistory = ProductData['priceHistory'];

export default function PriceHistoryChart({
  priceHistory,
  isTracked,
}: {
  priceHistory?: PriceHistory;
  isTracked: boolean;
}) {
  if (!priceHistory || priceHistory.length < 2) return null;

  const WIDTH = 600;
  const HEIGHT = 160;
  const PADDING = { top: 16, right: 16, bottom: 32, left: 48 };
  const innerW = WIDTH - PADDING.left - PADDING.right;
  const innerH = HEIGHT - PADDING.top - PADDING.bottom;

  const allPrices = priceHistory.flatMap((d) => [d.shopNow, d.megaMart]);
  const minP = Math.min(...allPrices) * 0.97;
  const maxP = Math.max(...allPrices) * 1.02;

  const xScale = (i: number) => PADDING.left + (i / (priceHistory.length - 1)) * innerW;
  const yScale = (v: number) =>
    PADDING.top + innerH - ((v - minP) / (maxP - minP)) * innerH;

  const shopNowPoints = priceHistory.map((d, i) => `${xScale(i)},${yScale(d.shopNow)}`).join(' ');
  const megaMartPoints = priceHistory.map((d, i) => `${xScale(i)},${yScale(d.megaMart)}`).join(' ');

  const firstX = xScale(0);
  const lastX = xScale(priceHistory.length - 1);

  const buildFill = (points: string[], bottom: number) => {
    const pts = points.map((p, i) => {
      const x = xScale(i);
      const y = yScale(priceHistory[i].shopNow);
      return `${x},${y}`;
    });
    const first = pts[0].split(',');
    const last = pts[pts.length - 1].split(',');
    return `M${pts.join(' L')} L${last[0]},${bottom} L${first[0]},${bottom} Z`;
  };

  const bottomY = PADDING.top + innerH;

  const shopNowFill = buildFill(
    priceHistory.map((d, i) => `${xScale(i)},${yScale(d.shopNow)}`),
    bottomY
  );
  const megaMartFill = buildFill(
    priceHistory.map((d, i) => `${xScale(i)},${yScale(d.megaMart)}`),
    bottomY
  );

  const megaMartLinePath = priceHistory
    .map((d, i) => `${i === 0 ? 'M' : 'L'}${xScale(i)},${yScale(d.megaMart)}`)
    .join(' ');
  const shopNowLinePath = priceHistory
    .map((d, i) => `${i === 0 ? 'M' : 'L'}${xScale(i)},${yScale(d.shopNow)}`)
    .join(' ');

  return (
    <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f1f5f9', margin: 0 }}>
          Price History
        </h3>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
            <div style={{ width: '24px', height: '2px', background: '#818cf8', borderRadius: '1px' }} />
            <span style={{ fontSize: '0.6875rem', color: '#64748b' }}>ShopNow</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
            <div style={{ width: '24px', height: '2px', background: '#34d399', borderRadius: '1px' }} />
            <span style={{ fontSize: '0.6875rem', color: '#64748b' }}>MegaMart</span>
          </div>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          style={{ width: '100%', minWidth: '320px', display: 'block' }}
        >
          <defs>
            <linearGradient id="shopFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="megaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = PADDING.top + innerH * t;
            const price = maxP - (maxP - minP) * t;
            return (
              <g key={t}>
                <line
                  x1={PADDING.left}
                  y1={y}
                  x2={PADDING.left + innerW}
                  y2={y}
                  stroke="rgba(51,65,85,0.4)"
                  strokeWidth="1"
                  strokeDasharray={t === 0 ? '0' : '4,4'}
                />
                <text
                  x={PADDING.left - 6}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="9"
                  fill="#475569"
                >
                  ₹{Math.round(price).toLocaleString('en-IN')}
                </text>
              </g>
            );
          })}

          {/* X axis labels */}
          {priceHistory.map((d, i) => (
            <text
              key={i}
              x={xScale(i)}
              y={HEIGHT - 6}
              textAnchor="middle"
              fontSize="9"
              fill="#475569"
            >
              {d.date}
            </text>
          ))}

          {/* Fill areas */}
          <path d={shopNowFill} fill="url(#shopFill)" />
          <path d={megaMartFill} fill="url(#megaFill)" />

          {/* Lines */}
          <path d={shopNowLinePath} stroke="#818cf8" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={megaMartLinePath} stroke="#34d399" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />

          {/* End-point dots */}
          <circle cx={xScale(priceHistory.length - 1)} cy={yScale(priceHistory.at(-1)!.shopNow)} r="4" fill="#818cf8" />
          <circle cx={xScale(priceHistory.length - 1)} cy={yScale(priceHistory.at(-1)!.megaMart)} r="4" fill="#34d399" />
        </svg>
      </div>

      {isTracked && (
        <p style={{ fontSize: '0.75rem', color: '#34d399', marginTop: '0.75rem', textAlign: 'center' }}>
          ✓ You'll get an alert when the price drops further
        </p>
      )}
    </div>
  );
}
