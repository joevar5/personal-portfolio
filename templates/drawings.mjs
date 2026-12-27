// Small icons, 32 x 32.
export const icons = {
  arrow: '<path d="M7 16h18M18 9l7 7-7 7" />',
  up: '<path d="M16 25V7M9 14l7-7 7 7" />',
  browser: '<rect x="4" y="6" width="24" height="20" rx="3" /> <path d="M4 11h24M13 26v-6a3 3 0 0 1 6 0v6" /> <circle cx="8" cy="8.6" r="1.2" style="fill: var(--open); stroke: none" />',
  pin: '<path d="M16 28s-8-7.4-8-14a8 8 0 0 1 16 0c0 6.6-8 14-8 14Z" /> <circle cx="16" cy="13.5" r="2.4" style="fill: var(--open); stroke: none" />',
  chat: '<path d="M6 8.5A3.5 3.5 0 0 1 9.5 5h13A3.5 3.5 0 0 1 26 8.5v8a3.5 3.5 0 0 1-3.5 3.5H14l-6 5v-5.2a3.5 3.5 0 0 1-2-3.3Z" /> <path d="m12 12.5 3 3 5.5-6" />',
  calendar: '<rect x="5" y="7" width="22" height="20" rx="3" /> <path d="M5 13h22M11 4v5M21 4v5" /> <circle cx="20.5" cy="20" r="2.2" style="fill: var(--open); stroke: none" />',
  flow: '<rect x="4" y="5" width="9" height="6" rx="2" /> <rect x="4" y="13" width="9" height="6" rx="2" /> <rect x="4" y="21" width="9" height="6" rx="2" /> <path d="M13 8h4a3 3 0 0 1 3 3v2M13 16h7M13 24h4a3 3 0 0 0 3-3v-2M20 19.5v-4a3.5 3.5 0 0 1 7 0v4Z" />',
  review: '<path d="M26 16a10 10 0 1 1-3.5-7.6M23 3.5v5h-5" /> <path d="m16 11.5 1.4 2.9 3.1.4-2.3 2.2.6 3.1-2.8-1.5-2.8 1.5.6-3.1-2.3-2.2 3.1-.4Z" />',
  posts: '<rect x="4" y="9" width="15" height="15" rx="3" /> <path d="M8 6h13a3 3 0 0 1 3 3v12M11.5 13.5v5l4-2.5Z" /> <circle cx="26" cy="25.5" r="2" style="fill: var(--open); stroke: none" />',
  spark: '<path d="M8 27V13a8 8 0 0 1 16 0v14M5 27h22" /> <path d="M16 11.5c.5 2.7 1.3 3.5 4 4-2.7.5-3.5 1.3-4 4-.5-2.7-1.3-3.5-4-4 2.7-.5 3.5-1.3 4-4Z" style="fill: var(--open); stroke: none" />',
  mail: '<rect x="4" y="7" width="24" height="18" rx="3" /> <path d="m5 9 11 9 11-9" />',
  instagram: '<rect x="5" y="5" width="22" height="22" rx="6.5" /> <circle cx="16" cy="16" r="5" /> <circle cx="22.4" cy="9.6" r="1.4" style="fill: var(--open); stroke: none" />',
  linkedin: '<rect x="5" y="5" width="22" height="22" rx="5" /> <path d="M11 14.5V22M11 10.2v.1M15.5 22v-4.2a3 3 0 0 1 6 0V22M15.5 14.5V22" />',
  x: '<path d="M7 6.5 25 25.5M25 6.5 7 25.5" />',
};

// Cover drawings, 480 x 344. Pick one in a guide with `art: "chart"`.
export const covers = {
  chart: '<path d="M40 320h400" /> <rect x="70" y="230" width="76" height="90" rx="10" /> <rect x="182" y="160" width="76" height="160" rx="10" /> <rect x="294" y="70" width="76" height="250" rx="10" class="art-fill" /> <path d="M70 180c70-10 150-50 220-130M290 50h-56M290 50v56" /> <circle cx="420" cy="50" r="12" class="art-dot" />',
  page: '<rect x="90" y="20" width="230" height="300" rx="18" /> <path d="M130 84h150M130 130h150M130 176h96M130 244h150M130 284h70" /> <rect x="240" y="150" width="170" height="64" rx="14" class="art-fill" /> <path d="M268 182h70" /> <circle cx="376" cy="182" r="9" class="art-dot" />',
  wave: '<path d="M40 180v0M70 150v60M100 110v140M130 140v80M160 60v240" /> <path d="M250 180h0M280 180h0" /> <path d="M320 120v120M350 80v200M380 140v80M410 160v40M440 180v0" /> <rect x="196" y="40" width="94" height="280" rx="16" class="art-dash" /> <circle cx="243" cy="180" r="12" class="art-dot" />',
  venn: '<circle cx="150" cy="150" r="104" /> <circle cx="290" cy="150" r="104" /> <circle cx="220" cy="246" r="104" /> <circle cx="220" cy="180" r="22" class="art-dot" /> <path d="M390 300h60M390 336h36" />',
  phone: '<rect x="150" y="10" width="180" height="340" rx="30" /> <path d="M216 40h48" /> <rect x="196" y="130" width="88" height="88" rx="14" /> <path d="M216 130v-22M240 130v-22M264 130v-22M216 240v-22M240 240v-22M264 240v-22M196 152h-22M196 196h-22M306 152h-22M306 196h-22" /> <circle cx="240" cy="174" r="12" class="art-dot" />',
  gauge: '<path d="M70 290a170 170 0 0 1 340 0" /> <path d="M110 290a130 130 0 0 1 60-110M240 160a130 130 0 0 1 130 130" /> <path d="M240 290l88-112" /> <circle cx="240" cy="290" r="16" class="art-dot" /> <path d="M70 290h28M382 290h28M240 120v26M120 170l18 18M360 170l-18 18" />',
  chat: '<path d="M70 50h230a24 24 0 0 1 24 24v96a24 24 0 0 1-24 24H150l-50 44v-44H70a24 24 0 0 1-24-24V74a24 24 0 0 1 24-24z" /> <path d="M100 104h170M100 144h110" /> <path d="M190 236h200a24 24 0 0 1 24 24v44a24 24 0 0 1-24 24h-20v32l-40-32H190a24 24 0 0 1-24-24v-44a24 24 0 0 1 24-24z" class="art-fill" /> <circle cx="232" cy="282" r="8" class="art-dot" /> <circle cx="290" cy="282" r="8" class="art-dot" /> <circle cx="348" cy="282" r="8" class="art-dot" />',
  checklist: '<rect x="70" y="20" width="340" height="320" rx="22" /> <path d="M112 96l18 18 34-36M112 180l18 18 34-36" /> <rect x="108" y="244" width="52" height="52" rx="12" /> <path d="M200 98h160M200 182h160M200 270h100" />',
  window: '<rect x="40" y="30" width="400" height="290" rx="22" /> <path d="M40 88h400" /> <circle cx="78" cy="59" r="7" class="art-dot" /> <path d="M106 59h2M132 59h2" /> <rect x="76" y="124" width="150" height="160" rx="14" /> <path d="M262 136h140M262 182h140M262 228h84" /> <path d="M318 250l84 30-36 14-14 36z" class="art-fill" />',
  terminal: '<rect x="40" y="30" width="400" height="300" rx="22" /> <path d="M40 270h400" /> <path d="M86 96l44 36-44 36M158 168h70" /> <path d="M86 216h210" /> <rect x="76" y="288" width="96" height="24" rx="12" class="art-fill" /> <path d="M196 300h70M290 300h40" /> <circle cx="404" cy="300" r="9" class="art-dot" />',
  chip: '<rect x="130" y="70" width="220" height="220" rx="24" /> <rect x="190" y="130" width="100" height="100" rx="14" class="art-fill" /> <path d="M170 70V26M240 70V26M310 70V26M170 334v-44M240 334v-44M310 334v-44M130 110H86M130 180H86M130 250H86M394 110h-44M394 180h-44M394 250h-44" /> <circle cx="240" cy="180" r="14" class="art-dot" />',
  video: '<rect x="30" y="40" width="420" height="150" rx="20" /> <path d="M210 82l58 34-58 34z" class="art-fill" /> <path d="M30 236h420" /> <rect x="30" y="262" width="130" height="56" rx="12" /> <rect x="176" y="262" width="84" height="56" rx="12" class="art-fill" /> <rect x="276" y="262" width="174" height="56" rx="12" /> <path d="M218 216v124" /> <circle cx="218" cy="212" r="12" class="art-dot" />',
  shapes: '<rect x="60" y="20" width="96" height="96" rx="20" /> <circle cx="240" cy="68" r="48" /> <path d="M324 116l48-96 48 96z" /> <circle cx="108" cy="190" r="48" class="art-fill" /> <rect x="192" y="142" width="96" height="96" rx="20" /> <path d="M330 190h84M372 148v84" /> <path d="M60 340l48-96 48 96z" /> <path d="M198 292h84M198 320h56" /> <rect x="324" y="264" width="96" height="76" rx="20" /> <circle cx="372" cy="302" r="10" class="art-dot" />',
};
