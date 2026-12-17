import type { ReactNode } from 'react';

export function HeroScene() {
  return (
    <svg className="hero-scene" viewBox="0 0 600 420" role="img" aria-labelledby="hero-scene-title">
      <title id="hero-scene-title">海边小岛插画：小房子、绿树、鲸鱼和暖洋洋的太阳</title>

      <g className="scene-sun">
        <g className="scene-sun-rays">
          <path d="M482 20v14M482 130v14M420 82h14M530 82h14M438 38l10 10M526 116l10 10M526 38l-10 10M438 116l-10 10" />
        </g>
        <circle cx="482" cy="82" r="38" />
      </g>

      <g className="scene-cloud scene-cloud-one">
        <ellipse cx="142" cy="92" rx="46" ry="20" />
        <circle cx="122" cy="82" r="22" />
        <circle cx="154" cy="76" r="27" />
        <circle cx="176" cy="90" r="18" />
      </g>
      <g className="scene-cloud scene-cloud-two">
        <ellipse cx="354" cy="58" rx="34" ry="15" />
        <circle cx="342" cy="50" r="16" />
        <circle cx="364" cy="46" r="20" />
      </g>

      <g className="scene-birds">
        <path d="M214 126q10-10 20 0q10-10 20 0" />
        <path d="M402 140q7-7 14 0q7-7 14 0" />
      </g>

      <path className="scene-hill-back" d="M0 270C82 212 184 204 276 238C364 270 436 298 474 338V420H0Z" />
      <path className="scene-sea" d="M0 286C112 264 190 288 288 276C392 262 470 276 600 254V420H0Z" />
      <g className="scene-wave-lines">
        <path d="M20 308q24-10 48 0t48 0" />
        <path d="M250 300q20-8 40 0t40 0" />
        <path d="M420 292q24-10 48 0t48 0" />
        <path d="M418 354q20-8 40 0t40 0" />
        <path d="M20 372q20-8 40 0t40 0" />
      </g>

      <g className="scene-island-back">
        <path d="M0 334C62 284 142 264 222 270C290 276 354 304 398 350C410 362 420 386 424 420H0Z" />
      </g>
      <g className="scene-island-front">
        <path d="M24 420C46 370 110 340 188 338C272 336 352 356 408 392C420 400 430 412 438 420Z" />
      </g>

      <g className="scene-tree scene-tree-left">
        <rect x="105" y="256" width="14" height="48" rx="7" />
        <circle cx="112" cy="242" r="36" />
        <circle cx="84" cy="258" r="25" />
        <circle cx="138" cy="258" r="25" />
        <circle cx="102" cy="228" r="10" className="scene-tree-light" />
      </g>
      <g className="scene-tree scene-tree-right">
        <rect x="378" y="282" width="13" height="44" rx="6" />
        <circle cx="384" cy="270" r="32" />
        <circle cx="358" cy="282" r="23" />
        <circle cx="409" cy="284" r="23" />
        <circle cx="374" cy="258" r="9" className="scene-tree-light" />
      </g>

      <g className="scene-house">
        <rect x="260" y="168" width="18" height="38" rx="6" className="scene-chimney" />
        <rect x="198" y="212" width="100" height="78" rx="14" className="scene-house-wall" />
        <path d="M178 224C210 182 246 162 286 162C316 166 334 190 346 224C349 231 344 238 336 238H190C181 238 175 231 178 224Z" className="scene-house-roof" />
        <path d="M232 290V252C232 234 248 222 264 222C280 222 296 234 296 252V290Z" className="scene-house-door" />
        <circle cx="285" cy="258" r="3.5" className="scene-house-knob" />
        <rect x="208" y="230" width="28" height="28" rx="9" className="scene-house-window" />
        <path d="M222 230v28M208 244h28" className="scene-window-frame" />
        <rect x="304" y="250" width="22" height="22" rx="8" className="scene-house-window" />
      </g>

      <path className="scene-path" d="M264 290C252 326 284 346 322 366C358 385 378 404 388 420H448C432 388 396 358 344 334C314 320 300 306 296 290Z" />

      <g className="scene-flowers">
        <circle cx="142" cy="344" r="5" />
        <circle cx="158" cy="360" r="4" />
        <circle cx="118" cy="360" r="4" />
        <circle cx="352" cy="338" r="5" />
        <circle cx="372" cy="352" r="4" />
        <circle cx="182" cy="378" r="4" />
      </g>
      <g className="scene-sign">
        <rect x="48" y="342" width="9" height="56" rx="4" />
        <g transform="rotate(-4 88 336)">
          <rect x="26" y="312" width="126" height="46" rx="12" />
          <text x="89" y="342" textAnchor="middle">
            慢慢玩
          </text>
        </g>
      </g>

      <g className="scene-whale">
        <path d="M498 286q-7-16 4-24M498 286q9-14 4-27M498 286q1-18 16-22" className="scene-spout" />
        <circle cx="506" cy="258" r="3" className="scene-drop" />
        <circle cx="486" cy="266" r="2.5" className="scene-drop" />
        <ellipse cx="520" cy="328" rx="48" ry="26" className="scene-whale-body" />
        <path d="M558 318C566 302 578 298 596 294C584 308 584 322 595 338C578 334 566 334 552 336Z" className="scene-whale-tail" />
        <path d="M478 340C500 354 540 354 560 338C542 344 510 348 486 338Z" className="scene-whale-belly" />
        <path d="M512 344q12 16 28 12q-10-13-26-18Z" className="scene-whale-fin" />
        <circle cx="492" cy="320" r="7" className="scene-whale-eye" />
        <circle cx="494" cy="319" r="3" className="scene-whale-pupil" />
        <path d="M478 332q8 8 18 3" className="scene-whale-smile" />
        <circle cx="470" cy="348" r="5" className="scene-bubble" />
        <circle cx="456" cy="336" r="3" className="scene-bubble" />
      </g>
    </svg>
  );
}

function MapTree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="map-tree">
      <rect x="-3" y="-2" width="6" height="16" rx="3" />
      <circle cx="0" cy="-8" r="12" />
    </g>
  );
}

function MapStar({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y - 10}l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z`}
      className="map-star"
    />
  );
}

export function ParkRouteMap() {
  return (
    <svg className="trip-map" viewBox="0 0 600 424" role="img" aria-labelledby="park-map-title park-map-desc">
      <title id="park-map-title">海洋王国一日动线示意图</title>
      <desc id="park-map-desc">
        从入口出发，依次经过海豚湾、雨林飞翔、鲸鲨馆、极地探险、缤纷世界、海象山，最后回到横琴湖边看烟花。
      </desc>
      <defs>
        <marker id="park-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0 0L6 3L0 6Z" className="map-arrow" />
        </marker>
      </defs>

      <rect width="600" height="424" rx="24" className="map-bg" />
      <path d="M0 300C88 256 156 278 224 354C264 400 310 414 378 424H0Z" className="map-meadow" />
      <path d="M600 314C548 284 500 292 464 340C440 372 406 408 360 424H600Z" className="map-meadow-alt" />

      <ellipse cx="300" cy="214" rx="116" ry="78" className="map-lake" />
      <ellipse cx="300" cy="214" rx="98" ry="62" className="map-lake-ring" />
      <path d="M242 206q12-8 24 0t24 0M324 232q10-6 20 0t20 0M272 244q8-5 16 0t16 0" className="map-ripple" />
      <text x="300" y="202" textAnchor="middle" className="map-lake-title">
        横琴海
      </text>
      <text x="300" y="222" textAnchor="middle" className="map-lake-sub">
        19:15 夜巡游 · 20:00 烟花
      </text>

      <g className="map-route">
        <path d="M300 354C242 350 184 334 148 300" markerEnd="url(#park-arrow)" />
        <path d="M128 272C110 230 112 182 128 158" markerEnd="url(#park-arrow)" />
        <path d="M142 132C182 92 234 74 280 72" markerEnd="url(#park-arrow)" />
        <path d="M324 72C374 76 428 100 462 142" markerEnd="url(#park-arrow)" />
        <path d="M484 170C492 208 492 234 486 252" markerEnd="url(#park-arrow)" />
        <path d="M478 282C470 314 456 332 444 334" markerEnd="url(#park-arrow)" />
        <path d="M424 330C398 306 386 276 382 250" markerEnd="url(#park-arrow)" />
      </g>

      <g className="map-stop">
        <circle cx="300" cy="354" r="18" />
        <text x="300" y="360" textAnchor="middle">1</text>
      </g>
      <text x="300" y="398" textAnchor="middle" className="map-label map-label-strong">
        入口 · 检票
      </text>
      <text x="300" y="414" textAnchor="middle" className="map-label map-label-small">
        海洋大街先直走，别停留
      </text>

      <g className="map-stop">
        <circle cx="128" cy="286" r="18" />
        <text x="128" y="292" textAnchor="middle">2</text>
      </g>
      <text x="104" y="324" textAnchor="middle" className="map-label map-label-strong">
        海豚湾
      </text>
      <text x="104" y="340" textAnchor="middle" className="map-label map-label-small">
        海豚剧场
      </text>

      <g className="map-stop">
        <circle cx="128" cy="146" r="18" />
        <text x="128" y="152" textAnchor="middle">3</text>
      </g>
      <text x="120" y="110" textAnchor="middle" className="map-label map-label-strong">
        雨林飞翔
      </text>
      <text x="120" y="124" textAnchor="middle" className="map-label map-label-small">
        过山车 · 升降塔
      </text>

      <g className="map-stop map-stop-star">
        <circle cx="300" cy="72" r="22" />
        <text x="300" y="79" textAnchor="middle">4</text>
      </g>
      <MapStar x={356} y={50} />
      <MapStar x={366} y={68} />
      <text x="300" y="26" textAnchor="middle" className="map-label map-label-strong">
        鲸鲨馆 · 海洋奇观
      </text>
      <text x="300" y="42" textAnchor="middle" className="map-label map-label-small">
        10:00 开园第一站 · 全室内
      </text>

      <g className="map-stop">
        <circle cx="484" cy="146" r="18" />
        <text x="484" y="152" textAnchor="middle">5</text>
      </g>
      <text x="484" y="108" textAnchor="middle" className="map-label map-label-strong">
        极地探险
      </text>
      <text x="484" y="122" textAnchor="middle" className="map-label map-label-small">
        企鹅 · 北极熊
      </text>

      <g className="map-stop">
        <circle cx="486" cy="268" r="18" />
        <text x="486" y="274" textAnchor="middle">6</text>
      </g>
      <text x="492" y="304" textAnchor="middle" className="map-label map-label-strong">
        缤纷世界
      </text>
      <text x="492" y="318" textAnchor="middle" className="map-label map-label-small">
        5D 城堡影院
      </text>

      <g className="map-stop">
        <circle cx="444" cy="342" r="18" />
        <text x="444" y="348" textAnchor="middle">7</text>
      </g>
      <text x="514" y="380" textAnchor="middle" className="map-label map-label-strong">
        海象山 · 海狮剧场
      </text>

      <g className="map-wc">
        <circle cx="346" cy="326" r="13" />
        <text x="346" y="330" textAnchor="middle">WC</text>
        <circle cx="72" cy="294" r="13" />
        <text x="72" y="298" textAnchor="middle">WC</text>
        <circle cx="534" cy="188" r="13" />
        <text x="534" y="192" textAnchor="middle">WC</text>
      </g>

      <g className="map-food">
        <circle cx="370" cy="116" r="15" />
        <path d="M363 116h14M366 111v10M374 111v10" />
      </g>

      <MapTree x={48} y={384} scale={1.2} />
      <MapTree x={80} y={408} scale={0.9} />
      <MapTree x={208} y={398} scale={0.9} />
      <MapTree x={552} y={414} scale={1} />
      <MapTree x={40} y={72} scale={1} />
    </svg>
  );
}

function AreaNode({
  x,
  y,
  title,
  sub,
  tone = 'plain',
}: {
  x: number;
  y: number;
  title: string;
  sub?: string;
  tone?: 'home' | 'highlight' | 'plain';
}) {
  const subWidth = sub ? sub.length * 8 + 30 : 0;
  const width = Math.max(108, title.length * 15 + 30, subWidth);
  return (
    <g transform={`translate(${x - width / 2} ${y - 24})`}>
      <rect width={width} height={sub ? 50 : 38} rx="14" className={`map-node map-node-${tone}`} />
      <text x={width / 2} y={sub ? 21 : 25} textAnchor="middle" className="map-node-title">
        {title}
      </text>
      {sub && (
        <text x={width / 2} y={38} textAnchor="middle" className="map-node-sub">
          {sub}
        </text>
      )}
    </g>
  );
}

function RouteCallout({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle" className="map-distance">
      {children}
    </text>
  );
}

export function AreaRouteMap() {
  return (
    <svg className="trip-map" viewBox="0 0 600 444" role="img" aria-labelledby="area-map-title area-map-desc">
      <title id="area-map-title">横琴片区打车距离示意图</title>
      <desc id="area-map-desc">
        以小满公寓为中心：海洋王国 3.8 公里，励骏庞都 1.9 公里，芒洲湿地约 7.5 公里，珠海站约 10 公里。
      </desc>
      <defs>
        <marker id="area-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0 0L6 3L0 6Z" className="map-arrow" />
        </marker>
        <marker id="area-arrow-soft" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0 0L6 3L0 6Z" className="map-arrow-soft" />
        </marker>
      </defs>

      <rect width="600" height="444" rx="24" className="map-bg" />
      <path d="M0 0H600V50C500 66 420 44 330 54C232 64 120 92 0 62Z" className="map-water-band" />
      <path d="M0 372C120 342 246 382 362 360C462 342 538 354 600 336V444H0Z" className="map-meadow-alt" />

      <g className="map-roads">
        <path d="M0 260C140 252 240 244 360 218C456 198 528 184 600 190" />
        <path d="M300 444V0" />
        <path d="M122 86V444" />
        <path d="M0 376H600" />
      </g>
      <g className="map-road-labels">
        <text x="48" y="250">环岛东路</text>
        <text x="310" y="160" transform="rotate(90 310 160)">
          环岛东路
        </text>
        <text x="156" y="422">长隆大道</text>
      </g>

      <g className="map-area-routes">
        <path d="M274 274C258 300 244 318 234 334" markerEnd="url(#area-arrow)" />
        <path d="M356 246C392 252 426 264 446 274" markerEnd="url(#area-arrow)" />
        <path d="M268 226C218 216 160 198 128 172" markerEnd="url(#area-arrow)" />
        <path d="M340 206C356 164 354 122 350 92" className="map-route-soft" markerEnd="url(#area-arrow-soft)" />
        <path d="M382 226C434 210 478 178 506 158" className="map-route-soft" markerEnd="url(#area-arrow-soft)" />
      </g>

      <AreaNode x={300} y={244} title="小满公寓" sub="彩虹路 2 号 · 中央汇对面" tone="home" />
      <AreaNode x={132} y={106} title="芒洲湿地" sub="免费 · 8:30–17:30" tone="plain" />
      <AreaNode x={474} y={142} title="横琴口岸" sub="2.1km" tone="plain" />
      <AreaNode x={474} y={286} title="励骏庞都广场" sub="1.9km · 打车 5 分钟" tone="plain" />
      <AreaNode x={158} y={366} title="长隆海洋王国" sub="3.8km · 打车约 10 分钟" tone="highlight" />

      <g className="map-top-station">
        <rect x="394" y="14" width="184" height="46" rx="14" />
        <text x="486" y="34" textAnchor="middle" className="map-node-title">
          珠海站
        </text>
        <text x="486" y="50" textAnchor="middle" className="map-node-sub">
          10km · 25 分钟 · ¥35–45
        </text>
      </g>

      <RouteCallout x={120} y={238}>约 7.5km · 15 分钟</RouteCallout>
      <RouteCallout x={338} y={112}>10km · 25 分钟</RouteCallout>
      <RouteCallout x={408} y={226}>1.9km</RouteCallout>
      <RouteCallout x={138} y={320}>3.8km · 10 分钟 · ¥15–20</RouteCallout>

      <g className="map-warning">
        <rect x="330" y="382" width="252" height="50" rx="14" />
        <text x="346" y="404" className="map-warning-title">
          别走路去海洋王国
        </text>
        <text x="346" y="422" className="map-warning-sub">
          3.8km 绕主干道，打车 10 分钟到门口
        </text>
      </g>

      <MapTree x={42} y={364} scale={1.1} />
      <MapTree x={72} y={404} scale={0.9} />
      <MapTree x={584} y={360} scale={0.8} />
      <MapTree x={436} y={72} scale={0.8} />
    </svg>
  );
}
