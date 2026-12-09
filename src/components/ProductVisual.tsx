import React, { useState } from 'react';
import { BlueprintKind, ProductCategory } from '../types/store';

interface ProductVisualProps {
  name: string;
  category: ProductCategory;
  image?: string;
  blueprintKind?: BlueprintKind;
  accentHex?: string;
  className?: string;
}

function BlueprintSvg({
  kind,
  accentHex = '#6E5A47',
}: {
  kind: BlueprintKind;
  accentHex?: string;
}) {
  switch (kind) {
    case 'wicker-swing':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <line x1="56" y1="212" x2="264" y2="212" stroke="#C5BEB2" strokeWidth="1.5" />
          <path
            d="M110 212 C110 205, 195 205, 200 212 M162 210 L162 46 Q162 28 140 34 L128 40"
            fill="none"
            stroke="#2B2623"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <line x1="132" y1="40" x2="132" y2="72" stroke="#7A7066" strokeWidth="2" />
          <ellipse
            cx="136"
            cy="128"
            rx="46"
            ry="56"
            fill="#E7E0D4"
            stroke={accentHex}
            strokeWidth="3"
          />
          <path
            d="M104 102 Q136 112 168 102 M96 126 Q136 138 176 126 M104 150 Q136 162 168 150"
            fill="none"
            stroke={accentHex}
            strokeWidth="1.5"
            opacity="0.7"
          />
          <path
            d="M102 146 Q136 132 170 146 Q165 170 136 172 Q107 170 102 146 Z"
            fill="#FAF8F4"
            stroke="#CFC7B8"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'centre-parasol':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <line x1="48" y1="208" x2="272" y2="208" stroke="#C5BEB2" strokeWidth="1.5" />
          <rect x="132" y="196" width="56" height="12" rx="2" fill="#3D3834" />
          <line x1="160" y1="54" x2="160" y2="198" stroke="#7C5E3E" strokeWidth="4" />
          <path
            d="M52 106 L160 66 L268 106 Q160 118 52 106 Z"
            fill={accentHex}
            fillOpacity="0.88"
            stroke="#2D2824"
            strokeWidth="2"
          />
          <path
            d="M104 68 L160 44 L216 68 Q160 76 104 68 Z"
            fill="#EBE5D8"
            stroke="#2D2824"
            strokeWidth="2"
          />
          <line x1="160" y1="66" x2="112" y2="108" stroke="#2D2824" strokeWidth="1.2" opacity="0.4" />
          <line x1="160" y1="66" x2="208" y2="108" stroke="#2D2824" strokeWidth="1.2" opacity="0.4" />
        </svg>
      );
    case 'rope-bar-set':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <line x1="40" y1="206" x2="280" y2="206" stroke="#C5BEB2" strokeWidth="1.5" />
          <rect x="86" y="88" width="148" height="10" rx="2" fill="#8C6743" stroke="#2B2623" strokeWidth="1.5" />
          <line x1="100" y1="98" x2="100" y2="206" stroke="#2B2623" strokeWidth="3.5" />
          <line x1="220" y1="98" x2="220" y2="206" stroke="#2B2623" strokeWidth="3.5" />
          <line x1="100" y1="180" x2="220" y2="180" stroke="#857E74" strokeWidth="2" />
          {[68, 252].map((cx) => (
            <g key={cx}>
              <rect x={cx - 18} y="128" width="36" height="8" rx="3" fill={accentHex} />
              <path
                d={`M${cx - 16} 128 L${cx - 16} 96 Q${cx} 88 ${cx + 16} 96 L${cx + 16} 128`}
                fill="none"
                stroke={accentHex}
                strokeWidth="2.5"
              />
              <line x1={cx - 13} y1="136" x2={cx - 16} y2="206" stroke="#2B2623" strokeWidth="2.5" />
              <line x1={cx + 13} y1="136" x2={cx + 16} y2="206" stroke="#2B2623" strokeWidth="2.5" />
              <line x1={cx - 14} y1="184" x2={cx + 14} y2="184" stroke="#7A7268" strokeWidth="1.5" />
            </g>
          ))}
        </svg>
      );
    case 'cast-bistro':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <line x1="44" y1="208" x2="276" y2="208" stroke="#C5BEB2" strokeWidth="1.5" />
          <ellipse cx="160" cy="118" rx="54" ry="12" fill="none" stroke={accentHex} strokeWidth="3" />
          <line x1="126" y1="126" x2="132" y2="208" stroke={accentHex} strokeWidth="2.5" />
          <line x1="194" y1="126" x2="188" y2="208" stroke={accentHex} strokeWidth="2.5" />
          <circle cx="160" cy="166" r="14" fill="none" stroke={accentHex} strokeWidth="1.8" />
          {[78, 242].map((cx) => (
            <g key={cx}>
              <path
                d={`M${cx - 20} 142 C${cx - 22} 96, ${cx + 22} 96, ${cx + 20} 142 Z`}
                fill="#EAE4D8"
                stroke={accentHex}
                strokeWidth="2.2"
              />
              <line x1={cx - 18} y1="142" x2={cx - 20} y2="208" stroke={accentHex} strokeWidth="2.5" />
              <line x1={cx + 18} y1="142" x2={cx + 20} y2="208" stroke={accentHex} strokeWidth="2.5" />
            </g>
          ))}
        </svg>
      );
    case 'wicker-dining':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <line x1="36" y1="206" x2="284" y2="206" stroke="#C5BEB2" strokeWidth="1.5" />
          <rect x="74" y="114" width="172" height="12" rx="2" fill="#DCE5E4" stroke={accentHex} strokeWidth="2" />
          <rect x="86" y="126" width="148" height="14" fill={accentHex} fillOpacity="0.22" stroke={accentHex} strokeWidth="1.8" />
          <line x1="94" y1="140" x2="94" y2="206" stroke={accentHex} strokeWidth="3.5" />
          <line x1="226" y1="140" x2="226" y2="206" stroke={accentHex} strokeWidth="3.5" />
          {[62, 258].map((cx) => (
            <g key={cx}>
              <rect x={cx - 18} y="140" width="36" height="22" rx="3" fill={accentHex} fillOpacity="0.3" stroke={accentHex} strokeWidth="2" />
              <path d={`M${cx - 18} 140 L${cx - 18} 96 L${cx + 18} 96 L${cx + 18} 140`} fill="none" stroke={accentHex} strokeWidth="2.2" />
              <line x1={cx - 15} y1="162" x2={cx - 15} y2="206" stroke={accentHex} strokeWidth="2.5" />
              <line x1={cx + 15} y1="162" x2={cx + 15} y2="206" stroke={accentHex} strokeWidth="2.5" />
            </g>
          ))}
        </svg>
      );
    case 'occasional-chair':
    default:
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <line x1="48" y1="206" x2="272" y2="206" stroke="#C5BEB2" strokeWidth="1.5" />
          <path
            d="M96 92 Q160 76 224 92 L214 148 L106 148 Z"
            fill="#E7E2D8"
            stroke={accentHex}
            strokeWidth="2.8"
          />
          {[118, 134, 150, 166, 182, 198].map((x) => (
            <line key={x} x1={x} y1="87" x2={x} y2="148" stroke={accentHex} strokeWidth="1.3" opacity="0.6" />
          ))}
          <rect x="108" y="132" width="104" height="18" rx="4" fill="#FAF8F4" stroke="#CFC7B8" strokeWidth="1.5" />
          <line x1="112" y1="150" x2="104" y2="206" stroke="#222120" strokeWidth="3" />
          <line x1="208" y1="150" x2="216" y2="206" stroke="#222120" strokeWidth="3" />
        </svg>
      );
  }
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  name,
  category,
  image,
  blueprintKind,
  accentHex,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <div className={`relative w-full h-full bg-[#EEF2F7] overflow-hidden ${className}`}>
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full bg-[#EEF2F7] flex flex-col items-center justify-center p-4 overflow-hidden ${className}`}
    >
      <div className="w-full h-full max-w-[280px] max-h-[210px] flex items-center justify-center">
        <BlueprintSvg kind={blueprintKind || 'occasional-chair'} accentHex={accentHex} />
      </div>
      <span className="font-mono text-[10px] tracking-wider uppercase text-[#6A7B91] mt-1">
        {category} · Specification Elevation
      </span>
    </div>
  );
};
