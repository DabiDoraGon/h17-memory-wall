import type { ReactNode } from 'react';

export const MINOR_ARCANA_RANK_LABELS = [
  'ACE', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
  'PAGE', 'KNIGHT', 'QUEEN', 'KING',
] as const;

const MINOR_SCENES: Readonly<Record<string, ReactNode>> = {
  'minor-0-0': (
    <g>
      <path d="M0 235 47 192l37 28 44-62 92 71v71H0Z" fill="#9cac9d" />
      <path d="M0 266c50-13 91-8 128 2s64 5 92-4v36H0Z" fill="#c7d4b8" />
      <path d="M13 68c12-14 30-17 48-9 13 6 22 17 26 31-20-10-42-9-67 0Z" fill="#fffdf5" />
      <path d="M72 92c20 17 37 34 47 61m-49-52c14 17 24 37 31 57m-25-49c12 20 17 39 19 57" fill="none" stroke="#83b79b" strokeLinecap="round" strokeWidth="5" />
      <path d="M119 195 84 78m42 125L94 78m47 126-23-128m41 129-8-126m28 127 7-124m18 126 21-120" stroke="#98735a" strokeLinecap="round" strokeWidth="6" />
      <path d="M80 91c15-12 25-8 29 5m5-12c14-11 24-7 27 7m7-8c14-10 23-5 25 8m9-7c14-9 22-4 23 10" fill="none" stroke="#83a86f" strokeWidth="4" />
      <path d="m75 83 11-11 12 9m15-3 10-12 12 9m15-3 10-11 11 9m14-4 10-9 12 8" fill="none" stroke="#b6cf8e" strokeLinecap="round" strokeWidth="4" />
      <path d="M30 251c18-8 34-7 50 2m64 0c18-8 34-7 50 1" stroke="#eef0d9" strokeWidth="3" />
    </g>
  ),
  'minor-0-1': (
    <g>
      <path d="M0 223 42 183l37 33 48-57 93 73v68H0Z" fill="#92a6a0" />
      <path d="M26 104h168v18H26z" fill="#bd9879" />
      <path d="M41 122v39m137-39v39" stroke="#99765f" strokeWidth="6" />
      <path d="M75 132c18-16 45-16 61 0v59H75Z" fill="#d99680" />
      <path d="M75 147c19-20 41-21 62-2v14H75Z" fill="#f3e7d2" />
      <circle cx="105" cy="111" r="13" fill="#c99776" />
      <path d="M91 111c-2-20 27-22 29-3l-8-6-8 4-8-4Z" fill="#74605b" />
      <path d="m77 139-22-31m67 31 25-31" stroke="#8f714f" strokeLinecap="round" strokeWidth="6" />
      <circle cx="173" cy="88" r="18" fill="#edcf87" stroke="#a9875e" strokeWidth="3" />
      <path d="M173 69v38m-19-19h38" stroke="#fff4d1" strokeWidth="2" />
      <path d="M32 179h25m-13-13v27m105-14h26m-13-13v27" stroke="#92745c" strokeWidth="5" />
      <path d="M0 240c33-15 63-14 93-1s78 14 127-3v64H0Z" fill="#b9cbb7" opacity=".8" />
      <path d="M22 254c14-6 28-5 42 2m96-2c13-6 26-5 38 1" stroke="#f3eedc" strokeWidth="3" />
    </g>
  ),
  'minor-0-2': (
    <g>
      <path d="M0 221 52 187l41 34 42-60 85 72v64H0Z" fill="#96a8a0" />
      <path d="M83 112c18-12 35-10 49 6l12 69-30 20-40-26Z" fill="#d89079" />
      <path d="m96 126-26 27m57-26 21 24" fill="none" stroke="#e8c18c" strokeLinecap="round" strokeWidth="7" />
      <circle cx="107" cy="101" r="14" fill="#c99573" />
      <path d="M93 101c-3-21 28-24 30-3l-10-6-8 4-8-4Z" fill="#645b58" />
      <path d="M105 203v29m21-32v34m-25-55 54 16" stroke="#8d7057" strokeWidth="6" />
      <path d="M24 221c9-22 19-33 34-34m-16 25c15-18 25-23 42-22m99 15c12-15 22-18 34-12" fill="none" stroke="#fff8e4" strokeWidth="4" />
      <path d="M18 238c26-10 51-8 76 1m53-2c25-10 49-9 73 0" fill="none" stroke="#779b8c" strokeWidth="4" />
      <path d="M41 248c12-20 25-22 38-9m66 7c14-17 26-18 39-5" fill="none" stroke="#d4c695" strokeWidth="3" />
      <path d="M23 91h28m-14-14v28m129 3h26m-13-13v26" stroke="#846b56" strokeWidth="5" />
      <path d="M49 89c13-13 25-14 37-3m50 8c12-13 23-15 35-7" fill="none" stroke="#79a08d" strokeWidth="4" />
    </g>
  ),
  'minor-0-3': (
    <g>
      <path d="M26 89c42-30 125-30 168 0" fill="none" stroke="#8c9d73" strokeWidth="4" />
      <path d="M35 86c8 2 14 9 18 19m19-23c8 3 13 10 16 19m20-22c8 3 13 10 15 19m22-16c8 3 12 10 14 18m13-10c8 4 12 11 13 18" fill="none" stroke="#789b72" strokeWidth="5" />
      <path d="M31 117h158v14H31zM43 131v103m134-103v103" stroke="#a47c60" strokeWidth="5" />
      <path d="M0 232 44 199l42 30 42-53 92 66v63H0Z" fill="#9eb1a0" />
      <circle cx="72" cy="154" r="10" fill="#d3a07e" />
      <circle cx="148" cy="154" r="10" fill="#d3a07e" />
      <path d="M60 201c1-26 6-37 14-37s13 11 14 37m48 0c1-26 6-37 14-37s13 11 14 37" fill="#eab29a" />
      <path d="m66 175 10 11 9-11m50 0 10 11 9-11" fill="none" stroke="#fff1d7" strokeWidth="4" />
      <path d="M50 214c18-7 36-7 53 0m18 0c18-7 36-7 53 0" stroke="#789b72" strokeWidth="4" />
      <path d="m71 152 6-10 6 10m57 0 6-10 6 10" fill="#f1d78d" />
      <path d="M19 266c40-10 76-7 108 1s61 5 93-4" fill="none" stroke="#eef0dc" strokeWidth="3" />
    </g>
  ),
  'minor-0-4': (
    <g>
      <path d="M0 229 47 196l40 32 48-55 85 69v62H0Z" fill="#a2b3a5" />
      <path d="M38 129c22-13 43-12 64 1m18-3c20-12 42-11 64 2" fill="none" stroke="#fff8e8" strokeWidth="4" />
      <path d="M43 146 84 212m-25-74-7 82m42-67 6 68m24-72-9 70m33-73 7 70m10-67 42 62" stroke="#977357" strokeLinecap="round" strokeWidth="6" />
      <circle cx="44" cy="129" r="10" fill="#d2a17d" />
      <circle cx="83" cy="124" r="10" fill="#c99572" />
      <circle cx="122" cy="126" r="10" fill="#d7a981" />
      <circle cx="161" cy="128" r="10" fill="#c99778" />
      <circle cx="196" cy="133" r="10" fill="#d8a580" />
      <path d="M34 151c7-10 18-10 25 0l6 19H29Zm39-5c7-10 18-10 25 0l6 19H68Zm39 2c7-10 18-10 25 0l6 19h-36Zm39-1c7-10 18-10 25 0l6 19h-36Zm34 0c7-10 18-10 25 0l6 19h-36Z" fill="#e8aa92" />
      <path d="m38 170 26 19m8-18 25 17m14-17 24 18m12-18 25 18m12-16 18 13" stroke="#f4dec0" strokeWidth="3" />
      <path d="M33 223h155" stroke="#819b78" strokeWidth="4" />
    </g>
  ),
  'minor-0-5': (
    <g>
      <path d="M0 224 54 183l41 34 43-66 82 73v72H0Z" fill="#9aa89a" />
      <path d="M27 235h166" stroke="#99785f" strokeWidth="6" />
      <path d="M63 150c6-23 23-34 45-34s39 11 45 34l-8 54H71Z" fill="#e5d8c6" />
      <path d="M71 153c9-15 22-22 37-22s28 7 37 22l-12 22H82Z" fill="#b1c1ce" />
      <circle cx="107" cy="106" r="14" fill="#ca9877" />
      <path d="M92 106c-1-21 29-23 31-2l-8-6-9 4-8-4Z" fill="#7a6359" />
      <path d="m82 182-33 30m85-29 34 28" stroke="#d09c78" strokeLinecap="round" strokeWidth="7" />
      <path d="M38 232c-18-13-23-29-12-43 18 5 28 21 22 40Zm145-3c18-13 23-29 12-43-18 5-28 21-22 40Z" fill="#d4a47f" />
      <path d="M32 194c9 3 14 8 16 15m125 0c3-8 8-13 16-15" stroke="#f2e7d1" strokeWidth="3" />
      <path d="M47 132c-7-13-5-23 5-30 12 6 15 17 5 28m105 2c-7-13-5-23 5-30 12 6 15 17 5 28" fill="#88a17d" />
      <path d="M86 236h42" stroke="#fff4dc" strokeWidth="4" />
    </g>
  ),
  'minor-0-6': (
    <g>
      <path d="M0 220 46 184l49 39 42-65 83 73v70H0Z" fill="#96a99e" />
      <path d="M43 224c20-35 42-53 67-55m67 54c-21-35-43-53-68-55" fill="none" stroke="#7f9a7a" strokeWidth="5" />
      <path d="M99 164c-15-22-12-40 8-52 20 12 23 30 8 52Z" fill="#a0bb88" />
      <path d="M67 102h89v14H67zM82 116v112m61-112v112" stroke="#987559" strokeWidth="6" />
      <circle cx="112" cy="145" r="13" fill="#cc9b7a" />
      <path d="M98 145c-2-21 28-24 30-3l-9-6-8 4-8-4Z" fill="#695a56" />
      <path d="M87 166c13-9 34-10 51 0l14 42H76Z" fill="#e7a389" />
      <path d="m102 178-30 43m59-42 29 38" stroke="#d4a17d" strokeLinecap="round" strokeWidth="7" />
      <path d="M117 174 82 96m39 80 7-81m13 86 38-76m-74 76-60-49m102 53 61-47" stroke="#987559" strokeLinecap="round" strokeWidth="5" />
      <path d="M27 251c28-9 53-7 76 2m19-1c26-9 51-8 74 1" stroke="#e9eed8" strokeWidth="3" />
    </g>
  ),
  'minor-0-7': (
    <g>
      <path d="M0 223c42-16 78-14 111 1s69 16 109-1v77H0Z" fill="#b6c8b7" />
      <path d="M12 73 80 134m-53-72 66 64m-34-72 58 54m19-56-14 80m43-74-23 75m59-58-43 63m67-35-58 45m22-84-50 66" stroke="#987459" strokeLinecap="round" strokeWidth="7" />
      <path d="M0 173c36-14 67-15 101-3m25 0c35-13 65-10 94 1" fill="none" stroke="#eef1de" strokeWidth="4" />
      <path d="M16 216c19-10 37-14 56-12m72 0c20-3 39 1 59 12" fill="none" stroke="#84a18b" strokeWidth="4" />
      <path d="M60 260c18-8 35-8 52 0m15 0c18-8 35-8 52 0" fill="none" stroke="#f3eed8" strokeWidth="3" />
      <path d="M25 242c15-10 28-11 42-3m89 0c13-8 27-7 40 3" fill="none" stroke="#79987e" strokeWidth="3" />
    </g>
  ),
  'minor-0-8': (
    <g>
      <path d="M0 237 48 200l43 27 47-61 82 72v63H0Z" fill="#9da99c" />
      <path d="M69 121c18-11 47-8 60 8l12 61-27 21-51-25Z" fill="#d8a18e" />
      <circle cx="100" cy="112" r="14" fill="#c99778" />
      <path d="M85 113c-1-21 29-23 31-2l-8-5-8 4-8-5Z" fill="#796661" />
      <path d="M76 134c-9 13-13 31-13 54m70-46 17 44" fill="none" stroke="#d1a17f" strokeLinecap="round" strokeWidth="7" />
      <path d="M52 82v134m29-134v134m29-134v134m29-134v134m29-134v134" stroke="#927252" strokeWidth="5" />
      <path d="M48 77c18-9 35-8 51 2m-48 21c16-8 31-7 47 1m-47 21c16-8 31-7 47 1m-47 21c16-8 31-7 47 1m-47 21c16-8 31-7 47 1m-47 21c16-8 31-7 47 1" fill="none" stroke="#d3bd8f" strokeWidth="3" />
      <path d="M155 88c15-13 30-11 40 4-14 11-28 10-40-4Z" fill="#d9cfb8" />
      <path d="M63 223c25-10 49-9 72 1m28-1c14-7 27-6 40 2" stroke="#edf0dc" strokeWidth="3" />
    </g>
  ),
  'minor-0-9': (
    <g>
      <path d="M0 231 43 192l42 34 48-64 87 73v69H0Z" fill="#91a294" />
      <path d="M36 232c12-31 31-47 58-48m-46 25c17-17 37-25 59-24" fill="none" stroke="#789577" strokeWidth="5" />
      <path d="M56 202c-19-16-19-33-2-48 20 9 26 26 10 45m22-6c-13-20-8-37 11-48 17 13 18 29-1 48m-15-9c4-26 20-38 42-32 5 22-7 37-34 42" fill="#7ca47d" />
      <path d="M90 148c-13 10-21 27-20 49l24 8 20-20-3-34Z" fill="#e3ad8b" />
      <circle cx="98" cy="135" r="13" fill="#c99574" />
      <path d="M84 135c-1-19 27-22 29-2l-8-5-8 4-8-4Z" fill="#72605a" />
      <path d="m96 147 76 75m-65-79 74 70m-61-75 64 63m-79-46 60 60m-50-75 47 48m-82-47 58 61m-46-66 43 45m-26-52 32 33m-69 1 16-32m2 47 34-51m-15 71 42-62" stroke="#98775c" strokeLinecap="round" strokeWidth="5" />
      <path d="M142 237h50" stroke="#f0ebd8" strokeWidth="3" />
    </g>
  ),
  'minor-0-10': (
    <g>
      <path d="M0 237 43 200l38 30 51-67 88 71v65H0Z" fill="#d0bb92" />
      <path d="M0 251c51-13 93-7 128 3s65 4 92-4v49H0Z" fill="#dfceaa" />
      <path d="M77 130c20-16 47-13 60 5l8 46-37 24-42-27Z" fill="#82a8a0" />
      <circle cx="104" cy="117" r="14" fill="#cb9877" />
      <path d="M89 118c-2-21 29-24 31-3l-9-6-9 4-8-4Z" fill="#79645b" />
      <path d="M79 142c-12 14-16 35-13 54m65-46 25 31" fill="none" stroke="#d7a27b" strokeLinecap="round" strokeWidth="7" />
      <path d="M115 189 98 72m30 117-6-120m23 117 14-111" stroke="#957154" strokeLinecap="round" strokeWidth="6" />
      <path d="M100 78c10-15 22-17 34-5m-6-5c6-12 16-15 27-8" fill="none" stroke="#739e78" strokeWidth="5" />
      <path d="M37 241c20-8 38-8 57 0m46 0c17-8 34-8 51 0" stroke="#7b986e" strokeWidth="4" />
      <path d="M26 221c9-12 18-16 29-11m114-7c14-10 24-8 31 4" fill="none" stroke="#faf2db" strokeWidth="3" />
    </g>
  ),
  'minor-0-11': (
    <g>
      <path d="M0 226 44 191l41 34 45-63 90 77v66H0Z" fill="#a3ac9d" />
      <path d="M46 190c11-24 31-35 59-33 28 2 46 16 52 43l-21 25H64Z" fill="#e9e1d1" />
      <path d="M57 189c19-11 36-13 55-4l14 27H65Z" fill="#9d8e86" />
      <path d="M65 177c2-20 18-32 39-30 20 2 33 15 37 37l-20 18-40-5Z" fill="#c5a27e" />
      <circle cx="105" cy="139" r="14" fill="#c89473" />
      <path d="M90 139c-2-21 29-23 31-2l-8-6-8 4-8-4Z" fill="#625b59" />
      <path d="m95 164 5-24m16 0 7 23m-37 32-21 27m67-23 20 24" fill="none" stroke="#97765a" strokeLinecap="round" strokeWidth="6" />
      <path d="M108 122 90 81m25 41 22-41m-32 44 6-55" stroke="#97765a" strokeLinecap="round" strokeWidth="5" />
      <path d="M85 77c7-9 14-11 23-5m15 2c8-8 16-9 24-3" fill="none" stroke="#789e75" strokeWidth="4" />
      <path d="M71 253c19-8 38-8 57 1m17 0c14-7 27-7 40 0" stroke="#eef0dc" strokeWidth="3" />
    </g>
  ),
  'minor-0-12': (
    <g>
      <path d="M29 213V91m162 122V91" stroke="#a98564" strokeWidth="7" />
      <path d="M0 230 49 195l40 31 47-62 84 70v71H0Z" fill="#99ad97" />
      <path d="M51 92c7-21 21-31 42-31 20 0 34 10 41 31l-9 37H60Z" fill="#e6a18c" />
      <path d="M62 88c11-15 24-22 40-22s29 7 40 22" fill="none" stroke="#f0d48d" strokeWidth="4" />
      <circle cx="96" cy="103" r="13" fill="#c99777" />
      <path d="M82 103c-1-20 28-22 30-2l-8-6-8 4-8-4Z" fill="#78645b" />
      <path d="M58 132c17-11 42-12 61 0l17 48-31 22-49-26Z" fill="#d99381" />
      <path d="M66 141 44 164m77-22 23 18" stroke="#d2a17c" strokeLinecap="round" strokeWidth="7" />
      <path d="M80 201v32m30-30v33" stroke="#8c715c" strokeWidth="7" />
      <path d="M55 196c-18-10-28-9-39 3 11 13 23 16 39 7m87-12c19-11 32-7 39 6-12 11-25 12-39 3" fill="#e6d9c6" />
      <path d="M165 185c-3-12 4-19 14-19 9 1 13 9 9 18m-14 7 10 1" fill="#b98f70" />
      <path d="M60 236h75" stroke="#efe7d2" strokeWidth="4" />
    </g>
  ),
  'minor-0-13': (
    <g>
      <path d="M0 229 50 189l39 34 45-62 86 72v71H0Z" fill="#9bac98" />
      <path d="M45 163h131v91H45z" fill="#b8836e" />
      <path d="M39 154h145v14H39zm17 88v-45m112 45v-45" stroke="#d5b17b" strokeWidth="7" />
      <path d="M78 233c2-33 17-52 43-52s40 19 42 52Z" fill="#8a8b77" />
      <path d="M83 197c10-15 23-23 39-23s29 8 39 23l-14 18h-50Z" fill="#dfbd91" />
      <circle cx="119" cy="138" r="16" fill="#c89777" />
      <path d="M101 138c-3-25 34-28 36-3l-10-7-9 5-9-5-7 10Z" fill="#605754" />
      <path d="M99 127c7-13 31-14 40 0" fill="none" stroke="#ebd293" strokeWidth="5" />
      <path d="M106 118v-29m-8 8 8-11 9 11m14 145v-48" stroke="#ebd293" strokeWidth="4" />
      <path d="M70 182c-8-14-5-26 7-34 13 8 15 20 3 34m82 0c-8-14-5-26 7-34 13 8 15 20 3 34" fill="#e4a181" />
      <path d="M58 262h111" stroke="#7d9273" strokeWidth="4" />
    </g>
  ),

  'minor-1-0': (
    <g>
      <path d="M0 238 48 198l39 32 49-65 84 73v62H0Z" fill="#9eb9b0" />
      <path d="M10 68c17-15 37-16 61-3l15 23c-22-8-43-7-64 3Z" fill="#fffdf5" />
      <path d="M77 95c22 6 38 18 48 37m-41-29c19 7 31 18 39 34m-30-28c14 6 22 16 27 27" fill="none" stroke="#b0d7d0" strokeWidth="4" />
      <path d="M101 198V99m31 99V96" stroke="#a48564" strokeWidth="6" />
      <path d="M85 105c-2-16 11-24 31-24s33 8 31 24l-9 31H94Z" fill="#e8b279" />
      <path d="M92 107c9-8 19-12 28-12s19 4 28 12m-48 7h40" fill="none" stroke="#f4e3bf" strokeWidth="4" />
      <path d="M98 139c8 10 16 14 25 14m-27 8c8 7 17 10 26 10m-21 7 18 0" stroke="#8eb8ad" strokeWidth="4" />
      <path d="M0 258c46-9 85-6 124 3s68 4 96-3v42H0Z" fill="#c2d7c8" />
      <path d="M29 241c12-8 24-8 36 0m93-1c13-7 25-7 37 0" stroke="#eff4df" strokeWidth="3" />
      <CupGlyph x={93} y={151} scale={0.9} />
    </g>
  ),
  'minor-1-1': (
    <g>
      <path d="M0 230 44 192l40 35 50-61 86 72v69H0Z" fill="#9cb6ad" />
      <path d="M0 240c42-13 77-10 112 1s73 11 108-3v62H0Z" fill="#accfc8" />
      <path d="M58 132c12-23 28-34 50-34s39 11 52 34l-14 47-37 15-37-15Z" fill="#dc9d87" />
      <path d="M62 141c18 9 33 8 48-1m6 0c16 9 31 10 49 1" fill="none" stroke="#f1d8b8" strokeWidth="5" />
      <circle cx="83" cy="115" r="12" fill="#cb9878" />
      <circle cx="137" cy="115" r="12" fill="#d0a07e" />
      <path d="M70 115c-1-19 26-20 27-2m28 2c-1-19 26-20 27-2" fill="#6c6059" />
      <path d="M86 149 73 187m52-38 21 37" stroke="#d3a17c" strokeLinecap="round" strokeWidth="7" />
      <path d="M67 179 56 220m96-41 13 40" stroke="#866f58" strokeWidth="6" />
      <path d="M54 217c19-12 37-13 55-2m3 0c19-11 37-10 55 2" fill="none" stroke="#e7d8c0" strokeWidth="4" />
      <path d="M97 73c6-13 16-19 29-16m-28 15 10-9 8 10m11-7 10-8" fill="none" stroke="#f4d18c" strokeWidth="4" />
      <path d="M97 238c7-14 18-19 31-17m-23 8 27-11 20 12" fill="none" stroke="#d6b77c" strokeWidth="4" />
      <CupGlyph x={65} y={207} scale={0.55} />
      <CupGlyph x={137} y={207} scale={0.55} />
    </g>
  ),
  'minor-1-2': (
    <g>
      <path d="M0 226 43 193l43 36 49-64 85 71v64H0Z" fill="#93b3a8" />
      <path d="M38 218c13-26 33-38 59-37m24 0c26-1 46 11 60 37" fill="none" stroke="#819b75" strokeWidth="5" />
      <circle cx="62" cy="131" r="12" fill="#d1a07e" />
      <circle cx="112" cy="117" r="12" fill="#d1a07e" />
      <circle cx="163" cy="132" r="12" fill="#d1a07e" />
      <path d="M49 131c-1-20 27-22 28-2m22-13c-1-20 27-22 28-2m22 18c-1-20 27-22 28-2" fill="#705e59" />
      <path d="M49 153c8-9 17-12 27-5l11 39-25 15-19-20Zm49-14c8-9 18-11 28-4l13 42-28 18-18-23Zm51 14c8-9 18-10 28-3l14 39-27 16-20-23Z" fill="#e4a18c" />
      <path d="M49 178c12 5 23 4 34-3m31-5c11 5 22 4 33-3m17 8c12 5 23 4 34-3" stroke="#f4e0c3" strokeWidth="4" />
      <path d="M45 130c16 9 29 23 38 42m18-60c11 17 20 33 25 49m25-35c14 15 22 31 28 47" fill="none" stroke="#c8a47f" strokeWidth="5" />
      <path d="M26 231c19-8 37-7 53 1m61-1c18-8 36-8 54 0" stroke="#edf1dc" strokeWidth="3" />
      <CupGlyph x={39} y={204} scale={0.55} />
      <CupGlyph x={96} y={188} scale={0.55} />
      <CupGlyph x={153} y={204} scale={0.55} />
    </g>
  ),
  'minor-1-3': (
    <g>
      <path d="M0 231 49 191l43 36 43-59 85 71v64H0Z" fill="#91ada6" />
      <path d="M83 191c-19-23-17-44 7-63m31 65c19-22 18-43-6-63m-9 66c-5-33-3-55 0-75" fill="none" stroke="#a28468" strokeWidth="5" />
      <path d="M63 120c-15-20-10-35 11-42 18 11 21 27 5 44m62-2c13-19 9-34-12-42-19 10-22 26-8 43" fill="#86a27b" />
      <path d="M59 196c13-23 30-35 52-36 21 1 38 13 51 36" fill="none" stroke="#779674" strokeWidth="6" />
      <path d="M33 220c13-22 28-33 47-33m62 0c20 1 36 11 48 33" fill="none" stroke="#d6bd91" strokeWidth="5" />
      <path d="M0 247c42-12 77-9 111 1s75 12 109-2v54H0Z" fill="#bad3c5" />
      <path d="M24 260h51m78 0h44" stroke="#eff1dc" strokeWidth="3" />
      <path d="M45 133c12-6 23-5 34 3m63-3c11-8 22-9 34-3" fill="none" stroke="#fff6e4" strokeWidth="4" />
      <circle cx="110" cy="170" r="13" fill="#c99675" />
      <path d="M96 170c-2-20 27-22 29-2l-8-6-8 4-8-4Z" fill="#665b56" />
      <path d="M83 190c9-12 18-17 28-17s20 5 29 17l-8 37H91Z" fill="#7f8790" />
      <path d="M87 199h23m7 0h22" stroke="#e9ddc9" strokeWidth="5" />
      <CupGlyph x={31} y={238} scale={0.48} />
      <CupGlyph x={70} y={238} scale={0.48} />
      <CupGlyph x={109} y={238} scale={0.48} />
      <CupGlyph x={148} y={238} scale={0.48} />
      <circle cx="112" cy="58" r="11" fill="#f1d48d" />
    </g>
  ),
  'minor-1-4': (
    <g>
      <path d="M0 230 44 191l45 38 48-61 83 72v63H0Z" fill="#9db3ad" />
      <path d="M35 213c17-33 45-47 78-42m20 0c30-1 54 14 70 42" fill="none" stroke="#7e9b81" strokeWidth="5" />
      <path d="M56 143c15-18 34-26 58-24s43 10 58 26l-18 49-41 13-42-14Z" fill="#79918e" />
      <path d="M69 167 91 190m-13-34 25 33m29-33-23 34m42-33-23 33" stroke="#96775e" strokeWidth="6" />
      <path d="M57 202c-17 13-29 28-36 44m142-44c20 12 33 26 42 43" fill="none" stroke="#728f82" strokeWidth="5" />
      <path d="M34 224c17-6 29-3 38 8m80-5c14-10 28-9 43 2" fill="none" stroke="#d9c698" strokeWidth="4" />
      <path d="M77 115c9-14 21-20 37-18m-34 8 10-11 12 7m37 4c10-12 22-15 37-9" fill="none" stroke="#f4ead6" strokeWidth="4" />
      <path d="M0 260c40-10 76-7 113 2s72 6 107-3" stroke="#eaf0dc" strokeWidth="4" />
      <CupGlyph x={17} y={235} scale={0.48} />
      <CupGlyph x={54} y={235} scale={0.48} />
      <CupGlyph x={91} y={235} scale={0.48} />
      <CupGlyph x={128} y={235} scale={0.48} />
      <CupGlyph x={165} y={235} scale={0.48} />
    </g>
  ),
  'minor-1-5': (
    <g>
      <path d="M0 225 49 188l42 37 48-63 81 72v65H0Z" fill="#92afa4" />
      <path d="M37 197c14-22 31-31 52-25l21 24-18 33H52Zm73-1c15-23 33-31 55-25l20 23-18 34h-42Z" fill="#dfab8c" />
      <circle cx="68" cy="158" r="12" fill="#ce9d7c" />
      <circle cx="142" cy="156" r="12" fill="#c99472" />
      <path d="M55 159c-1-20 27-22 28-2m46-1c-1-20 27-22 28-2" fill="#75625a" />
      <path d="M70 175v-19m72 18v-18" stroke="#d1a07b" strokeWidth="4" />
      <path d="M74 185c8 2 15 7 22 15m31-16c-7 7-13 12-19 17" stroke="#f1dec3" strokeWidth="4" />
      <path d="M79 199c4-10 12-15 22-15m28 0c10 0 18 5 22 15" fill="none" stroke="#89a28d" strokeWidth="4" />
      <path d="M48 231h53m21 0h50" stroke="#f1ebd6" strokeWidth="3" />
      <path d="M22 249c45-10 83-6 117 2s59 4 81-3" fill="none" stroke="#c3d8c6" strokeWidth="5" />
      <CupGlyph x={17} y={230} scale={0.5} />
      <CupGlyph x={51} y={230} scale={0.5} />
      <CupGlyph x={85} y={230} scale={0.5} />
      <CupGlyph x={119} y={230} scale={0.5} />
      <CupGlyph x={153} y={230} scale={0.5} />
      <CupGlyph x={187} y={230} scale={0.5} />
    </g>
  ),
  'minor-1-6': (
    <g>
      <path d="M0 231 47 195l41 34 48-63 84 74v63H0Z" fill="#9ab6a9" />
      <path d="M34 221c14-24 30-39 50-45m53 0c21 6 37 21 51 45" fill="none" stroke="#7d9d7a" strokeWidth="5" />
      <path d="M22 88c12-15 28-15 39 0v20H22zm56-26c12-15 28-15 39 0v20H78zm55 19c12-15 28-15 39 0v20h-39zm-88 61c12-15 28-15 39 0v20H45zm58-33c12-15 28-15 39 0v20h-39zm53 50c12-15 28-15 39 0v20h-39zm-94 26c12-15 28-15 39 0v20H62Z" fill="#c8d6d1" stroke="#eef1e0" strokeWidth="3" />
      <path d="m37 92 7 5m48-31 7 5m48 15 7 5m-99 61 7 5m49-32 7 5m48 50 7 5m-92 26 7 5" stroke="#e8c58a" strokeWidth="3" />
      <path d="M0 254c45-12 82-8 117 2s70 6 103-3" fill="none" stroke="#d7e5d2" strokeWidth="4" />
      <path d="M16 236c8-13 16-19 27-20m143 0c11 1 19 7 27 20" fill="none" stroke="#f3eed8" strokeWidth="3" />
      <CupGlyph x={17} y={173} scale={0.48} />
      <CupGlyph x={52} y={173} scale={0.48} />
      <CupGlyph x={87} y={173} scale={0.48} />
      <CupGlyph x={122} y={173} scale={0.48} />
      <CupGlyph x={157} y={173} scale={0.48} />
      <CupGlyph x={42} y={210} scale={0.48} />
      <CupGlyph x={133} y={210} scale={0.48} />
    </g>
  ),
  'minor-1-7': (
    <g>
      <path d="M0 230 51 191l41 38 45-61 83 72v62H0Z" fill="#91aca5" />
      <path d="M0 250c43-10 78-8 113 2s72 7 107-2" fill="none" stroke="#e9f0df" strokeWidth="4" />
      <path d="M33 110h151v13H33zM48 123v113m120-113v113" stroke="#96765d" strokeWidth="5" />
      <path d="M57 136c20-16 37-18 54-7 18-11 35-9 55 7l-14 27H72Z" fill="#e3c9a9" />
      <path d="M43 185c20 7 39 8 59 2m22 0c20 6 38 5 57-3" stroke="#79988d" strokeWidth="4" />
      <path d="M63 94c10-15 23-20 40-14m-34 7 10-8 10 8m42 0c14-13 28-13 42 1" fill="none" stroke="#f3e8d0" strokeWidth="4" />
      <path d="M13 216c17-9 31-9 45 0m102 0c14-9 28-9 45 0" stroke="#b6d2c2" strokeWidth="4" />
      <path d="M72 252h82" stroke="#edf2dd" strokeWidth="3" />
      <CupGlyph x={12} y={222} scale={0.46} />
      <CupGlyph x={37} y={222} scale={0.46} />
      <CupGlyph x={62} y={222} scale={0.46} />
      <CupGlyph x={87} y={222} scale={0.46} />
      <CupGlyph x={112} y={222} scale={0.46} />
      <CupGlyph x={137} y={222} scale={0.46} />
      <CupGlyph x={162} y={222} scale={0.46} />
      <CupGlyph x={187} y={222} scale={0.46} />
    </g>
  ),
  'minor-1-8': (
    <g>
      <path d="M0 226 42 190l41 37 51-62 86 72v68H0Z" fill="#91aaa1" />
      <path d="M0 245c34-12 72-9 110 2s77 8 110-4v57H0Z" fill="#bdd5cc" />
      <path d="M46 111c17-12 38-15 61-9l11 69-30 26-44-31Z" fill="#7a7f85" />
      <circle cx="76" cy="102" r="13" fill="#c39172" />
      <path d="M62 102c-2-20 27-23 29-2l-9-6-8 4-8-4Z" fill="#625b5a" />
      <path d="M115 169c21-3 39 4 54 21m-47-10c21 1 39 10 55 27" fill="none" stroke="#99775d" strokeWidth="5" />
      <path d="M125 185c14-23 28-34 46-37m-34 28c17-18 31-26 48-27" fill="none" stroke="#748f76" strokeWidth="5" />
      <path d="M145 83c20-12 35-9 45 9-17 9-31 6-45-9Z" fill="#e6dac7" />
      <path d="M149 88c9-9 20-11 32-7m-17 6 9 8" fill="none" stroke="#c89c79" strokeWidth="3" />
      <path d="M28 263c27-7 51-6 73 1m36 0c20-6 39-6 58 0" stroke="#eff2df" strokeWidth="3" />
      <CupGlyph x={17} y={235} scale={0.46} />
      <CupGlyph x={42} y={235} scale={0.46} />
      <CupGlyph x={67} y={235} scale={0.46} />
      <CupGlyph x={92} y={235} scale={0.46} />
      <CupGlyph x={117} y={235} scale={0.46} />
      <CupGlyph x={142} y={235} scale={0.46} />
      <CupGlyph x={167} y={235} scale={0.46} />
      <CupGlyph x={192} y={235} scale={0.46} />
    </g>
  ),
  'minor-1-9': (
    <g>
      <path d="M0 234 43 197l46 33 45-63 86 72v64H0Z" fill="#9bb3a6" />
      <path d="M34 142c17-28 43-42 78-42s61 14 78 42l-16 75H50Z" fill="#e4b892" />
      <path d="M50 146c20-13 41-18 62-16 23-2 43 3 62 16l-12 16H63Z" fill="#f4e7d2" />
      <circle cx="111" cy="122" r="13" fill="#d0a17e" />
      <path d="M97 122c-1-20 27-22 29-2l-8-6-8 4-8-4Z" fill="#6a5c56" />
      <path d="M57 183c18 8 35 11 54 9m5 0c20 2 37-1 54-9" fill="none" stroke="#d39a78" strokeWidth="6" />
      <path d="M0 246c40-12 76-8 111 2s72 7 109-3" fill="none" stroke="#b7d4c5" strokeWidth="5" />
      <path d="M47 229c17-10 31-10 45-1m39 0c15-9 29-9 44 1" stroke="#f5f0dc" strokeWidth="4" />
      <path d="M35 99c10-12 19-15 30-8m90-1c12-7 22-4 31 8" fill="none" stroke="#fff8e8" strokeWidth="4" />
      <path d="M20 92c22-35 48-52 91-52s69 17 91 52" fill="none" stroke="#d4b8cc" strokeWidth="5" opacity=".8" />
      <CupGlyph x={14} y={91} scale={0.42} />
      <CupGlyph x={36} y={72} scale={0.42} />
      <CupGlyph x={58} y={57} scale={0.42} />
      <CupGlyph x={80} y={48} scale={0.42} />
      <CupGlyph x={102} y={45} scale={0.42} />
      <CupGlyph x={124} y={48} scale={0.42} />
      <CupGlyph x={146} y={57} scale={0.42} />
      <CupGlyph x={168} y={72} scale={0.42} />
      <CupGlyph x={190} y={91} scale={0.42} />
    </g>
  ),
  'minor-1-10': (
    <g>
      <path d="M0 229 49 192l41 36 45-60 85 70v66H0Z" fill="#9db7ac" />
      <path d="M0 240c40-11 75-8 111 2s72 8 109-3v61H0Z" fill="#b7d1c7" />
      <path d="M66 142c16-13 37-13 53 0l13 51-26 18-45-25Z" fill="#d99c82" />
      <circle cx="88" cy="131" r="13" fill="#ca9877" />
      <path d="M74 131c-2-20 27-22 29-2l-8-6-8 4-8-4Z" fill="#765e59" />
      <path d="M103 166c-6-10-4-17 6-21 10 4 13 11 7 21Z" fill="#8ea990" />
      <path d="M110 149c-2-13 4-20 14-20 9 2 12 10 7 20m-16 2 18 3" fill="#e7d6b8" stroke="#a17d5c" strokeWidth="3" />
      <path d="M123 177c13-14 26-20 42-18m-37 11 25-15" fill="none" stroke="#82a58d" strokeWidth="4" />
      <path d="M46 222c18-10 35-10 51-2m41-1c17-9 33-9 49 0" stroke="#eef2dc" strokeWidth="3" />
      <path d="M20 253c32-8 60-7 87 1m27 0c25-8 49-8 73 0" stroke="#d9c79e" strokeWidth="3" />
      <CupGlyph x={35} y={185} scale={0.55} />
    </g>
  ),
  'minor-1-11': (
    <g>
      <path d="M0 229 50 190l42 37 43-61 85 72v66H0Z" fill="#8fa99e" />
      <path d="M20 218c26-27 52-40 78-39m23 1c27-1 54 12 79 38" fill="none" stroke="#75a293" strokeWidth="5" />
      <path d="M42 166c-10-20-1-38 24-44 24 6 33 24 23 44l-22 16Z" fill="#e3b58e" />
      <circle cx="66" cy="106" r="13" fill="#cb9877" />
      <path d="M52 106c-2-20 28-22 29-2l-9-6-8 4-8-4Z" fill="#6d615b" />
      <path d="M62 126c15 12 27 28 38 47m-38-27 35 22" fill="none" stroke="#d09d78" strokeWidth="6" />
      <path d="M91 182c18-25 37-32 60-24l20 30-29 20-43-5Z" fill="#e6dfcd" />
      <path d="M111 178c11-18 25-24 42-16m-30 17 28-15" fill="none" stroke="#a08263" strokeWidth="4" />
      <circle cx="150" cy="167" r="10" fill="#d2a17e" />
      <path d="M145 156c4-15 20-16 25-3m-51 49-3 30m40-23 16 21" stroke="#8d725a" strokeWidth="5" />
      <path d="M12 256c39-11 74-8 109 1s66 7 99-2" stroke="#d5e4d7" strokeWidth="4" />
      <CupGlyph x={50} y={149} scale={0.72} />
    </g>
  ),
  'minor-1-12': (
    <g>
      <path d="M0 232 45 194l43 34 45-63 87 72v65H0Z" fill="#9ab4a8" />
      <path d="M41 165V97m136 68V97" stroke="#a28468" strokeWidth="7" />
      <path d="M46 105c18-21 41-31 67-31s50 10 67 31" fill="none" stroke="#8ea08a" strokeWidth="6" />
      <path d="M57 146c7-32 25-49 54-50 28 1 47 18 54 50l-15 57H72Z" fill="#d7c4a4" />
      <path d="M79 161c12-18 23-27 33-27s22 9 34 27l-12 30h-44Z" fill="#ebd9c7" />
      <circle cx="112" cy="106" r="14" fill="#d1a17e" />
      <path d="M97 106c-2-22 29-24 31-3l-9-6-8 4-8-4Z" fill="#554f53" />
      <path d="M57 184c-17 9-29 20-37 35m143-35c18 9 31 21 40 36" fill="none" stroke="#d2a07b" strokeWidth="6" />
      <path d="M92 210v25m39-25v25" stroke="#8b755f" strokeWidth="6" />
      <path d="M170 199c10-8 21-6 29 3-8 11-18 13-29 5Z" fill="#d4a47f" />
      <path d="M177 199c5 0 10 3 13 8m-7 0 5 2" stroke="#6b6258" strokeWidth="2" />
      <path d="M45 245c21-9 42-8 63 1m12 0c21-9 42-10 63-2" stroke="#eef0dc" strokeWidth="3" />
      <CupGlyph x={96} y={166} scale={0.7} />
    </g>
  ),
  'minor-1-13': (
    <g>
      <path d="M0 232 47 194l42 34 46-63 85 72v65H0Z" fill="#91aa9e" />
      <path d="M34 184h151v74H34z" fill="#9b7e72" />
      <path d="M28 176h163v13H28zm16 70v-44m119 44v-44" stroke="#d7bd91" strokeWidth="7" />
      <path d="M71 232c3-33 18-53 42-53s39 20 42 53Z" fill="#667d80" />
      <path d="M79 196c11-15 22-22 34-22s24 7 35 22l-12 18H90Z" fill="#e1cfb5" />
      <circle cx="113" cy="136" r="16" fill="#c99473" />
      <path d="M96 136c-2-25 34-28 36-3l-9-7-9 5-9-5-7 10Z" fill="#625953" />
      <path d="M100 120c9-12 23-13 34-2" fill="none" stroke="#e8cd8c" strokeWidth="5" />
      <path d="M106 120V89m-10 8 10-13 10 13m16 40 17-19m-14 23 18-6" fill="none" stroke="#e8cd8c" strokeWidth="4" />
      <path d="M48 172c11-15 22-21 35-20m82 0c12-1 23 5 34 20" fill="none" stroke="#7c9b7a" strokeWidth="5" />
      <path d="M59 259h106" stroke="#e9eedc" strokeWidth="4" />
      <CupGlyph x={145} y={201} scale={0.62} />
    </g>
  ),

  'minor-2-0': (
    <g>
      <path d="M0 235 47 193l43 36 48-64 82 73v62H0Z" fill="#9ea7b8" />
      <path d="M8 69c13-15 32-18 51-8 13 7 21 18 24 32-21-10-43-8-67 2Z" fill="#fffdf4" />
      <path d="M72 92c19 7 34 20 44 40" fill="none" stroke="#c6d1e6" strokeWidth="5" />
      <path d="M107 203V78" stroke="#95805f" strokeWidth="7" />
      <path d="M95 84c4-15 13-23 25-23 13 0 21 8 25 23l-13 26h-24Z" fill="#d8dce2" />
      <path d="M111 76c10-11 21-13 33-8m-27 12 10-10 10 9" fill="none" stroke="#e7cf91" strokeWidth="4" />
      <path d="M109 203V104" stroke="#8995ad" strokeWidth="5" />
      <path d="M91 209c-16-14-20-26-12-38 14 2 23 14 19 32Zm37-1c16-14 20-26 12-38-14 2-23 14-19 32Z" fill="#91a4ba" />
      <path d="m110 113 15 18-14 19-15-19z" fill="#f0d68e" />
      <path d="M0 260c44-12 80-8 113 2s72 7 107-2v40H0Z" fill="#c0cbcf" />
      <path d="M29 241c14-8 28-8 42 0m79 0c14-8 28-8 42 0" stroke="#f1f0df" strokeWidth="3" />
      <SwordGlyph x={98} y={71} scale={0.9} />
    </g>
  ),
  'minor-2-1': (
    <g>
      <path d="M0 229 45 194l44 35 43-60 88 74v65H0Z" fill="#9aa7b7" />
      <path d="M0 244c43-13 78-9 113 2s72 7 107-3" fill="none" stroke="#90a5ba" strokeWidth="6" />
      <path d="M37 173c13-21 28-31 47-31s35 10 48 31l-11 40H50Z" fill="#8a98ad" />
      <path d="M91 173c13-21 28-31 47-31s35 10 48 31l-11 40h-73Z" fill="#d5a28a" />
      <circle cx="82" cy="128" r="12" fill="#c89678" />
      <circle cx="136" cy="128" r="12" fill="#d2a17e" />
      <path d="M69 128c-1-19 26-21 27-2m27 2c-1-19 26-21 27-2" fill="#6d5f59" />
      <path d="M64 161c12-10 24-10 37 0m26 0c13-10 25-10 37 0" fill="none" stroke="#f3e2c6" strokeWidth="5" />
      <path d="M83 158v-24m54 24v-24" stroke="#916f54" strokeWidth="5" />
      <path d="M106 82c10-16 24-21 41-13m-33 5 12-11 12 10" fill="none" stroke="#f0d58f" strokeWidth="4" />
      <path d="M51 219c15-9 30-10 45-2m32 0c15-8 30-7 45 2" stroke="#eef1df" strokeWidth="4" />
      <SwordGlyph x={66} y={80} scale={0.62} angle={-42} />
      <SwordGlyph x={126} y={80} scale={0.62} angle={42} />
    </g>
  ),
  'minor-2-2': (
    <g>
      <path d="M0 231 44 192l43 37 49-63 84 72v62H0Z" fill="#9da8bb" />
      <path d="M0 256c40-11 78-8 112 2s71 7 108-2v44H0Z" fill="#c4cbd7" />
      <path d="M54 117c20-16 39-16 58 0l-10 33-39 0Zm54 0c19-16 39-16 58 0l-10 33h-39Z" fill="#d6a17f" />
      <circle cx="81" cy="106" r="12" fill="#c89574" />
      <circle cx="136" cy="106" r="12" fill="#d4a27d" />
      <path d="M68 106c-1-20 26-21 27-2m27 2c-1-20 26-21 27-2" fill="#66595a" />
      <path d="M83 151c8 15 16 28 29 38m24-38c-9 15-17 28-30 38" fill="none" stroke="#e5b68f" strokeWidth="7" />
      <path d="M40 195c15-16 29-21 45-15m53 0c17-6 31-1 46 15" fill="none" stroke="#7e92a8" strokeWidth="5" />
      <path d="m78 179 6-25 8 25m36 0 7-25 8 25" fill="#eee7d7" />
      <path d="M21 224c19-8 36-8 52 0m77 0c17-8 34-8 51 0" stroke="#eef0dc" strokeWidth="3" />
      <path d="M67 86c12-12 24-14 38-6m19 0c14-9 26-7 37 5" fill="none" stroke="#fff8e8" strokeWidth="4" />
      <path d="M86 147c9-13 25-13 34 0 9-13 25-13 34 0 0 19-17 31-34 45-17-14-34-26-34-45Z" fill="#d99c99" stroke="#a56f75" strokeWidth="2" />
      <SwordGlyph x={81} y={84} scale={0.56} angle={-8} />
      <SwordGlyph x={108} y={82} scale={0.56} />
      <SwordGlyph x={135} y={84} scale={0.56} angle={8} />
    </g>
  ),
  'minor-2-3': (
    <g>
      <path d="M0 232 43 196l48 35 45-62 84 73v62H0Z" fill="#9da7b7" />
      <path d="M45 193c13-14 27-21 43-21m42 0c17 0 31 7 45 21" fill="none" stroke="#e5e0d8" strokeWidth="5" />
      <path d="M76 185c10-13 22-18 36-18s27 5 37 18v44H76Z" fill="#d5d3d0" />
      <path d="M56 119h44m43 0h28" stroke="#8f806b" strokeWidth="5" />
      <path d="M64 82v68m44-68v68m43-68v68" stroke="#997e5e" strokeWidth="5" />
      <path d="M84 176c13-7 25-8 37-1m-30 7 31 0m-30 9 29 0" stroke="#a8a7a2" strokeWidth="3" />
      <path d="M45 246c36-10 70-6 102 2s52 6 73 0" fill="none" stroke="#d6dce0" strokeWidth="4" />
      <path d="M67 109c8-10 16-10 24 0m44 0c8-10 16-10 24 0" fill="none" stroke="#fff7e7" strokeWidth="3" />
      <path d="M93 250v-20m26 20v-20" stroke="#9c7e5f" strokeWidth="4" />
      <SwordGlyph x={34} y={66} scale={0.5} />
      <SwordGlyph x={80} y={66} scale={0.5} />
      <SwordGlyph x={126} y={66} scale={0.5} />
      <SwordGlyph x={172} y={66} scale={0.5} />
    </g>
  ),
  'minor-2-4': (
    <g>
      <path d="M0 228 49 191l41 37 47-63 83 73v64H0Z" fill="#a2aab9" />
      <path d="M36 180c12-19 28-28 49-26l22 24-8 25H47Zm83-1c16-22 34-28 54-19l13 25-15 20h-43Z" fill="#8893a4" />
      <circle cx="63" cy="136" r="12" fill="#cb9978" />
      <circle cx="146" cy="132" r="12" fill="#c89471" />
      <path d="M50 136c-1-20 26-21 27-2m56-2c-1-20 26-21 27-2" fill="#665b5a" />
      <path d="M58 158 50 207m91-47 17 45" stroke="#d3a07b" strokeWidth="7" />
      <path d="M38 215 78 123m-15 89 34-97m29 91 37-89m-14 85 35-80" stroke="#907355" strokeLinecap="round" strokeWidth="5" />
      <path d="M65 113c12-15 25-16 39-3m20-3c14-14 27-14 39 0" fill="none" stroke="#e9e5d9" strokeWidth="4" />
      <path d="M0 249c43-12 79-8 114 2s70 7 106-2v51H0Z" fill="#c6cbd3" />
      <path d="M22 237c17-7 32-7 47 0m90 0c15-7 30-7 46 0" stroke="#eff1e0" strokeWidth="3" />
      <SwordGlyph x={16} y={74} scale={0.5} />
      <SwordGlyph x={62} y={74} scale={0.5} />
      <SwordGlyph x={108} y={74} scale={0.5} />
      <SwordGlyph x={154} y={74} scale={0.5} />
      <SwordGlyph x={188} y={74} scale={0.5} />
    </g>
  ),
  'minor-2-5': (
    <g>
      <path d="M0 228 49 190l41 37 49-64 81 72v65H0Z" fill="#9aa7b7" />
      <path d="M36 180c22-29 55-38 99-25l40 43-39 37H65Z" fill="#9db6c0" />
      <path d="M50 179h118" stroke="#88745e" strokeWidth="5" />
      <path d="M61 171c13-12 25-17 40-16m21 0c17 0 32 7 45 20" fill="none" stroke="#f2ede0" strokeWidth="4" />
      <path d="M52 151c15 10 27 21 37 34m14-37c10 12 19 24 26 37m12-34c13 10 24 21 34 33" stroke="#907558" strokeWidth="5" />
      <path d="M56 213c11-13 24-18 39-16m41 0c14-2 27 3 38 16" fill="none" stroke="#d7b99b" strokeWidth="4" />
      <path d="M0 249c39-10 76-6 111 3s73 6 109-3v51H0Z" fill="#b8c9cf" />
      <path d="M18 264c18-6 35-5 52 2m82-1c18-7 35-8 52-2" stroke="#edf2e4" strokeWidth="3" />
      <path d="M23 103c11-10 21-12 32-5m108 2c10-8 21-7 31 4" fill="none" stroke="#fff8e7" strokeWidth="4" />
      <SwordGlyph x={27} y={82} scale={0.5} />
      <SwordGlyph x={62} y={82} scale={0.5} />
      <SwordGlyph x={97} y={82} scale={0.5} />
      <SwordGlyph x={132} y={82} scale={0.5} />
      <SwordGlyph x={167} y={82} scale={0.5} />
      <SwordGlyph x={192} y={82} scale={0.5} />
    </g>
  ),
  'minor-2-6': (
    <g>
      <path d="M0 230 44 194l42 35 49-63 85 74v62H0Z" fill="#9aa8b6" />
      <path d="M54 170c18-19 38-27 61-23m11 1c22-4 42 4 60 22" fill="none" stroke="#e6e4dc" strokeWidth="5" />
      <path d="M67 150c11-19 24-29 40-29 17 0 31 10 42 29l-10 33H78Z" fill="#7c8799" />
      <circle cx="107" cy="106" r="13" fill="#ce9d7c" />
      <path d="M93 106c-2-20 28-23 30-2l-9-6-8 4-8-4Z" fill="#5f5a5a" />
      <path d="M84 141 51 211m47-69 0 70m13-70 40 69m-15-72 60 66" stroke="#917456" strokeLinecap="round" strokeWidth="6" />
      <path d="M44 210c15-10 28-10 41 0m22 0c15-10 29-10 43 0" stroke="#d6c498" strokeWidth="4" />
      <path d="M0 254c43-12 80-8 114 2s72 7 106-3" fill="none" stroke="#ccd4d5" strokeWidth="5" />
      <path d="M18 242h55m82 0h47" stroke="#f1f1e4" strokeWidth="3" />
      <SwordGlyph x={12} y={85} scale={0.48} />
      <SwordGlyph x={39} y={85} scale={0.48} />
      <SwordGlyph x={66} y={85} scale={0.48} />
      <SwordGlyph x={93} y={85} scale={0.48} />
      <SwordGlyph x={120} y={85} scale={0.48} />
      <SwordGlyph x={147} y={85} scale={0.48} />
      <SwordGlyph x={174} y={85} scale={0.48} />
    </g>
  ),
  'minor-2-7': (
    <g>
      <path d="M0 231 48 192l43 38 46-62 83 72v62H0Z" fill="#9aa7b7" />
      <path d="M31 193c18-29 42-46 74-52m47 52c-19-29-43-46-75-52" fill="none" stroke="#828d9d" strokeWidth="5" />
      <path d="M82 153c18-17 38-18 57-5l10 49-33 23-43-25Z" fill="#d6d6d2" />
      <circle cx="98" cy="142" r="13" fill="#c99472" />
      <path d="M84 142c-2-20 28-23 30-2l-8-6-8 4-8-4Z" fill="#686165" />
      <path d="M82 163c-13 17-20 37-20 58m58-48 18 43" fill="none" stroke="#d0a07b" strokeWidth="7" />
      <path d="M43 225c15-8 30-10 46-5m42 0c16-5 31-3 46 5" fill="none" stroke="#8694a8" strokeWidth="5" />
      <path d="M0 254c45-11 81-7 115 2s71 8 105-2" fill="none" stroke="#c9d0d5" strokeWidth="4" />
      <path d="M26 235h45m83 0h42" stroke="#f0f0e2" strokeWidth="3" />
      <path d="M161 72c-15 8-22 20-20 36m4-22 13-8m-15 17 17-3" fill="none" stroke="#e8dfd2" strokeWidth="4" />
      <SwordGlyph x={16} y={79} scale={0.48} />
      <SwordGlyph x={43} y={79} scale={0.48} />
      <SwordGlyph x={70} y={79} scale={0.48} />
      <SwordGlyph x={97} y={79} scale={0.48} />
      <SwordGlyph x={124} y={79} scale={0.48} />
      <SwordGlyph x={151} y={79} scale={0.48} />
      <SwordGlyph x={178} y={79} scale={0.48} />
    </g>
  ),
  'minor-2-8': (
    <g>
      <path d="M0 233 45 194l45 36 47-63 83 73v62H0Z" fill="#9da8b7" />
      <path d="M0 248c40-12 78-8 112 2s72 8 108-3" fill="none" stroke="#e0e4e0" strokeWidth="5" />
      <path d="M65 140h90v45H65z" fill="#c9c6c3" />
      <path d="M78 128h63v13H78z" fill="#9a8777" />
      <path d="M91 126c7-10 15-13 24-11m-21 4 8-10 8 8" fill="none" stroke="#b7a16e" strokeWidth="4" />
      <circle cx="133" cy="108" r="11" fill="#d2a27e" />
      <path d="M120 108c-1-17 25-20 27-2l-7-5-7 4-7-4Z" fill="#5f5a5e" />
      <path d="M112 123c14-8 27-5 34 8l4 38-28 15-19-27Z" fill="#7f8995" />
      <path d="M111 152 89 179m46-22 14 26" stroke="#c99a79" strokeWidth="6" />
      <path d="M0 274c40-8 75-6 110 1s73 6 110-2" stroke="#eff0e5" strokeWidth="3" />
      <path d="M39 198h34m78 0h33" stroke="#8a96a7" strokeWidth="4" />
      <SwordGlyph x={18} y={75} scale={0.48} />
      <SwordGlyph x={44} y={75} scale={0.48} />
      <SwordGlyph x={70} y={75} scale={0.48} />
      <SwordGlyph x={96} y={75} scale={0.48} />
      <SwordGlyph x={122} y={75} scale={0.48} />
      <SwordGlyph x={148} y={75} scale={0.48} />
      <SwordGlyph x={174} y={75} scale={0.48} />
      <SwordGlyph x={200} y={75} scale={0.48} />
    </g>
  ),
  'minor-2-9': (
    <g>
      <path d="M0 230 47 192l41 37 49-63 83 72v64H0Z" fill="#8f9cae" />
      <path d="M54 150c17-17 37-26 59-25m9 0c22-1 42 8 59 25" fill="none" stroke="#c1c6cc" strokeWidth="5" />
      <path d="M62 158c15-13 32-18 51-16 19-2 36 3 51 16l-14 59H76Z" fill="#647082" />
      <circle cx="112" cy="133" r="14" fill="#c79472" />
      <path d="M97 133c-1-21 30-24 31-3l-8-6-8 4-8-4Z" fill="#4e4e59" />
      <path d="M83 179c16 7 28 18 37 33m0-31c12 6 22 14 31 25" stroke="#e0d2bc" strokeWidth="4" />
      <path d="M0 250c44-11 80-7 113 2s72 8 107-3" fill="none" stroke="#b6c1cb" strokeWidth="5" />
      <path d="M24 264c21-7 41-6 60 1m51 0c19-7 39-8 60-1" stroke="#e9ecdf" strokeWidth="3" />
      <path d="M51 108c9-10 18-10 27 0m70 0c9-10 18-10 27 0" fill="none" stroke="#f1e9d8" strokeWidth="3" />
      <SwordGlyph x={14} y={72} scale={0.45} />
      <SwordGlyph x={38} y={72} scale={0.45} />
      <SwordGlyph x={62} y={72} scale={0.45} />
      <SwordGlyph x={86} y={72} scale={0.45} />
      <SwordGlyph x={110} y={72} scale={0.45} />
      <SwordGlyph x={134} y={72} scale={0.45} />
      <SwordGlyph x={158} y={72} scale={0.45} />
      <SwordGlyph x={182} y={72} scale={0.45} />
      <SwordGlyph x={206} y={72} scale={0.45} />
    </g>
  ),
  'minor-2-10': (
    <g>
      <path d="M0 233 48 193l43 37 45-62 84 73v62H0Z" fill="#a0a9b5" />
      <path d="M0 252c44-12 79-8 112 2s72 8 108-2" fill="none" stroke="#c4ced0" strokeWidth="5" />
      <path d="M65 145c18-18 38-18 57 0l-8 53-39 16-22-30Z" fill="#e4d9c4" />
      <circle cx="96" cy="134" r="13" fill="#c99675" />
      <path d="M82 134c-1-20 27-22 29-2l-8-6-8 4-8-4Z" fill="#645d5d" />
      <path d="M81 160c-11 14-17 32-18 52m48-45 21 42" fill="none" stroke="#d0a17d" strokeWidth="6" />
      <path d="M127 173c12-19 25-25 39-19l12 25-20 17Z" fill="#d7d5d1" />
      <circle cx="158" cy="161" r="10" fill="#cf9d7c" />
      <path d="M148 161c0-16 22-18 24-2m-25 54 3 24m21-39 18 26" stroke="#8c775f" strokeWidth="5" />
      <path d="m53 109 8-12 8 12m81-3 8-12 8 12" fill="#f0d88e" />
      <path d="M26 269c38-8 72-5 106 2s62 5 88-2" stroke="#edf0e3" strokeWidth="3" />
      <SwordGlyph x={16} y={77} scale={0.48} angle={-22} />
      <SwordGlyph x={40} y={80} scale={0.48} angle={-13} />
      <SwordGlyph x={64} y={83} scale={0.48} angle={-7} />
      <SwordGlyph x={88} y={84} scale={0.48} />
      <SwordGlyph x={112} y={84} scale={0.48} angle={7} />
      <SwordGlyph x={136} y={83} scale={0.48} angle={13} />
      <SwordGlyph x={160} y={80} scale={0.48} angle={22} />
      <SwordGlyph x={184} y={77} scale={0.48} angle={29} />
      <SwordGlyph x={197} y={103} scale={0.48} angle={36} />
      <SwordGlyph x={27} y={103} scale={0.48} angle={-36} />
    </g>
  ),
  'minor-2-11': (
    <g>
      <path d="M0 230 45 193l43 37 51-64 81 73v63H0Z" fill="#a0a9b7" />
      <path d="M25 215c20-31 48-47 84-49m21 0c33 2 60 18 80 49" fill="none" stroke="#aebbc4" strokeWidth="5" />
      <path d="M43 177c15-22 38-32 68-29l31 26-18 36H58Z" fill="#e5ddd0" />
      <path d="M60 171c22 6 41 18 59 35" stroke="#89785f" strokeWidth="6" />
      <circle cx="104" cy="128" r="14" fill="#c99472" />
      <path d="M89 128c-1-21 29-23 31-2l-8-6-8 4-8-4Z" fill="#4e545e" />
      <path d="M94 150c-7 14-13 30-16 49m43-49 21 39" stroke="#a08265" strokeWidth="6" />
      <path d="M0 249c44-11 80-7 113 2s73 7 107-2" stroke="#d2d7d9" strokeWidth="5" />
      <path d="M18 264c22-6 43-5 63 2m61-1c19-7 39-8 60-2" stroke="#f0efe2" strokeWidth="3" />
      <path d="M136 106c12-15 26-18 42-9m-29 2 12-10 12 9" fill="none" stroke="#f3e8d3" strokeWidth="4" />
      <SwordGlyph x={161} y={165} scale={0.62} />
    </g>
  ),
  'minor-2-12': (
    <g>
      <path d="M30 237 71 200l42 30 46-62 33 29v70H30Z" fill="#9da9b7" />
      <path d="M36 168h147v76H36z" fill="#827b82" />
      <path d="M29 160h161v13H29zm15 73v-40m123 40v-40" stroke="#d3b77f" strokeWidth="7" />
      <path d="M68 221c4-31 19-49 42-49s38 18 42 49Z" fill="#c2c5c6" />
      <path d="M76 183c11-14 22-21 34-21s24 7 35 21l-13 18H88Z" fill="#f0e5d1" />
      <circle cx="110" cy="128" r="15" fill="#c99776" />
      <path d="M94 128c-2-23 32-26 34-3l-9-7-8 5-9-5-6 10Z" fill="#52515b" />
      <path d="M100 113c8-12 24-14 34-3m-31-5 8-10 9 9" fill="none" stroke="#e2c887" strokeWidth="4" />
      <path d="M93 113v-25m0 0 16 8m-15 31v27" stroke="#d5b77b" strokeWidth="4" />
      <path d="M62 173c-16-7-28-5-39 7m135-7c15-7 28-5 40 7" fill="none" stroke="#e6e3d8" strokeWidth="4" />
      <path d="M47 251h127" stroke="#d2d9dc" strokeWidth="4" />
      <SwordGlyph x={154} y={171} scale={0.62} />
    </g>
  ),
  'minor-2-13': (
    <g>
      <path d="M0 230 49 192l42 37 47-63 82 73v62H0Z" fill="#9aa7b8" />
      <path d="M39 176h143v81H39z" fill="#8b7e7b" />
      <path d="M31 168h159v13H31zm16 77v-42m122 42v-42" stroke="#d8c28e" strokeWidth="7" />
      <path d="M72 233c4-34 19-53 40-53 22 0 38 19 42 53Z" fill="#636f83" />
      <path d="M79 198c9-15 20-22 33-22s24 7 33 22l-12 17H91Z" fill="#e7ddca" />
      <circle cx="111" cy="136" r="16" fill="#c99473" />
      <path d="M94 136c-2-25 34-28 36-3l-9-7-9 5-9-5-7 10Z" fill="#54525c" />
      <path d="M101 119c9-13 24-14 35-2m-32-7 9-11 9 10" fill="none" stroke="#e7ce8c" strokeWidth="5" />
      <path d="M104 120v-30m14 31 24 17m-26-15-25 16" fill="none" stroke="#d9c48e" strokeWidth="4" />
      <path d="M53 182c-16-12-31-12-44 0m134 0c16-12 31-12 44 0" fill="none" stroke="#879aad" strokeWidth="5" />
      <path d="M58 261h108" stroke="#dce2df" strokeWidth="4" />
      <SwordGlyph x={146} y={171} scale={0.62} />
      <PentacleGlyph x={142} y={181} scale={0.62} />
    </g>
  ),

  'minor-3-0': (
    <g>
      <path d="M0 236 47 194l43 36 48-64 82 73v61H0Z" fill="#a6b69b" />
      <path d="M12 70c14-15 32-17 51-7 14 7 22 18 25 32-21-11-43-9-67 1Z" fill="#fffdf3" />
      <path d="M78 96c20 9 36 23 45 43m-38-33c16 8 29 20 36 34" fill="none" stroke="#a5c596" strokeWidth="4" />
      <path d="M109 199V86" stroke="#987658" strokeWidth="7" />
      <circle cx="109" cy="103" r="29" fill="none" stroke="#d9be7e" strokeWidth="6" />
      <path d="M75 194c-20-24-25-49-14-71 22 8 35 28 34 57m48 14c20-24 25-49 14-71-22 8-35 28-34 57" fill="none" stroke="#75a979" strokeWidth="5" />
      <path d="M94 95c7-10 15-12 24-6m-20 3 8-8 8 8m-14 24 10-12 10 12" fill="none" stroke="#80a66e" strokeWidth="4" />
      <path d="M0 261c43-12 79-9 113 1s71 7 107-2" fill="none" stroke="#d4dfc4" strokeWidth="5" />
      <path d="M28 242c15-8 30-8 45 0m83 0c14-8 29-8 44 0" stroke="#f4efda" strokeWidth="3" />
      <PentacleGlyph x={96} y={88} scale={0.9} />
    </g>
  ),
  'minor-3-1': (
    <g>
      <path d="M0 231 47 193l43 36 47-63 83 73v61H0Z" fill="#a7b49b" />
      <path d="M0 243c43-12 79-8 113 2s72 7 107-3" fill="none" stroke="#b5c5a6" strokeWidth="6" />
      <path d="M50 144c18-19 38-28 61-28s43 9 61 28l-18 42H68Z" fill="#d7c8a7" />
      <circle cx="109" cy="109" r="13" fill="#c89573" />
      <path d="M95 109c-2-20 27-22 29-2l-8-6-8 4-8-4Z" fill="#6b6058" />
      <path d="M62 156c17-16 32-23 49-23s33 7 50 23m-49-37c-2-26 8-41 29-46 18 5 27 19 25 42" fill="none" stroke="#7f9970" strokeWidth="5" />
      <path d="M97 136c6-9 14-13 24-13m-18 5 10-8 10 8" fill="none" stroke="#e0c989" strokeWidth="4" />
      <path d="M68 181 51 215m105-34 18 34" stroke="#917557" strokeWidth="5" />
      <path d="M73 221c13-7 26-7 39 0m12 0c14-7 27-7 40 0" stroke="#ecf0dd" strokeWidth="3" />
      <path d="M27 263c31-8 59-6 85 2s58 7 83-1" fill="none" stroke="#e4dfc9" strokeWidth="4" />
      <PentacleGlyph x={37} y={73} scale={0.62} />
      <PentacleGlyph x={155} y={73} scale={0.62} />
    </g>
  ),
  'minor-3-2': (
    <g>
      <path d="M0 231 46 192l44 37 49-63 81 72v62H0Z" fill="#a7b59d" />
      <path d="M0 248c45-12 79-8 113 2s72 8 107-3" fill="none" stroke="#b8c8ac" strokeWidth="6" />
      <path d="M52 202c16-29 34-43 57-45m17 1c24 2 42 16 58 44" fill="none" stroke="#73936c" strokeWidth="5" />
      <path d="M49 139c11-22 29-33 57-33s46 11 58 33l-13 47H62Z" fill="#e0c28e" />
      <circle cx="105" cy="101" r="13" fill="#cd9b78" />
      <path d="M91 101c-2-20 28-22 30-2l-9-6-8 4-8-4Z" fill="#70625b" />
      <path d="M73 139c12 8 24 12 36 12m-4-25 0 16m28-22 14 18" fill="none" stroke="#f0e5d0" strokeWidth="5" />
      <path d="M43 182c10-14 22-20 35-18m-21 6 10-11 10 10m58-5c14-3 26 2 36 15" fill="none" stroke="#8baa7d" strokeWidth="4" />
      <path d="M0 263c41-9 78-5 112 3s72 5 108-3" stroke="#e8ecd8" strokeWidth="4" />
      <path d="M28 222c14-7 27-7 40 0m86 0c14-7 27-7 40 0" stroke="#f5f0df" strokeWidth="3" />
      <PentacleGlyph x={28} y={88} scale={0.52} />
      <PentacleGlyph x={95} y={71} scale={0.52} />
      <PentacleGlyph x={162} y={88} scale={0.52} />
    </g>
  ),
  'minor-3-3': (
    <g>
      <path d="M0 226 45 190l43 39 48-64 84 73v62H0Z" fill="#9fad9a" />
      <path d="M57 147c16-18 34-27 55-27s39 9 55 27l-13 54H70Z" fill="#bcae93" />
      <path d="M68 160h88m-72-14c11-11 24-17 39-17s28 6 39 17" fill="none" stroke="#8c8c76" strokeWidth="5" />
      <circle cx="111" cy="105" r="13" fill="#c99777" />
      <path d="M97 105c-2-20 28-22 30-2l-8-6-8 4-8-4Z" fill="#74645a" />
      <path d="M88 188c12-17 27-26 45-26 17 0 31 9 42 26l-15 24H102Z" fill="#e0c392" />
      <path d="M93 173c-13-13-17-27-12-41 14-2 24 7 28 25m23-1c8-18 19-26 33-23 2 16-4 29-18 39" fill="#839579" />
      <path d="M82 203c-17 11-28 25-35 42m108-43c19 10 31 24 39 41" fill="none" stroke="#d2b37e" strokeWidth="5" />
      <path d="M0 255c44-11 78-8 111 2s74 7 109-3" fill="none" stroke="#d4dfc8" strokeWidth="5" />
      <path d="M21 238h49m80 0h48" stroke="#f4efdb" strokeWidth="3" />
      <PentacleGlyph x={51} y={167} scale={0.52} />
      <PentacleGlyph x={79} y={167} scale={0.52} />
      <PentacleGlyph x={107} y={167} scale={0.52} />
      <PentacleGlyph x={135} y={167} scale={0.52} />
    </g>
  ),
  'minor-3-4': (
    <g>
      <path d="M0 230 48 192l42 37 47-63 83 72v62H0Z" fill="#a3b09b" />
      <path d="M40 177c12-24 34-35 63-33l30 34-26 27H53Z" fill="#b7a794" />
      <path d="M118 177c14-24 36-32 63-24l21 29-25 25h-42Z" fill="#c8b19c" />
      <circle cx="76" cy="128" r="12" fill="#c99676" />
      <circle cx="153" cy="131" r="12" fill="#d0a07c" />
      <path d="M63 128c-1-19 26-21 27-2m50 5c-1-19 26-21 27-2" fill="#665d58" />
      <path d="M65 146 50 207m94-57 25 56" stroke="#d5a17b" strokeWidth="6" />
      <path d="M75 152c8-15 18-22 30-20m31 1c12 0 22 7 31 20" fill="none" stroke="#eef0df" strokeWidth="4" />
      <path d="M31 218c17-9 33-9 49 0m54 0c17-9 33-9 50 0" fill="none" stroke="#c0c99f" strokeWidth="4" />
      <path d="M0 256c45-11 79-8 112 2s73 8 108-3" stroke="#e8ead9" strokeWidth="4" />
      <PentacleGlyph x={34} y={88} scale={0.52} />
      <PentacleGlyph x={73} y={88} scale={0.52} />
      <PentacleGlyph x={112} y={88} scale={0.52} />
      <PentacleGlyph x={151} y={88} scale={0.52} />
      <PentacleGlyph x={190} y={88} scale={0.52} />
    </g>
  ),
  'minor-3-5': (
    <g>
      <path d="M0 232 45 194l43 35 49-62 83 72v61H0Z" fill="#a3b29a" />
      <path d="M44 220c17-24 36-36 58-35m19 0c22 0 42 12 59 35" fill="none" stroke="#7f9b74" strokeWidth="5" />
      <path d="M57 151c14-18 29-25 46-23 17 2 31 11 42 27l-12 39H69Z" fill="#d3aa86" />
      <circle cx="82" cy="122" r="12" fill="#c89472" />
      <circle cx="134" cy="128" r="12" fill="#d1a17e" />
      <path d="M69 122c-1-19 26-21 27-2m25 8c-1-19 26-21 27-2" fill="#73615a" />
      <path d="M63 154c14 4 27 13 39 25m31-24c-7 13-14 21-23 27" stroke="#f0dfc4" strokeWidth="4" />
      <path d="M74 174c10-12 21-17 33-17m15 2c13 0 24 5 35 17" fill="none" stroke="#80a078" strokeWidth="4" />
      <path d="M38 226c16-9 31-9 47 0m55 0c17-9 32-9 49 0" stroke="#e8ead8" strokeWidth="3" />
      <path d="M0 260c42-10 77-7 111 2s73 6 109-3" stroke="#c8d4b8" strokeWidth="5" />
      <PentacleGlyph x={18} y={89} scale={0.48} />
      <PentacleGlyph x={53} y={89} scale={0.48} />
      <PentacleGlyph x={88} y={89} scale={0.48} />
      <PentacleGlyph x={123} y={89} scale={0.48} />
      <PentacleGlyph x={158} y={89} scale={0.48} />
      <PentacleGlyph x={193} y={89} scale={0.48} />
    </g>
  ),
  'minor-3-6': (
    <g>
      <path d="M0 230 46 194l43 35 49-63 82 72v62H0Z" fill="#9eaf97" />
      <path d="M52 184c11-30 31-47 60-49m15 0c29 2 49 19 60 49" fill="none" stroke="#829b73" strokeWidth="5" />
      <path d="M80 131c-10-16-7-30 9-39 17 10 20 24 7 40m36 0c-12-18-9-33 9-44 18 12 20 27 5 45" fill="#759977" />
      <path d="M60 220c16-20 34-30 54-29m14 0c21-1 39 9 55 29" fill="none" stroke="#b29a70" strokeWidth="5" />
      <path d="M48 214c-16-9-22-21-16-34 15-2 25 8 26 25m122 9c16-9 22-21 16-34-15-2-25 8-26 25" fill="#e4d7be" />
      <path d="M0 248c44-11 79-8 112 2s72 7 108-3" fill="none" stroke="#c7d4b8" strokeWidth="5" />
      <path d="M39 231c19-9 36-8 53 1m35-1c18-9 36-9 54 0" stroke="#f1efdc" strokeWidth="3" />
      <path d="M82 108c10-7 20-7 30 0m11 0c10-7 20-7 30 0" fill="none" stroke="#f5e4c3" strokeWidth="4" />
      <PentacleGlyph x={16} y={93} scale={0.48} />
      <PentacleGlyph x={47} y={93} scale={0.48} />
      <PentacleGlyph x={78} y={93} scale={0.48} />
      <PentacleGlyph x={109} y={93} scale={0.48} />
      <PentacleGlyph x={140} y={93} scale={0.48} />
      <PentacleGlyph x={171} y={93} scale={0.48} />
      <PentacleGlyph x={88} y={201} scale={0.48} />
    </g>
  ),
  'minor-3-7': (
    <g>
      <path d="M0 229 45 192l42 38 50-64 83 72v62H0Z" fill="#a3b39a" />
      <path d="M31 117h153v13H31zM47 130v106m122-106v106" stroke="#8d7558" strokeWidth="5" />
      <path d="M52 148c19-10 35-9 50 3m18 0c18-12 34-13 52-3" fill="none" stroke="#d5c9ab" strokeWidth="4" />
      <path d="M38 186c19-10 39-10 58 1m31 0c21-11 40-11 59 0" fill="none" stroke="#8eaa86" strokeWidth="5" />
      <path d="M0 247c44-12 79-8 113 2s72 7 107-3" fill="none" stroke="#d0dabc" strokeWidth="5" />
      <path d="M61 216c13-7 26-7 39 0m19 0c13-7 26-7 39 0" stroke="#eff0dc" strokeWidth="3" />
      <path d="M31 94c12-14 24-15 37-4m84-2c12-11 25-10 36 4" fill="none" stroke="#f8efdc" strokeWidth="4" />
      <path d="M19 260h48m86 0h49" stroke="#94a782" strokeWidth="3" />
      <PentacleGlyph x={20} y={78} scale={0.48} />
      <PentacleGlyph x={46} y={78} scale={0.48} />
      <PentacleGlyph x={72} y={78} scale={0.48} />
      <PentacleGlyph x={98} y={78} scale={0.48} />
      <PentacleGlyph x={124} y={78} scale={0.48} />
      <PentacleGlyph x={150} y={78} scale={0.48} />
      <PentacleGlyph x={176} y={78} scale={0.48} />
    </g>
  ),
  'minor-3-8': (
    <g>
      <path d="M0 235 45 193l44 39 49-63 82 72v59H0Z" fill="#a8b59b" />
      <path d="M31 97h159v14H31zM47 111v112m126-112v112" stroke="#8f775c" strokeWidth="6" />
      <path d="M59 106v109m30-109v109m31-109v109m30-109v109" stroke="#ae8c67" strokeWidth="4" />
      <path d="M0 250c44-11 79-8 112 2s73 8 108-2" fill="none" stroke="#c9d6bc" strokeWidth="5" />
      <path d="M34 220c15-10 31-10 47 0m54 0c16-10 31-10 47 0" fill="none" stroke="#eff0dc" strokeWidth="4" />
      <path d="M21 78c12-11 25-11 38 0m103 0c13-11 26-11 38 0" fill="none" stroke="#fff7e4" strokeWidth="4" />
      <path d="M66 184c12-6 24-6 36 0m19 0c12-6 24-6 36 0" stroke="#799675" strokeWidth="4" />
      <path d="M53 241h118" stroke="#e4dfc8" strokeWidth="3" />
      <PentacleGlyph x={15} y={89} scale={0.48} />
      <PentacleGlyph x={40} y={89} scale={0.48} />
      <PentacleGlyph x={65} y={89} scale={0.48} />
      <PentacleGlyph x={90} y={89} scale={0.48} />
      <PentacleGlyph x={115} y={89} scale={0.48} />
      <PentacleGlyph x={140} y={89} scale={0.48} />
      <PentacleGlyph x={165} y={89} scale={0.48} />
      <PentacleGlyph x={190} y={89} scale={0.48} />
    </g>
  ),
  'minor-3-9': (
    <g>
      <path d="M0 235 46 194l42 37 48-63 84 73v59H0Z" fill="#9eae99" />
      <path d="M34 218c13-31 36-49 70-54m15 0c33 5 56 23 69 54" fill="none" stroke="#7c9b70" strokeWidth="6" />
      <path d="M47 211c12-24 28-37 48-39m32 0c21 2 37 15 49 39" fill="none" stroke="#cfb982" strokeWidth="4" />
      <path d="M0 249c41-12 78-8 112 2s72 7 108-3" fill="none" stroke="#c7d4b8" strokeWidth="5" />
      <path d="M60 231c14-8 28-8 43 0m13 0c15-8 29-8 44 0" stroke="#f1efdc" strokeWidth="3" />
      <path d="M81 137c9-13 19-20 33-20 13 0 23 7 32 20m-59 0c7 8 16 12 27 12m20-12c-7 8-16 12-27 12" fill="none" stroke="#8ca17c" strokeWidth="4" />
      <path d="M23 227c11-12 22-17 35-14m106 0c13-3 24 2 35 14" stroke="#e4dbbd" strokeWidth="3" />
      <path d="M38 98c12-13 25-14 38-2m70-1c13-12 26-11 38 2" fill="none" stroke="#fff5df" strokeWidth="4" />
      <PentacleGlyph x={17} y={96} scale={0.45} />
      <PentacleGlyph x={42} y={96} scale={0.45} />
      <PentacleGlyph x={67} y={96} scale={0.45} />
      <PentacleGlyph x={92} y={96} scale={0.45} />
      <PentacleGlyph x={117} y={96} scale={0.45} />
      <PentacleGlyph x={142} y={96} scale={0.45} />
      <PentacleGlyph x={167} y={96} scale={0.45} />
      <PentacleGlyph x={192} y={96} scale={0.45} />
      <PentacleGlyph x={101} y={185} scale={0.45} />
    </g>
  ),
  'minor-3-10': (
    <g>
      <path d="M0 232 48 192l42 38 49-64 81 72v62H0Z" fill="#b2b99b" />
      <path d="M0 250c42-11 79-8 113 2s72 7 107-3" fill="none" stroke="#d1d8bc" strokeWidth="5" />
      <path d="M72 134c15-15 35-17 54-5l13 46-31 23-44-26Z" fill="#e2c88e" />
      <circle cx="96" cy="121" r="13" fill="#ca9977" />
      <path d="M82 121c-2-20 27-22 29-2l-8-6-8 4-8-4Z" fill="#746158" />
      <path d="M79 143c-10 18-14 36-13 57m45-45 25 42" stroke="#d09d78" strokeWidth="6" />
      <path d="M115 170c13-13 27-18 42-15m-38 8 24-16" fill="none" stroke="#78996f" strokeWidth="4" />
      <circle cx="156" cy="148" r="14" fill="#d9bd7d" stroke="#8e795a" strokeWidth="3" />
      <path d="M148 148h16m-8-8v16" stroke="#f7ebc7" strokeWidth="2" />
      <path d="M28 218c18-9 35-8 52 1m62 0c17-9 34-10 51-2" stroke="#eef0db" strokeWidth="3" />
      <path d="M22 266h174" stroke="#859a70" strokeWidth="4" />
      <PentacleGlyph x={17} y={88} scale={0.45} />
      <PentacleGlyph x={42} y={74} scale={0.45} />
      <PentacleGlyph x={67} y={64} scale={0.45} />
      <PentacleGlyph x={92} y={59} scale={0.45} />
      <PentacleGlyph x={117} y={59} scale={0.45} />
      <PentacleGlyph x={142} y={64} scale={0.45} />
      <PentacleGlyph x={167} y={74} scale={0.45} />
      <PentacleGlyph x={192} y={88} scale={0.45} />
      <PentacleGlyph x={55} y={165} scale={0.45} />
      <PentacleGlyph x={160} y={165} scale={0.45} />
    </g>
  ),
  'minor-3-11': (
    <g>
      <path d="M0 231 46 194l44 37 48-63 82 72v60H0Z" fill="#a7b59d" />
      <path d="M39 194c14-28 40-43 78-43 35 0 61 15 75 43l-20 29H59Z" fill="#d7d2c2" />
      <path d="M44 199c22-9 42-9 62 0m20 0c20-9 40-9 62 0" fill="none" stroke="#91a27e" strokeWidth="5" />
      <circle cx="111" cy="118" r="14" fill="#c99473" />
      <path d="M96 118c-2-21 30-24 32-3l-9-6-9 4-8-4Z" fill="#665c58" />
      <path d="M74 156c12-21 25-31 38-31s26 10 38 31l-12 44H86Z" fill="#e2bb86" />
      <path d="M94 147c-14-13-19-28-14-43 15 0 24 10 27 29m20 0c5-19 14-29 29-29 5 15 0 30-14 43" fill="#73916d" />
      <path d="M70 222c20-10 40-10 59 0m10 0c18-10 37-10 56 0" stroke="#f0efdc" strokeWidth="4" />
      <path d="M0 253c43-11 78-7 112 2s73 7 108-2" stroke="#c8d3b9" strokeWidth="5" />
      <path d="M84 82c10-11 21-12 32-3m-21-5 10-9 10 8m11 6c11-9 22-8 31 3" fill="none" stroke="#f7edda" strokeWidth="4" />
      <PentacleGlyph x={150} y={175} scale={0.62} />
    </g>
  ),
  'minor-3-12': (
    <g>
      <path d="M0 232 49 192l42 39 48-64 81 73v60H0Z" fill="#a0ae98" />
      <path d="M30 180h159v77H30z" fill="#b18e70" />
      <path d="M23 172h173v13H23zm18 72v-43m137 43v-43" stroke="#ddc288" strokeWidth="7" />
      <path d="M63 233c4-35 21-55 47-55s43 20 47 55Z" fill="#9eaa8c" />
      <path d="M71 198c11-16 24-24 39-24s28 8 39 24l-14 19H85Z" fill="#e0c69a" />
      <circle cx="110" cy="132" r="16" fill="#c99675" />
      <path d="M93 132c-2-25 34-28 36-3l-9-7-9 5-9-5-7 10Z" fill="#645a55" />
      <path d="M102 116c8-13 22-16 34-6m-29 2 9-10 10 8" fill="none" stroke="#edd38f" strokeWidth="4" />
      <path d="M65 178c-19-10-33-9-45 4m140-4c20-10 35-9 49 4" fill="none" stroke="#7e9b6f" strokeWidth="5" />
      <path d="M45 260h131" stroke="#e9ecd8" strokeWidth="4" />
      <PentacleGlyph x={89} y={177} scale={0.62} />
      <path d="M88 115c-5-10-4-18 5-24 10 5 12 13 4 22m22 0c-3-11 1-18 11-21 8 7 7 15-2 23" fill="#88a17b" />
    </g>
  ),
  'minor-3-13': (
    <g>
      <path d="M0 231 49 193l42 37 47-62 82 71v62H0Z" fill="#9ba98f" />
      <path d="M41 165h138v91H41z" fill="#9c876b" />
      <path d="M34 157h152v14H34zm16 87v-45m120 45v-45" stroke="#d3b97f" strokeWidth="7" />
      <path d="M73 233c4-34 19-53 42-53s38 19 42 53Z" fill="#7b8b73" />
      <path d="M81 196c10-15 21-22 34-22s24 7 34 22l-13 18H94Z" fill="#dfc796" />
      <circle cx="115" cy="133" r="17" fill="#c99473" />
      <path d="M97 133c-2-26 35-29 37-3l-10-8-9 5-9-5-7 11Z" fill="#5e5853" />
      <path d="M99 115c9-14 24-16 37-5m-31 1 10-11 10 9" fill="none" stroke="#ebd28f" strokeWidth="5" />
      <path d="M109 116V84m-9 7 9-12 9 12m13 35 20 16m-42-16-23 16" stroke="#dfc68a" strokeWidth="4" />
      <path d="M48 184c-15-10-28-9-41 3m145-3c17-10 31-9 44 3" fill="none" stroke="#819770" strokeWidth="5" />
      <path d="M58 260h122" stroke="#e5ead7" strokeWidth="4" />
    </g>
  ),
};

function CupGlyph({ x, y, scale = 0.6 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M2 2h22v9c0 10-5 15-11 15S2 21 2 11Z" fill="#e7bd8e" stroke="#99765f" strokeWidth="2" />
      <path d="M5 5h16v6c0 7-3 10-8 10s-8-3-8-10Z" fill="#f3e5c7" />
      <path d="M24 5h5v7c0 5-3 8-7 8m-8 6v8m-7 0h14" fill="none" stroke="#99765f" strokeLinecap="round" strokeWidth="2" />
    </g>
  );
}

function PentacleGlyph({ x, y, scale = 0.6 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx="14" cy="14" r="12" fill="#ecd49a" stroke="#997a50" strokeWidth="2" />
      <path d="m14 4 3 7 8 .5-6 5 2 8-7-4-7 4 2-8-6-5 8-.5Z" fill="#fff3cf" stroke="#a1845b" strokeWidth="1.5" />
    </g>
  );
}

function SwordGlyph({
  x,
  y,
  scale = 0.6,
  angle = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  angle?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle} 14 16) scale(${scale})`}>
      <path d="m14 1 6 19-6 5-6-5Z" fill="#e4e6e6" stroke="#847861" strokeWidth="1.5" />
      <path d="M14 5v16" stroke="#fffdf3" strokeWidth="1.5" />
      <path d="M4 23h20m-10 0v7m-6 2h12" fill="none" stroke="#99765f" strokeLinecap="round" strokeWidth="3" />
    </g>
  );
}

const SUIT_SKIES = ['#f3e6cf', '#dcebe5', '#e1e7f2', '#e5ecd9'] as const;

export const MINOR_ARCANA_ARTWORK_IDS = Object.keys(MINOR_SCENES).sort();

export function getMinorArcanaRankLabel(cardId: string): string {
  const rankIndex = Number(cardId.slice(cardId.lastIndexOf('-') + 1));
  return MINOR_ARCANA_RANK_LABELS[rankIndex] ?? '';
}

export function MinorArcanaArtwork({
  cardId,
  cardName,
  reversed,
}: {
  cardId: string;
  cardName: string;
  reversed: boolean;
}) {
  const suitIndex = Number(cardId.split('-')[1]);
  const skyGradientId = `minor-sky-${cardId}`;
  const paperFilterId = `minor-paper-${cardId}`;

  return (
    <svg
      viewBox="0 0 220 300"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label={`Minh họa watercolor riêng cho ${cardName}`}
    >
      <defs>
        <linearGradient id={skyGradientId} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor={SUIT_SKIES[suitIndex] ?? '#e9e3ef'} />
          <stop offset="100%" stopColor="#fff8eb" />
        </linearGradient>
        <filter id={paperFilterId}>
          <feTurbulence baseFrequency=".025" numOctaves="2" seed={suitIndex + 3} type="fractalNoise" />
          <feDisplacementMap in="SourceGraphic" scale="1.5" />
        </filter>
      </defs>
      <rect width="220" height="300" fill={`url(#${skyGradientId})`} />
      <path d="M0 103c40-20 76-11 111-2s70 15 109-5v83H0Z" fill="#fffdf4" filter={`url(#${paperFilterId})`} opacity=".24" />
      <path d="M0 271c46-11 83-8 119 1s69 7 101-2v30H0Z" fill="#e9e2d4" opacity=".34" />
      <g transform={reversed ? 'rotate(180 110 150)' : undefined}>
        {MINOR_SCENES[cardId]}
      </g>
    </svg>
  );
}
