import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { countries } from '@/data/countries';

const COUNTRY_EMOJIS: Record<string, string> = {
  japan: '🇯🇵',
  egypt: '🇪🇬',
  france: '🇫🇷',
  russia: '🇷🇺',
  usa: '🇺🇸',
  australia: '🇦🇺',
  brazil: '🇧🇷',
};

// Country label positions (x, y) derived from mapCenter using equirectangular projection
const COUNTRY_LABELS: Record<string, { x: number; y: number; name: string }> = {
  japan: { x: 883, y: 142, name: '日本' },
  egypt: { x: 583, y: 175, name: '埃及' },
  france: { x: 506, y: 119, name: '法国' },
  russia: { x: 750, y: 83, name: '俄罗斯' },
  usa: { x: 228, y: 142, name: '美国' },
  australia: { x: 872, y: 319, name: '澳大利亚' },
  brazil: { x: 356, y: 289, name: '巴西' },
};

// More detailed continent outlines in viewBox 0 0 1000 500 (equirectangular projection)
// x = (lon + 180) * 1000 / 360, y = (90 - lat) * 500 / 180
const continentPaths = [
  // North America (including Central America)
  'M33,67 L42,61 L64,53 L108,58 L139,58 L181,50 L222,47 L250,50 L256,61 L250,69 L256,75 L261,92 L272,94 L281,94 L283,78 L297,83 L322,89 L339,100 L347,117 L333,125 L314,125 L306,133 L294,136 L289,144 L283,153 L275,164 L278,175 L272,181 L269,172 L261,167 L250,169 L236,169 L231,178 L225,189 L231,197 L242,194 L253,192 L258,192 L253,200 L256,208 L264,217 L269,225 L281,228 L272,228 L261,219 L250,211 L244,211 L231,206 L222,203 L214,197 L206,189 L194,186 L181,172 L175,161 L172,156 L161,144 L156,131 L153,117 L147,108 L139,100 L125,89 L108,86 L89,83 L69,89 L50,97 L33,100 L33,83 Z',
  // South America
  'M297,217 L306,217 L319,219 L333,222 L347,228 L356,233 L361,250 L375,256 L389,261 L403,264 L403,272 L397,281 L394,286 L389,297 L381,314 L369,325 L358,336 L353,342 L344,353 L339,361 L328,375 L319,383 L311,394 L303,397 L297,389 L292,375 L297,361 L303,333 L300,317 L297,306 L292,292 L283,278 L275,264 L278,250 L283,239 L289,228 Z',
  // Europe
  'M475,147 L483,150 L489,144 L494,139 L500,133 L506,131 L514,128 L522,128 L531,128 L536,133 L539,139 L544,144 L550,144 L558,144 L567,144 L575,139 L578,136 L578,128 L583,122 L589,119 L586,111 L583,106 L578,100 L575,94 L572,89 L578,78 L578,72 L569,58 L569,53 L558,56 L547,58 L536,64 L525,69 L514,78 L511,83 L514,89 L519,94 L522,97 L517,100 L514,106 L508,108 L506,114 L500,117 L494,119 L489,117 L486,122 L486,128 L489,133 Z',
  // Africa
  'M464,153 L472,150 L483,150 L500,147 L517,147 L533,150 L544,153 L558,158 L569,161 L583,164 L589,164 L597,164 L600,172 L603,183 L608,197 L614,206 L625,214 L639,219 L642,222 L636,233 L628,244 L617,261 L611,278 L603,297 L597,311 L589,331 L578,344 L567,347 L558,347 L550,344 L544,339 L539,325 L533,311 L533,297 L533,283 L528,272 L525,261 L514,247 L508,239 L500,236 L497,236 L489,233 L478,228 L469,225 L464,222 L458,219 L453,211 L453,200 L453,192 L456,183 L458,175 L461,167 Z',
  // Asia (main body - Russia + Central Asia + China)
  'M578,136 L583,133 L592,131 L603,131 L611,131 L625,131 L639,133 L647,133 L653,125 L667,117 L681,111 L694,108 L708,111 L722,111 L736,111 L750,111 L764,111 L778,111 L792,111 L806,114 L819,114 L833,111 L844,117 L850,125 L858,131 L867,131 L878,125 L889,117 L900,108 L911,100 L922,92 L933,86 L944,78 L950,78 L944,89 L939,97 L933,106 L928,114 L922,119 L917,122 L911,125 L906,128 L900,131 L894,133 L889,136 L883,139 L878,142 L872,144 L867,147 L861,150 L856,153 L850,156 L844,158 L839,161 L833,164 L828,167 L822,172 L817,175 L811,178 L806,183 L800,189 L794,194 L789,200 L783,206 L778,211 L775,217 L772,222 L769,228 L764,231 L758,228 L753,222 L750,217 L747,211 L744,206 L739,200 L736,194 L731,189 L728,183 L722,178 L717,172 L711,167 L706,161 L703,156 L697,150 L692,147 L686,144 L681,142 L675,142 L669,142 L664,144 L658,144 L653,144 L647,147 L642,150 L636,150 L631,150 L625,150 L619,150 L614,150 L608,150 L603,150 L597,147 L592,147 L586,147 L581,144 L578,142 Z',
  // Arabian Peninsula
  'M589,164 L597,164 L603,167 L608,172 L611,178 L614,183 L617,189 L619,194 L622,200 L625,206 L628,211 L631,217 L628,222 L625,228 L619,231 L614,228 L608,225 L603,222 L600,217 L597,211 L594,206 L592,200 L589,194 L586,189 L583,183 L581,178 L581,172 L583,167 Z',
  // Indian Subcontinent
  'M692,147 L697,150 L703,156 L706,161 L711,167 L714,172 L717,178 L719,183 L722,189 L725,194 L728,200 L731,206 L733,211 L736,217 L739,222 L742,228 L744,233 L742,239 L739,244 L736,247 L731,250 L728,253 L725,256 L722,258 L719,256 L717,253 L714,250 L711,247 L708,244 L706,239 L703,233 L700,228 L697,222 L694,217 L692,211 L689,206 L686,200 L683,194 L681,189 L678,183 L675,178 L672,172 L669,167 L667,161 L664,156 L661,153 L658,150 L656,147 L658,144 L664,144 L669,142 L675,142 L681,142 L686,144 Z',
  // Southeast Asia (Indochina + Malay Peninsula)
  'M800,189 L806,194 L811,200 L817,206 L822,211 L828,217 L833,222 L839,228 L842,233 L844,239 L844,244 L842,250 L839,256 L836,261 L833,264 L828,267 L825,269 L822,272 L819,269 L817,264 L814,258 L811,253 L808,247 L806,242 L803,236 L800,231 L797,225 L794,219 L792,214 L789,208 L786,203 L783,197 L781,192 L778,189 L778,186 L781,183 L783,181 L786,183 L789,186 Z',
  // Indonesia archipelago (Sumatra, Java, Borneo, Sulawesi, Papua - simplified)
  'M803,264 L811,261 L819,258 L828,261 L836,264 L842,269 L847,275 L844,281 L839,283 L833,281 L825,278 L819,278 L814,281 L811,286 L808,292 L806,297 L803,294 L800,289 L797,283 L797,275 Z M847,275 L856,272 L864,269 L872,272 L878,278 L883,283 L886,289 L883,294 L878,297 L872,294 L864,292 L856,294 L850,297 L847,292 L844,286 L844,281 Z M889,272 L897,269 L906,272 L914,278 L919,283 L922,289 L919,294 L914,297 L906,294 L900,292 L894,294 L889,297 L886,292 L886,283 Z',
  // Australia (mainland + Tasmania)
  'M847,289 L853,286 L861,283 L869,283 L875,286 L878,289 L881,294 L883,297 L889,292 L894,286 L897,281 L903,283 L906,289 L911,297 L917,306 L922,314 L925,322 L925,328 L922,333 L919,339 L917,344 L914,350 L911,353 L906,356 L903,358 L897,356 L892,353 L886,350 L881,347 L875,344 L869,342 L864,342 L858,342 L853,342 L847,342 L842,339 L836,339 L831,336 L828,333 L825,328 L822,322 L819,317 L817,311 L814,306 L814,300 L817,294 L822,289 L828,286 L833,283 L839,283 L842,286 Z M903,361 L908,358 L914,361 L914,367 L911,369 L906,369 L903,367 Z',
  // Greenland
  'M310,20 L322,17 L336,17 L350,19 L361,25 L369,33 L372,42 L369,53 L364,58 L356,61 L347,61 L339,58 L331,53 L325,47 L319,39 L314,31 Z',
  // Japan (as part of continent background)
  'M889,125 L894,124 L903,128 L906,131 L903,133 L894,135 L889,133 L889,128 Z M894,136 L892,139 L892,142 L889,150 L886,153 L881,153 L878,156 L875,154 L869,154 L864,156 L863,158 L867,158 L872,157 L878,154 L881,154 L888,152 L889,144 L892,139 Z M867,156 L872,158 L869,161 L864,159 Z M864,157 L861,158 L858,161 L861,164 L864,164 L867,160 Z',
  // UK / Ireland
  'M475,100 L478,97 L483,97 L486,100 L486,106 L483,111 L478,114 L475,111 L472,106 Z M467,103 L469,100 L472,100 L472,106 L469,108 L467,106 Z',
  // Scandinavia (Norway + Sweden)
  'M514,78 L519,75 L525,72 L531,69 L536,67 L542,64 L547,61 L553,58 L558,56 L564,53 L569,53 L569,58 L567,64 L564,69 L561,75 L558,81 L556,86 L553,92 L550,97 L547,100 L544,103 L539,106 L536,108 L531,108 L528,106 L525,103 L522,100 L519,97 L517,94 L514,89 Z',
  // Iceland
  'M444,64 L450,61 L458,61 L464,64 L464,69 L458,72 L450,72 L444,69 Z',
  // Madagascar
  'M614,319 L617,314 L622,314 L625,319 L625,328 L622,333 L619,336 L614,333 L611,328 L611,322 Z',
  // New Zealand (North + South Island)
  'M967,364 L972,361 L975,364 L975,369 L972,372 L969,372 L967,369 Z M964,372 L969,369 L972,375 L969,381 L964,383 L961,378 L961,375 Z',
  // Sri Lanka
  'M764,244 L767,242 L772,244 L772,250 L769,253 L764,250 Z',
  // Taiwan
  'M839,164 L842,161 L844,164 L844,169 L842,172 L839,169 Z',
  // Philippines (simplified)
  'M844,178 L847,175 L850,178 L850,186 L847,189 L844,186 Z M847,192 L850,189 L853,192 L850,197 L847,197 Z',
  // Korean Peninsula
  'M850,128 L856,125 L861,128 L861,139 L858,142 L853,142 L850,139 Z',
];

// Grid line definitions
const LATITUDE_LINES = [
  { y: 250, label: '赤道 0°', main: true },
  { y: 185, label: '北回归线 23.5°N', main: false },
  { y: 315, label: '南回归线 23.5°S', main: false },
  { y: 65, label: '北极圈 66.5°N', main: false },
  { y: 435, label: '南极圈 66.5°S', main: false },
];

const LONGITUDE_LINES = [
  { x: 500, label: '0°' },
  { x: 583, label: '30°E' },
  { x: 667, label: '60°E' },
  { x: 750, label: '90°E' },
  { x: 833, label: '120°E' },
  { x: 917, label: '150°E' },
  { x: 83, label: '150°W' },
  { x: 167, label: '120°W' },
  { x: 250, label: '90°W' },
  { x: 333, label: '60°W' },
  { x: 417, label: '30°W' },
];

export default function WorldMap() {
  const navigate = useNavigate();
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [tooltipName, setTooltipName] = useState('');

  // Zoom & pan state
  const [viewBox, setViewBox] = useState({ x: 0, y: 0, w: 1000, h: 500 });
  const svgRef = useRef<SVGSVGElement>(null);
  const isPanning = useRef(false);
  const panStart = useRef({ x: 0, y: 0 });
  const viewBoxStart = useRef({ x: 0, y: 0 });

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault();
      const scaleFactor = e.deltaY > 0 ? 1.1 : 0.9;
      const svg = svgRef.current;
      if (!svg) return;

      const rect = svg.getBoundingClientRect();
      const mouseX = ((e.clientX - rect.left) / rect.width) * viewBox.w + viewBox.x;
      const mouseY = ((e.clientY - rect.top) / rect.height) * viewBox.h + viewBox.y;

      const newW = Math.min(Math.max(viewBox.w * scaleFactor, 200), 1000);
      const newH = Math.min(Math.max(viewBox.h * scaleFactor, 100), 500);

      const newX = mouseX - (mouseX - viewBox.x) * (newW / viewBox.w);
      const newY = mouseY - (mouseY - viewBox.y) * (newH / viewBox.h);

      setViewBox({ x: newX, y: newY, w: newW, h: newH });
    },
    [viewBox]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      isPanning.current = true;
      panStart.current = { x: e.clientX, y: e.clientY };
      viewBoxStart.current = { x: viewBox.x, y: viewBox.y };
    },
    [viewBox]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isPanning.current) {
        const svg = svgRef.current;
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        const dx = ((e.clientX - panStart.current.x) / rect.width) * viewBox.w;
        const dy = ((e.clientY - panStart.current.y) / rect.height) * viewBox.h;
        setViewBox((prev) => ({
          ...prev,
          x: viewBoxStart.current.x - dx,
          y: viewBoxStart.current.y - dy,
        }));
      }
    },
    [viewBox]
  );

  const handleMouseUp = useCallback(() => {
    isPanning.current = false;
  }, []);

  const handleCountryMouseEnter = (countryId: string, countryName: string, e: React.MouseEvent) => {
    setHoveredCountry(countryId);
    setTooltipName(countryName);
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleCountryMouseMove = (e: React.MouseEvent) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleCountryMouseLeave = () => {
    setHoveredCountry(null);
    setTooltipName('');
  };

  const handleCountryClick = (countryId: string) => {
    navigate(`/country/${countryId}`);
  };

  const resetView = () => {
    setViewBox({ x: 0, y: 0, w: 1000, h: 500 });
  };

  return (
    <div className="w-full">
      {/* Map container */}
      <div className="relative w-full overflow-hidden rounded-lg border border-gray-700" style={{ background: '#0c1e3a' }}>
        <svg
          ref={svgRef}
          viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
          className="w-full cursor-grab active:cursor-grabbing"
          style={{ minHeight: '400px' }}
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* Ocean background */}
          <rect x="-500" y="-250" width="2000" height="1000" fill="#0c1e3a" />

          {/* Grid lines - Longitudes */}
          {LONGITUDE_LINES.map((line) => (
            <g key={`lon-${line.x}`}>
              <line
                x1={line.x} y1="0" x2={line.x} y2="500"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="0.4"
                strokeDasharray="6,4"
              />
              <text
                x={line.x + 2} y="496"
                fill="rgba(255,255,255,0.3)"
                fontSize="5"
                fontFamily="sans-serif"
              >
                {line.label}
              </text>
            </g>
          ))}

          {/* Grid lines - Latitudes */}
          {LATITUDE_LINES.map((line) => (
            <g key={`lat-${line.y}`}>
              <line
                x1="0" y1={line.y} x2="1000" y2={line.y}
                stroke={line.main ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.12)'}
                strokeWidth={line.main ? '0.6' : '0.4'}
                strokeDasharray={line.main ? '8,3' : '6,4'}
              />
              <text
                x="3" y={line.y - 2}
                fill="rgba(255,255,255,0.3)"
                fontSize="5"
                fontFamily="sans-serif"
              >
                {line.label}
              </text>
            </g>
          ))}

          {/* 180° meridian label (right edge) */}
          <text x="995" y="496" fill="rgba(255,255,255,0.3)" fontSize="5" fontFamily="sans-serif" textAnchor="end">180°</text>

          {/* Continent outlines */}
          {continentPaths.map((d, i) => (
            <path
              key={`continent-${i}`}
              d={d}
              fill="#3d5a80"
              stroke="#2d4a6a"
              strokeWidth="0.5"
              opacity="0.7"
            />
          ))}

          {/* Highlighted countries */}
          {countries.map((country) => {
            const isHovered = hoveredCountry === country.id;
            return (
              <path
                key={country.id}
                d={country.svgPath}
                fill={isHovered ? '#48bb78' : '#2f855a'}
                stroke={isHovered ? '#68d391' : '#48bb78'}
                strokeWidth={isHovered ? 2 : 1.2}
                style={{
                  cursor: 'pointer',
                  transition: 'fill 0.3s, stroke-width 0.3s, stroke 0.3s',
                }}
                onMouseEnter={(e) => handleCountryMouseEnter(country.id, country.name, e)}
                onMouseMove={handleCountryMouseMove}
                onMouseLeave={handleCountryMouseLeave}
                onClick={() => handleCountryClick(country.id)}
              />
            );
          })}

          {/* Country name labels */}
          {countries.map((country) => {
            const label = COUNTRY_LABELS[country.id];
            if (!label) return null;
            const isHovered = hoveredCountry === country.id;
            return (
              <text
                key={`label-${country.id}`}
                x={label.x}
                y={label.y - 8}
                fill={isHovered ? '#ffffff' : 'rgba(255,255,255,0.85)'}
                fontSize={isHovered ? '8' : '6.5'}
                fontWeight="bold"
                textAnchor="middle"
                fontFamily="sans-serif"
                style={{
                  pointerEvents: 'none',
                  textShadow: '0 0 3px rgba(0,0,0,0.8), 0 0 6px rgba(0,0,0,0.5)',
                  transition: 'fill 0.3s, font-size 0.3s',
                }}
              >
                {label.name}
              </text>
            );
          })}
        </svg>

        {/* Tooltip */}
        {hoveredCountry && tooltipName && (
          <div
            className="pointer-events-none absolute z-10 rounded bg-gray-900 px-3 py-1.5 text-sm font-bold text-white shadow-lg"
            style={{
              left: tooltipPos.x + 12,
              top: tooltipPos.y - 30,
            }}
          >
            {tooltipName}
          </div>
        )}

        {/* Reset zoom button */}
        <button
          onClick={resetView}
          className="absolute right-3 top-3 rounded bg-gray-800/80 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-gray-700"
        >
          重置视图
        </button>
      </div>

      {/* Country quick access buttons */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {countries.map((country) => (
          <button
            key={country.id}
            onClick={() => navigate(`/country/${country.id}`)}
            className="flex items-center gap-1 rounded-full bg-[#1a365d] px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#2a4a7f] sm:px-4 sm:py-2 sm:text-base"
          >
            <span>{COUNTRY_EMOJIS[country.id]}</span>
            <span>{country.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
