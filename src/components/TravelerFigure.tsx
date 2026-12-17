import type { KeyboardEvent, ReactNode } from 'react';
import { prepPartLabels, type PrepPanelKey } from '../tripData';

interface InteractivePartProps {
  partKey: PrepPanelKey;
  activeKey: PrepPanelKey;
  onSelect: (key: PrepPanelKey) => void;
  className: string;
  children: ReactNode;
}

function InteractivePart({
  partKey,
  activeKey,
  onSelect,
  className,
  children,
}: InteractivePartProps) {
  const accessibleLabel = prepPartLabels[partKey];
  const active = activeKey === partKey;

  function handleKeyDown(event: KeyboardEvent<SVGGElement>) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(partKey);
    }
  }

  return (
    <g
      className={`fig-interactive ${className}${active ? ' is-active' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={accessibleLabel}
      aria-pressed={active}
      onClick={() => onSelect(partKey)}
      onKeyDown={handleKeyDown}
    >
      <title>{accessibleLabel}</title>
      {children}
    </g>
  );
}

function Pants() {
  return (
    <g>
      <rect x="69" y="184" width="19" height="54" rx="8" fill="#3f6f8a" />
      <rect x="92" y="184" width="19" height="54" rx="8" fill="#3f6f8a" />
      <rect x="68" y="227" width="21" height="9" rx="4" fill="#2f586f" />
      <rect x="91" y="227" width="21" height="9" rx="4" fill="#2f586f" />
      <rect x="73" y="204" width="11" height="9" rx="4" fill="#54859f" opacity=".8" />
      <rect x="96" y="204" width="11" height="9" rx="4" fill="#54859f" opacity=".8" />
    </g>
  );
}

function Shoes() {
  return (
    <>
      <g>
        <path
          d="M62 234 H90 V247 C90 253 86 256 79 256 H64 C58 256 55 252 55 247 L56 241 C56.5 237 59 234 62 234 Z"
          fill="#a47148"
          stroke="#6f4a2b"
          strokeWidth="2"
        />
        <path d="M53 247 H91 V252 C91 255 88 257 84 257 H61 C56 257 53 254 53 250 Z" fill="#5f4129" />
        <path d="M64 241 H79 M65 246 H77" stroke="#f7e6c4" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g>
        <path
          d="M118 234 H90 V247 C90 253 94 256 101 256 H116 C122 256 125 252 125 247 L124 241 C123.5 237 121 234 118 234 Z"
          fill="#a47148"
          stroke="#6f4a2b"
          strokeWidth="2"
        />
        <path d="M127 247 H89 V252 C89 255 92 257 96 257 H119 C124 257 127 254 127 250 Z" fill="#5f4129" />
        <path d="M101 241 H116 M103 246 H115" stroke="#f7e6c4" strokeWidth="2" strokeLinecap="round" />
      </g>
    </>
  );
}

function PufferCoat() {
  return (
    <>
      <path
        d="M66 116 C48 120 40 142 37 168 L35 184 C34 194 43 199 51 196 C58 193 59 187 60 181 L65 152 Z"
        fill="#238f84"
        stroke="#1f8277"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M114 116 C132 120 140 142 143 168 L145 184 C146 194 137 199 129 196 C122 193 121 187 120 181 L115 152 Z"
        fill="#238f84"
        stroke="#1f8277"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M36 178 L60 184 L58 193 L35 188 Z" fill="#f7cd67" stroke="#1f8277" strokeWidth="2" />
      <path d="M120 184 L144 178 L145 188 L122 193 Z" fill="#f7cd67" stroke="#1f8277" strokeWidth="2" />
      <circle cx="46" cy="197" r="9" fill="#ffe0b8" stroke="#e8bd8d" strokeWidth="2" />
      <circle cx="134" cy="197" r="9" fill="#ffe0b8" stroke="#e8bd8d" strokeWidth="2" />

      <path
        d="M62 116 Q90 104 118 116 L125 160 Q126 182 120 196 Q90 204 60 196 Q54 182 55 160 Z"
        fill="#2a9d8f"
        stroke="#1f8277"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M58 142 Q90 150 122 142 M58 161 Q90 169 122 161 M59 180 Q90 188 121 180"
        fill="none"
        stroke="#1f8277"
        strokeWidth="2.2"
        opacity=".55"
      />
      <path d="M90 118 V197" stroke="#f7cd67" strokeWidth="3" strokeDasharray="4 4" />
      <rect x="87" y="122" width="6" height="11" rx="3" fill="#f7cd67" stroke="#1f8277" strokeWidth="1.5" />
      <path
        d="M68 174 H81 V185 A3 3 0 0 1 78 188 H71 A3 3 0 0 1 68 185 Z"
        fill="#238f84"
        stroke="#1f8277"
        strokeWidth="2"
      />
      <path
        d="M99 174 H112 V185 A3 3 0 0 1 109 188 H102 A3 3 0 0 1 99 185 Z"
        fill="#238f84"
        stroke="#1f8277"
        strokeWidth="2"
      />
      <path
        d="M58 196 Q90 208 122 196 L120 203 Q90 213 60 203 Z"
        fill="#fdf1d6"
        stroke="#e6d2a8"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M60 114 C58 104 70 100 78 106 C82 98 98 98 102 106 C110 100 122 104 120 114 C124 122 114 128 104 124 C98 130 82 130 76 124 C66 128 56 122 60 114 Z"
        fill="#fdf1d6"
        stroke="#e6d2a8"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

    </>
  );
}

function Umbrella() {
  return (
    <g transform="translate(145.5 0) rotate(9 24 252)">
      <rect className="fig-hit" x="16" y="100" width="32" height="26" rx="10" fill="transparent" />
      <path className="fig-hit" d="M14 146 Q14 132 24 128 Q34 132 34 146 L30 240 H18 Z" fill="transparent" />
      <path
        d="M24 140 V116 Q24 105 33 105 Q42 105 42 114"
        fill="none"
        stroke="#8f6d47"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M17 146 Q17 138 24 134 Q31 138 31 146 L27 238 H21 Z"
        fill="#f7cd67"
        stroke="#c9773f"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M21 142 L21 232 M27 142 L27 232" stroke="#d9a441" strokeWidth="1.8" strokeLinecap="round" opacity=".85" />
      <path
        d="M18 184 Q24 188 30 184 L29.5 194 Q24 198 18.5 194 Z"
        fill="#e76f51"
        stroke="#b6502f"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M21 237 H27 L25.5 252 H22.5 Z" fill="#6b4226" />
    </g>
  );
}

function TechBackpack() {
  return (
    <>
      <path d="M66 120 Q84 154 110 184" fill="none" stroke="#8f5d36" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M66 120 Q84 154 110 184"
        fill="none"
        stroke="#f7cd67"
        strokeWidth="2"
        strokeDasharray="3 5"
        strokeLinecap="round"
      />
      <path d="M111 178 Q116 171 121 178" fill="none" stroke="#8f6d47" strokeWidth="3" strokeLinecap="round" />
      <rect x="102" y="176" width="28" height="24" rx="8" fill="#f7cd67" stroke="#8f6d47" strokeWidth="2.5" />
      <path d="M103 186 H129" stroke="#8f6d47" strokeWidth="2" />
      <path d="M117 180 L113 187 H116.5 L115 192 L119.5 185 H116 Z" fill="#8f5d36" />
      <rect className="fig-hit" x="96" y="168" width="40" height="38" rx="12" fill="transparent" />
    </>
  );
}

function HeadAndHat() {
  return (
    <>
      <circle cx="46" cy="86" r="9" fill="#ffe0b8" stroke="#e8bd8d" strokeWidth="2" />
      <circle cx="134" cy="86" r="9" fill="#ffe0b8" stroke="#e8bd8d" strokeWidth="2" />
      <ellipse cx="90" cy="82" rx="44" ry="40" fill="#ffe0b8" stroke="#e8bd8d" strokeWidth="2.5" />

      <path d="M48 70 C44 86 44 98 50 108 C56 104 58 94 58 82 Z" fill="#7a4a2c" />
      <path d="M132 70 C136 86 136 98 130 108 C124 104 122 94 122 82 Z" fill="#7a4a2c" />
      <path
        d="M56 70 Q68 58 84 64 Q90 58 96 64 Q112 58 124 70 L118 78 Q108 66 96 72 Q90 66 84 72 Q72 66 62 78 Z"
        fill="#7a4a2c"
      />

      <path d="M64 74 Q72 70 80 74" fill="none" stroke="#7a4a2c" strokeWidth="3" strokeLinecap="round" />
      <path d="M100 74 Q108 70 116 74" fill="none" stroke="#7a4a2c" strokeWidth="3" strokeLinecap="round" />

      <ellipse cx="72" cy="88" rx="7.5" ry="9.5" fill="#3b2a1f" />
      <circle cx="74.5" cy="84" r="2.8" fill="#fff" />
      <circle cx="69.5" cy="91" r="1.4" fill="#fff" opacity=".85" />
      <ellipse cx="108" cy="88" rx="7.5" ry="9.5" fill="#3b2a1f" />
      <circle cx="110.5" cy="84" r="2.8" fill="#fff" />
      <circle cx="105.5" cy="91" r="1.4" fill="#fff" opacity=".85" />

      <ellipse cx="59" cy="99" rx="8" ry="4.5" fill="#f7a59b" opacity=".75" />
      <ellipse cx="121" cy="99" rx="8" ry="4.5" fill="#f7a59b" opacity=".75" />
      <ellipse cx="90" cy="95" rx="1.6" ry="1.2" fill="#e8a87c" opacity=".8" />
      <path d="M84 100 Q90 106 96 100" fill="none" stroke="#8a4b2d" strokeWidth="2.6" strokeLinecap="round" />

      <g>
        <path
          d="M47 62 C47 30 66 14 90 14 C114 14 133 30 133 62 Q90 50 47 62 Z"
          fill="#f4a261"
          stroke="#c9773f"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M68 30 Q64 44 64 58 M90 16 V52 M112 30 Q116 44 116 58"
          fill="none"
          stroke="#e08c4c"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity=".75"
        />
        <path
          d="M45 58 Q90 44 135 58 L133 70 Q90 56 47 70 Z"
          fill="#f7b977"
          stroke="#c9773f"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="90" cy="12" r="10" fill="#fff1d0" stroke="#e6d2a8" strokeWidth="2.5" />
      </g>
    </>
  );
}

function Scarf() {
  return (
    <>
      <path
        d="M103 120 Q113 128 115 148 Q116 158 108 160 Q101 156 100 146 Q99 132 96 124 Z"
        fill="#e76f51"
        stroke="#b6502f"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M102 136 H113 M103 144 H114 M104 152 H112" stroke="#fdf1d6" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M62 104 Q90 118 118 104 Q122 116 112 124 Q90 134 68 124 Q58 116 62 104 Z"
        fill="#e76f51"
        stroke="#b6502f"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M72 112 V122 M82 116 V126 M92 117 V128 M102 116 V126 M112 111 V121"
        stroke="#b6502f"
        strokeWidth="1.8"
        opacity=".55"
        strokeLinecap="round"
      />
      <rect className="fig-hit" x="94" y="118" width="28" height="46" rx="8" fill="transparent" />
    </>
  );
}

function Suitcase() {
  return (
    <g transform="translate(-10 0)">
      <rect className="fig-hit" x="194" y="94" width="90" height="162" rx="18" fill="transparent" />
      <path d="M225 126 V108 M255 126 V108" stroke="#8f6d47" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="221" y="98" width="38" height="10" rx="5" fill="#a9865f" stroke="#8f6d47" strokeWidth="2" />

      <path d="M264 112 Q270 118 272 126" fill="none" stroke="#8f6d47" strokeWidth="2.5" strokeLinecap="round" />
      <g transform="rotate(-16 273 140)">
        <rect x="263" y="127" width="20" height="26" rx="4" fill="#fff9e8" stroke="#d9a441" strokeWidth="2" />
        <circle cx="273" cy="133" r="2.2" fill="#d9a441" />
        <path d="M268 142 H278 M268 147 H275" stroke="#d9a441" strokeWidth="2" strokeLinecap="round" />
      </g>

      <circle cx="214" cy="243" r="7.5" fill="#5f4129" />
      <circle cx="214" cy="243" r="3" fill="#a9865f" />
      <circle cx="266" cy="243" r="7.5" fill="#5f4129" />
      <circle cx="266" cy="243" r="3" fill="#a9865f" />

      <rect x="200" y="124" width="80" height="118" rx="15" fill="#62b3cc" stroke="#2f7088" strokeWidth="3" />
      <path d="M214 132 H266" stroke="#a7ddec" strokeWidth="4" strokeLinecap="round" opacity=".9" />
      <path d="M218 152 V232 M262 152 V232" stroke="#3d8fa9" strokeWidth="3" strokeLinecap="round" opacity=".7" />

      <circle cx="228" cy="168" r="11" fill="#fff1c9" stroke="#d9a441" strokeWidth="2" />
      <path
        d="M228 161.5 l2.2 4.7 5.2.6 -3.9 3.5 1.1 5.1 -4.6-2.6 -4.6 2.6 1.1-5.1 -3.9-3.5 5.2-.6 z"
        fill="#f4a261"
      />
      <path
        d="M256 200 C247 193 245 186 250 183 C254 181 256 184 256 184 C256 184 258 181 262 183 C267 186 265 193 256 200 Z"
        fill="#ff8f7a"
        stroke="#d96b55"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </g>
  );
}

interface TravelerFigureProps {
  activeKey: PrepPanelKey;
  onSelect: (key: PrepPanelKey) => void;
}

export default function TravelerFigure({ activeKey, onSelect }: TravelerFigureProps) {
  return (
    <svg
      className="traveler-figure"
      viewBox="0 0 280 280"
      role="group"
      aria-label="可点击的全身旅行角色与行李箱"
    >
      <ellipse cx="146" cy="258" rx="130" ry="14" fill="#d8efc2" stroke="#8fce7e" strokeWidth="3" />
      <ellipse cx="146" cy="257" rx="106" ry="8.5" fill="#4d985f" opacity=".14" />
      <ellipse cx="230" cy="250" rx="33" ry="5.5" fill="#4d985f" opacity=".22" />
      <ellipse cx="170" cy="252" rx="12" ry="3.2" fill="#4d985f" opacity=".22" />

      <g className="traveler-bob">
        <path
          className="fig-decor"
          d="M44 88 C40 50 60 26 90 26 C120 26 140 50 136 88 C136 106 128 120 116 122 L64 122 C52 120 44 106 44 88 Z"
          fill="#7a4a2c"
        />

        <InteractivePart partKey="bottom" activeKey={activeKey} onSelect={onSelect} className="fig-bottom">
          <Pants />
        </InteractivePart>

        <InteractivePart partKey="shoes" activeKey={activeKey} onSelect={onSelect} className="fig-shoes">
          <Shoes />
        </InteractivePart>

        <InteractivePart partKey="top" activeKey={activeKey} onSelect={onSelect} className="fig-top">
          <PufferCoat />
        </InteractivePart>

        <InteractivePart partKey="backpack" activeKey={activeKey} onSelect={onSelect} className="fig-backpack">
          <TechBackpack />
        </InteractivePart>

        <InteractivePart partKey="head" activeKey={activeKey} onSelect={onSelect} className="fig-head">
          <HeadAndHat />
        </InteractivePart>

        <InteractivePart partKey="scarf" activeKey={activeKey} onSelect={onSelect} className="fig-scarf">
          <Scarf />
        </InteractivePart>
      </g>

      <InteractivePart partKey="luggage" activeKey={activeKey} onSelect={onSelect} className="fig-suitcase">
        <Suitcase />
      </InteractivePart>

      <InteractivePart
        partKey="umbrella"
        activeKey={activeKey}
        onSelect={onSelect}
        className="fig-umbrella"
      >
        <Umbrella />
      </InteractivePart>
    </svg>
  );
}
