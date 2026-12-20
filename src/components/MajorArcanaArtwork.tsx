import type { ReactNode } from 'react';

export const MAJOR_ARCANA_NUMERALS = [
  '0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
  'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI',
] as const;

const SKY_WASHES: Readonly<Record<string, string>> = {
  'major-0': '#f7eecb',
  'major-1': '#eadcf4',
  'major-2': '#d9e3f3',
  'major-3': '#f5dce2',
  'major-4': '#e8dfd2',
  'major-5': '#eee5cb',
  'major-6': '#f8e2e4',
  'major-7': '#d8e6f4',
  'major-8': '#e0edda',
  'major-9': '#d9e5ed',
  'major-10': '#f3e8cd',
  'major-11': '#e8e1f1',
  'major-12': '#dcebed',
  'major-13': '#e3e1e9',
  'major-14': '#d9eeeb',
  'major-15': '#e5d9e9',
  'major-16': '#d8dfe9',
  'major-18': '#d9def0',
  'major-19': '#f5e6aa',
  'major-20': '#f4dfd4',
  'major-21': '#e3e6f3',
};

function getScene(cardId: string): ReactNode {
  switch (cardId) {
    case 'major-0':
      return (
        <g>
          <path d="M0 224 54 187l34 29 44-50 88 64v70H0Z" fill="#9eb1a2" opacity=".62" />
          <path d="M0 261c48-16 89-11 129 1s65 3 91-8v46H0Z" fill="#c8d6bd" />
          <path d="m60 126 80 7m-68-8 8-11 12 9" fill="none" stroke="#9d775b" strokeLinecap="round" strokeWidth="5" />
          <path d="M94 111c-10 4-16 17-17 33l-8 38 24 11 22-26-6-44c-2-9-8-14-15-12Z" fill="#ed9c87" />
          <path d="m81 144-17 27 12 5 15-18m17-10 16 22-10 7-14-14" fill="none" stroke="#f4c18e" strokeLinecap="round" strokeWidth="8" />
          <path d="m91 185-12 33m31-31 16 29" fill="none" stroke="#687b87" strokeLinecap="round" strokeWidth="9" />
          <circle cx="97" cy="104" r="13" fill="#c88f70" />
          <path d="M85 104c0-17 25-18 28-2l-8-4-7 5-12-2Z" fill="#715b62" />
          <path d="m56 127 23-8m-23 8-8-8m8 8-8 8" fill="none" stroke="#8c6b59" strokeLinecap="round" strokeWidth="3" />
          <path d="M141 251c11-10 23-9 30-3l11 8-11 3-10 11-13-3-7-8Z" fill="#f6eee0" />
          <circle cx="171" cy="251" r="8" fill="#b68e70" />
          <path d="m173 248 3-2m-11 0-5-5m13 12 8 1" stroke="#705f56" strokeLinecap="round" strokeWidth="2" />
          <path d="M32 63c9-8 20-5 24 3-9 4-19 4-24-3Zm148 19c7-8 17-8 23-1-8 6-16 7-23 1Z" fill="#fffdf3" opacity=".75" />
        </g>
      );
    case 'major-1':
      return (
        <g>
          <rect x="35" y="236" width="150" height="28" rx="4" fill="#bd8f77" />
          <path d="M47 228h127v12H47z" fill="#e1bb91" />
          <path d="M97 104c-13 8-18 25-17 50l-15 58h87l-22-58c2-26-6-43-19-50Z" fill="#e68b83" />
          <path d="m85 132-28 37 10 8 28-27m25-18 26 36-9 8-30-28" fill="none" stroke="#f1c291" strokeLinecap="round" strokeWidth="8" />
          <circle cx="113" cy="91" r="14" fill="#d2a27c" />
          <path d="M98 91c-2-18 27-23 31-4l-9-5-8 5-13-1Z" fill="#65566a" />
          <path d="M108 80c0-20 8-29 8-29s9 10 8 29" fill="none" stroke="#efcf83" strokeLinecap="round" strokeWidth="4" />
          <path d="M51 218v-29m35 29v-31m38 31v-29m35 29v-30" stroke="#cb956f" strokeWidth="5" />
          <path d="M58 187c-10-12-8-21 1-27 9 6 11 15-1 27Zm33 1c-12-12-10-22 0-29 10 7 11 17 0 29Z" fill="#a0bd91" />
          <path d="M124 188c-10-12-9-21 1-28 10 7 10 17-1 28Zm34 0c-11-11-9-21 1-28 9 7 10 17-1 28Z" fill="#a0bd91" />
          <path d="m57 227 7-13 7 13m26 0 7-13 7 13m25 0 7-13 7 13" fill="#f7e8b3" stroke="#8d7b79" strokeLinejoin="round" strokeWidth="2" />
          <path d="m116 232 9-9 9 9-9 9z" fill="#9bb6d5" />
          <path d="M109 218c-8-7-6-13 0-16 6 3 7 9 0 16Z" fill="#b9a2c9" />
        </g>
      );
    case 'major-2':
      return (
        <g>
          <path d="M34 79V243m152-164v164" stroke="#777b91" strokeWidth="13" />
          <path d="M28 75h25v12H28zm152 0h25v12h-25z" fill="#ede2cf" />
          <path d="M49 85h122v108c-16 19-30 27-61 27s-48-9-61-27Z" fill="#c4b8d7" opacity=".72" />
          <path d="M76 236c-3-28 3-58 20-73l33 2c18 20 24 44 19 71Z" fill="#5f708d" />
          <path d="m72 180 28-17 25 3 24 18-11 14-24-12-26 13Z" fill="#eee8dd" />
          <circle cx="113" cy="125" r="15" fill="#d5aa8b" />
          <path d="M95 127c-7-31 44-34 40-2l-9-10-9 3-8-9-7 12Z" fill="#474861" />
          <path d="M100 121c9-8 22-8 29 0" fill="none" stroke="#f3e7d2" strokeWidth="4" />
          <path d="M100 224c4-17 20-24 34-17v17" fill="#eee5d9" />
          <path d="M104 224v-12m7 12v-15m8 15v-15m8 15v-11" stroke="#d19ba2" strokeWidth="2" />
          <path d="M178 208a16 16 0 1 1-6-12 12 12 0 1 0 6 12Z" fill="#f4df9a" />
          <path d="M66 51c18-21 60-27 92-8-26-8-49-2-63 13Z" fill="#fffdf4" opacity=".75" />
        </g>
      );
    case 'major-3':
      return (
        <g>
          <path d="M22 248c15-19 34-26 57-18m62 9c22-17 42-16 64-5v42H22Z" fill="#9ebd9f" />
          <path d="M58 229c4-33 12-58 23-75l67 1c14 18 20 42 17 74l-22 20H80Z" fill="#d88f9d" />
          <path d="M75 162c8-20 19-31 35-31s30 10 38 30l-21 20-28-3Z" fill="#f2d4d1" />
          <circle cx="110" cy="112" r="16" fill="#d5a681" />
          <path d="M93 112c-2-28 39-32 40-3l-8-7-9 4-8-7-7 10Z" fill="#9e705d" />
          <path d="M99 98c-3-16 22-25 34-11l-5 14" fill="#f1d493" stroke="#f7e7b5" strokeWidth="3" />
          <path d="M75 179c-19 4-28 20-25 40l23 13m78-52c20 5 29 19 28 39l-23 14" fill="none" stroke="#ecc9bf" strokeLinecap="round" strokeWidth="11" />
          <path d="M71 234c17 10 60 14 92 0" fill="none" stroke="#f7ede0" strokeWidth="6" />
          <path d="M56 272c18-18 36-18 54-3 15-19 34-19 54-2" fill="none" stroke="#e0b569" strokeWidth="4" />
          <path d="m114 200 15 13-15 14-15-14z" fill="#f3d9d3" stroke="#bd817f" strokeWidth="2" />
          <path d="M115 202c7-9 15-6 15 0-1 6-15 12-15 12s-14-6-15-12c0-6 8-9 15 0Z" fill="#c96f7c" />
          <path d="M34 259c8-16 15-25 24-28m121 27c-7-15-15-23-23-27" fill="none" stroke="#789d74" strokeWidth="3" />
        </g>
      );
    case 'major-4':
      return (
        <g>
          <path d="M0 230 52 192l29 31 44-60 95 69v68H0Z" fill="#9cabb2" opacity=".72" />
          <rect x="42" y="166" width="137" height="91" rx="9" fill="#ae7468" />
          <path d="M32 158h157v17H32zm13 97v-50m131 50v-50" stroke="#d9b37c" strokeWidth="9" />
          <path d="M66 239c0-33 11-57 43-59 31 2 44 26 44 59Z" fill="#6c7f87" />
          <path d="m76 197 31-17 31 17-13 19h-35Z" fill="#e1b979" />
          <circle cx="110" cy="126" r="17" fill="#c99979" />
          <path d="M91 125c-3-28 39-34 40-3l-9-5-9 4-9-6-7 10Z" fill="#6a5a55" />
          <path d="M94 116c3-10 8-15 16-15s14 5 17 15" fill="none" stroke="#d8ba83" strokeWidth="4" />
          <path d="M95 103c-11-15-24-10-21 0 3 9 11 12 21 9m30-9c11-15 24-10 21 0-3 9-11 12-21 9" fill="none" stroke="#b88d65" strokeWidth="5" />
          <path d="M80 236v29m59-29v29" stroke="#d6b17e" strokeWidth="8" />
          <circle cx="110" cy="225" r="9" fill="#ecd294" />
          <path d="M109 219v-29m-8 9 8-10 8 10" fill="none" stroke="#e9cf93" strokeWidth="4" />
          <path d="m40 145 7-10 7 10m118 0 7-10 7 10" fill="#d8c8a9" />
        </g>
      );
    case 'major-5':
      return (
        <g>
          <path d="M36 73v164m148-164v164" stroke="#b88f7e" strokeWidth="16" />
          <path d="M27 67h34v15H27zm132 0h34v15h-34z" fill="#e8d8c0" />
          <path d="M55 231c0-45 18-72 55-72s55 27 55 72Z" fill="#bd777c" />
          <path d="M67 184c9-22 24-34 43-34s35 12 44 34l-22 20h-45Z" fill="#f0ddbd" />
          <circle cx="111" cy="112" r="17" fill="#d2a281" />
          <path d="M92 112c-4-29 39-34 40-2l-9-7-10 4-8-8-7 12Z" fill="#66575e" />
          <path d="M96 98c6-11 24-12 31 0" fill="none" stroke="#e5c779" strokeWidth="5" />
          <path d="M102 142v-32m19 32v-32m-25 0h31m-31 10h31" stroke="#f2dc9e" strokeWidth="3" />
          <path d="M68 246c-13-9-18-22-12-30 9 1 16 12 12 30Zm85 0c13-9 18-22 12-30-9 1-16 12-12 30Z" fill="#d6c6a9" />
          <path d="m95 239 16-15 16 15-16 17z" fill="#d4aa79" />
          <path d="m94 252 17-16 17 16" fill="none" stroke="#eee3ca" strokeWidth="3" />
          <path d="M75 266h72" stroke="#e6d9bf" strokeWidth="5" />
        </g>
      );
    case 'major-6':
      return (
        <g>
          <path d="M0 232 55 194l34 24 44-54 87 70v66H0Z" fill="#9eb79f" opacity=".72" />
          <path d="M32 170c7-23 13-38 25-53m0 53c0-22 8-38 20-49m-27 41c-14-12-19-24-16-37m55 65c3-29 12-45 26-55m-14 40c12-12 22-18 33-17" fill="none" stroke="#72916f" strokeLinecap="round" strokeWidth="5" />
          <path d="M42 133c-10-12-9-24 0-31 13 3 19 14 12 27m65 30c-7-17-1-29 12-33 11 7 11 20-2 31" fill="#e7a885" />
          <path d="M126 45c10-16 25-23 41-17 13 5 20 17 22 33-16-10-34-12-53-5Z" fill="#e5a89e" />
          <circle cx="153" cy="57" r="11" fill="#d3a27f" />
          <path d="M141 55c0-17 24-19 25-3l-8-4-7 4-6-4" fill="#75625c" />
          <path d="M134 47c-14-11-25-10-34 2m-4 4c-15-9-26-8-35 3m105-9c15-10 26-8 35 4" fill="none" stroke="#fff5e8" strokeLinecap="round" strokeWidth="5" />
          <path d="M94 48c7-19 21-29 36-27 16 1 28 13 32 33-14-9-29-12-45-7Z" fill="#e6a8a0" />
          <path d="M104 69c5 17 8 28 9 43m40-40c-3 18-8 30-14 40" fill="none" stroke="#f5d8a1" strokeWidth="4" />
          <path d="M86 147c-2-25 5-39 24-42 20 3 28 18 26 41l-14 54H93Z" fill="#d98786" />
          <path d="M142 147c-1-25 7-40 25-42 19 3 27 18 24 41l-14 55h-28Z" fill="#91a9c5" />
          <circle cx="108" cy="96" r="12" fill="#d6a585" />
          <circle cx="166" cy="96" r="12" fill="#d0a07e" />
          <path d="M95 94c-1-18 28-21 27-1l-9-5-7 4Zm58 0c-1-18 27-21 27-1l-9-5-8 4Z" fill="#715d58" />
          <path d="m105 202-8 30m61-28-7 29" stroke="#f1d7bc" strokeLinecap="round" strokeWidth="7" />
          <path d="M82 251c15-5 28-7 43-2m16-2c16-7 29-8 44-3" stroke="#eff4e5" strokeWidth="3" />
          <path d="M31 256c7-17 14-25 24-30m125 31c-7-16-14-24-23-29" fill="none" stroke="#668f70" strokeWidth="4" />
        </g>
      );
    case 'major-7':
      return (
        <g>
          <path d="M0 227 54 199l35 25 53-68 78 71v73H0Z" fill="#8196ac" opacity=".7" />
          <path d="M45 239h132l-18 21H61Z" fill="#c39b77" />
          <path d="M68 223c1-43 18-69 43-69s43 26 43 69Z" fill="#667a91" />
          <path d="M85 176c13-16 40-16 54 0l-7 31H92Z" fill="#eee0bf" />
          <circle cx="111" cy="129" r="15" fill="#c99472" />
          <path d="M95 129c-2-27 33-31 36-4l-9-7-8 4-8-6-7 11Z" fill="#5d5a60" />
          <path d="M98 121c8-13 27-12 31 0" fill="none" stroke="#e2c47f" strokeWidth="4" />
          <path d="M109 111v-18m-16 5 6-15m20 15-6-15m-12 18 9-21 8 21" fill="none" stroke="#e5cf9e" strokeWidth="3" />
          <path d="M48 213c18-10 33-10 48-1m31 0c16-9 32-9 48 0" fill="none" stroke="#eee4d0" strokeWidth="4" />
          <path d="M61 253c10-7 20-7 30 0m41 0c11-7 22-7 33 0" fill="none" stroke="#8b7162" strokeWidth="3" />
          <path d="M75 236c8 2 15 8 19 16m54-16c-8 2-15 8-19 16" fill="none" stroke="#dfc18d" strokeWidth="3" />
          <path d="M61 231c-9-13-2-23 12-22 11 1 19 9 20 19-9 5-20 6-32 3Zm67 0c8-13 2-23-12-22-11 1-19 9-20 19 9 5 20 6 32 3Z" fill="#eee7d8" stroke="#8b8178" strokeWidth="2" />
          <path d="M69 230c4-5 10-5 14 0m48 0c4-5 10-5 14 0m-68-8 4 1m57-1 4 1" fill="none" stroke="#6d686d" strokeLinecap="round" strokeWidth="2" />
          <path d="M69 237h14m57 0h14" stroke="#bca784" strokeWidth="3" />
        </g>
      );
    case 'major-8':
      return (
        <g>
          <path d="M0 237c31-21 60-18 91-4s69 16 129-8v75H0Z" fill="#a9c49f" />
          <path d="M67 236c5-38 21-62 47-62s42 24 47 62Z" fill="#e8a7a2" />
          <path d="M88 187c9-16 18-23 28-23s20 7 28 23l-16 19h-25Z" fill="#f1dfd0" />
          <circle cx="115" cy="138" r="14" fill="#d5a681" />
          <path d="M100 138c-2-24 31-27 31-3l-9-7-7 4-8-6-5 10Z" fill="#806b64" />
          <path d="M101 127c5-13 24-15 30-1" fill="none" stroke="#f1d897" strokeWidth="4" />
          <path d="M96 218c-13 6-20 17-23 32m65-31c13 6 20 17 23 32" fill="none" stroke="#e4b996" strokeLinecap="round" strokeWidth="8" />
          <path d="M83 253c13 10 48 13 64 0" fill="none" stroke="#f5e7d0" strokeWidth="5" />
          <path d="M100 111c8-10 23-10 31 0-8 9-23 9-31 0Z" fill="none" stroke="#d8bf82" strokeWidth="3" />
          <path d="M77 261c10-15 19-20 29-17m20 0c11-3 21 3 29 17" fill="none" stroke="#f3dfaf" strokeWidth="3" />
          <path d="M27 256c6-19 13-29 24-36m136 36c-6-19-13-29-24-36" fill="none" stroke="#6f9c73" strokeWidth="4" />
          <circle cx="50" cy="233" r="5" fill="#e5a89e" />
          <circle cx="170" cy="231" r="5" fill="#e5a89e" />
          <path d="M107 216c12-17 36-20 49-7l15 19-13 20-28 4-27-13Z" fill="#d4a36f" />
          <path d="M143 213c3-18 17-24 29-16 10 8 10 22 2 33l-19 3Z" fill="#d8ae7f" />
          <path d="M145 201c-2-11 4-18 12-17 8 1 12 9 9 17m7 4c10-4 16 2 14 10-2 7-10 10-17 6" fill="#d8ae7f" stroke="#a57f63" strokeWidth="2" />
          <path d="M155 214c4-4 9-4 13 0m-7 9 5 3" fill="none" stroke="#6a5a55" strokeLinecap="round" strokeWidth="2.5" />
          <path d="M114 239c5 9 15 13 26 12m21-35 6 8m-22 29-2 16m24-22 8 12" fill="none" stroke="#a57f63" strokeLinecap="round" strokeWidth="3" />
          <path d="M133 210c-9-8-18-9-27-3m31-2c5-10 13-14 23-12" fill="none" stroke="#f0d7b3" strokeLinecap="round" strokeWidth="4" />
        </g>
      );
    case 'major-9':
      return (
        <g>
          <path d="m0 252 45-56 38 31 50-83 87 111v45H0Z" fill="#92a5b1" />
          <path d="M0 266c42-14 75-8 109 1s70 5 111-8v41H0Z" fill="#d3dadd" />
          <path d="M79 151c12-23 30-32 48-25 19 8 27 32 25 75l-11 40H83l-12-41Z" fill="#69758c" />
          <path d="m79 163 23-33 27 4 25 31-20 14-29-10-27 15Z" fill="#d5d9d9" />
          <circle cx="113" cy="112" r="14" fill="#bc987d" />
          <path d="M98 112c-3-22 27-25 30-4l-9-6-8 4-8-5-4 9Z" fill="#767276" />
          <path d="M151 99c-13-18-2-35 15-29 12 6 13 25 2 37Z" fill="#f1d88f" stroke="#fff1ba" strokeWidth="4" />
          <path d="M163 94 141 117m22-23v34m0-34 23 23m-23-23 3-31" stroke="#fff7df" strokeLinecap="round" strokeWidth="3" />
          <path d="M89 223 73 265m59-43 18 42" stroke="#a27e5e" strokeLinecap="round" strokeWidth="6" />
          <path d="M79 244c17 8 42 8 64 0" fill="none" stroke="#ecdfc9" strokeWidth="4" />
          <path d="m55 279 17-22 14 22m59 0 16-22 15 22" fill="#f2f0e9" opacity=".75" />
        </g>
      );
    case 'major-10':
      return (
        <g>
          <circle cx="110" cy="155" r="73" fill="#d9ba84" opacity=".38" />
          <circle cx="110" cy="155" r="61" fill="none" stroke="#a67f67" strokeWidth="10" />
          <circle cx="110" cy="155" r="47" fill="none" stroke="#f5e7c9" strokeWidth="3" />
          <path d="m110 103 14 27 30 4-22 20 6 30-28-15-28 15 6-30-22-20 30-4z" fill="#e6d39e" stroke="#9a7a69" strokeWidth="3" />
          <path d="M110 94v122m-61-61h122m-104-43 86 86m0-86-86 86" stroke="#a98168" strokeWidth="3" />
          <path d="M19 54c14-13 31-13 42 0v30H19zm140 0c12-13 28-13 42 0v30h-42z" fill="#b2bfd2" />
          <path d="M20 247c14-13 31-13 42 0v29H20zm139 0c12-13 28-13 42 0v29h-42z" fill="#c3a7ad" />
          <path d="M29 73c6 7 14 8 22 0m117 0c6 7 14 8 22 0M30 265c7-7 14-7 22 0m117 0c7-7 14-7 22 0" fill="none" stroke="#f6efdb" strokeWidth="3" />
          <path d="m110 91 5 9-5 8-5-8zm-70 64 10-5 8 5-8 5zm135 0 10-5 8 5-8 5zm-65 61 5 9-5 8-5-8z" fill="#f3dc9c" />
        </g>
      );
    case 'major-11':
      return (
        <g>
          <path d="M32 80h24v167H32zm132 0h24v167h-24z" fill="#a88e89" />
          <path d="M25 75h38v13H25zm132 0h38v13h-38z" fill="#e5d5c1" />
          <path d="M68 237c0-34 15-52 43-52s43 18 43 52Z" fill="#bf828c" />
          <path d="M79 196c13-15 29-21 47-15l17 19-15 14H92Z" fill="#e9deca" />
          <circle cx="111" cy="127" r="15" fill="#d0a17e" />
          <path d="M95 126c-3-27 34-29 34-2l-9-7-8 4-9-6-5 11Z" fill="#615b62" />
          <path d="M110 109v-21m-9 4h18m-9 0v16m0 13v59" fill="none" stroke="#e4c978" strokeWidth="4" />
          <path d="M75 239v28m72-28v28" stroke="#a77f68" strokeWidth="6" />
          <path d="M51 132h30m-15-15v32m-18-17c4-11 27-11 36 0-8 11-29 11-36 0Z" fill="none" stroke="#86747b" strokeWidth="3" />
          <path d="M141 132h30m-15-15v32m-18-17c4-11 27-11 36 0-8 11-29 11-36 0Z" fill="none" stroke="#86747b" strokeWidth="3" />
          <path d="M108 179 101 166l9-10 9 10-7 13" fill="#e4c978" />
          <path d="m96 251 29-29m-27 4 25 25m-27-25-3 9m30 7 9 2m-30-13-2-9m22 31 8-2" fill="none" stroke="#d4aa79" strokeLinecap="round" strokeWidth="4" />
          <circle cx="98" cy="225" r="5" fill="#d4aa79" />
          <circle cx="123" cy="250" r="5" fill="#d4aa79" />
        </g>
      );
    case 'major-12':
      return (
        <g>
          <rect x="48" y="82" width="124" height="16" rx="4" fill="#916c5b" />
          <path d="M62 98v149" stroke="#a77e68" strokeWidth="8" />
          <path d="M84 113c13-12 37-11 50 1l-6 44-27 21-26-22Z" fill="#83a6a7" />
          <path d="M92 124c-2-9-1-17 5-24m26 25c7-8 12-15 13-22" fill="none" stroke="#eac08d" strokeLinecap="round" strokeWidth="7" />
          <path d="M94 158c-4 18 2 34 17 46l17-17-14-32Z" fill="#e2ad87" />
          <path d="M105 203v-40m0 0-19-20m19 20 24-19" fill="none" stroke="#b17e66" strokeLinecap="round" strokeWidth="7" />
          <path d="M95 144c-10-4-17-10-19-19 10-7 21-3 29 9m15 17c10-4 18-11 22-21" fill="none" stroke="#e2ad87" strokeLinecap="round" strokeWidth="7" />
          <circle cx="110" cy="219" r="13" fill="#cf9e7d" />
          <path d="M95 220c-1 20 28 21 29 0l-9 5-8-4-8 4Z" fill="#6c6262" />
          <circle cx="110" cy="229" r="24" fill="none" stroke="#f3da91" strokeWidth="4" opacity=".85" />
          <path d="M74 239h73m-69 12h65" stroke="#9c775f" strokeWidth="4" />
          <path d="M31 70c20-12 38-12 55 0m48 0c21-12 39-12 56 0" fill="none" stroke="#fffdf3" strokeWidth="4" opacity=".75" />
        </g>
      );
    case 'major-13':
      return (
        <g>
          <path d="M0 219 49 186l38 34 47-60 86 73v67H0Z" fill="#a8a3a8" />
          <path d="M26 179c19-20 67-22 106-11l21 24-20 19H61Z" fill="#efe9db" />
          <path d="M39 180c12-14 26-18 40-13l18 13-9 17H48Zm91-12c13-16 33-20 52-11 13 7 17 20 12 35l-33 13-29-17Z" fill="#f3eee1" />
          <path d="M51 201c-1 18 1 36 4 55m38-56-1 55m63-69c13 10 18 23 14 39m-42-34c4 19 3 39 1 58" fill="none" stroke="#9da2a8" strokeWidth="4" />
          <path d="M30 179c17-17 37-18 56-6m69-10c17-11 35-8 48 6" fill="none" stroke="#ddd9d2" strokeWidth="5" />
          <path d="M64 117c17-17 40-16 54 0l15 54-16 52H68l-15-52Z" fill="#4e4b61" />
          <path d="m62 147 33-22 32 18 20 44-22 12-28-25-23 25-26-12Z" fill="#eee8db" />
          <circle cx="95" cy="103" r="15" fill="#ece7df" />
          <path d="M80 104c-4-22 27-27 32-6l-9-8-8 6-9-1Z" fill="#46424f" />
          <path d="M78 221 59 258m65-37 18 37" stroke="#554f5d" strokeWidth="8" />
          <path d="M89 222h18m-9-8v18" stroke="#c6a86e" strokeWidth="4" />
          <path d="M57 81V39m0 0 37 10-37 12m0-16 37 10" fill="none" stroke="#9c856f" strokeWidth="3" />
          <path d="M57 39c14-13 29-11 37 0-10 12-23 13-37 0Z" fill="#efe7d9" stroke="#9c856f" strokeWidth="2" />
          <path d="M49 259c8-15 17-20 27-22m100 22c-8-15-17-20-27-22" fill="none" stroke="#7b906e" strokeWidth="4" />
          <circle cx="177" cy="98" r="20" fill="#f0d99a" opacity=".85" />
          <path d="M174 98h6m-3-3v6" stroke="#a98870" strokeWidth="2" />
        </g>
      );
    case 'major-14':
      return (
        <g>
          <path d="M0 222 40 186l46 36 49-64 85 65v77H0Z" fill="#9eb7b2" opacity=".7" />
          <path d="M75 222c2-43 14-68 37-68 24 0 37 25 38 68Z" fill="#e7d9c2" />
          <path d="M81 190c9-18 18-27 31-27s23 9 32 27l-14 16h-36Z" fill="#c68b87" />
          <circle cx="112" cy="128" r="14" fill="#d4a681" />
          <path d="M97 128c-3-24 29-28 31-4l-8-7-8 4-8-6-4 11Z" fill="#74666b" />
          <path d="M106 113c2-13 13-22 25-19m-20 23c-5-13-14-19-25-17" fill="none" stroke="#f1dfaa" strokeLinecap="round" strokeWidth="4" />
          <path d="m83 185-27 26 8 8 33-19m42-15 31 24-8 9-34-18" fill="none" stroke="#d5a27f" strokeLinecap="round" strokeWidth="6" />
          <path d="M72 209c16 9 27 8 41-1 14 10 28 10 43 1" fill="none" stroke="#a2c9c4" strokeWidth="4" />
          <path d="m78 222 9 29m64-29-9 29" stroke="#e6d4bd" strokeWidth="7" />
          <path d="M95 255c9 8 22 8 32 0" fill="none" stroke="#78a8a1" strokeWidth="3" />
          <path d="M44 255c8-12 17-18 27-20m94 20c-8-12-17-18-27-20" fill="none" stroke="#729b75" strokeWidth="4" />
          <path d="M49 206h21v16H49zm83 0h21v16h-21z" fill="#d9b67f" stroke="#997a62" strokeWidth="2" />
          <path d="M71 211c17 2 26 7 34 15m-4-5 4 5-7 1m30-16c-17 2-26 7-34 15" fill="none" stroke="#91c5c0" strokeLinecap="round" strokeWidth="3" />
          <path d="M99 223c-1 7 4 9 10 10m8-10c1 7-4 9-10 10" fill="none" stroke="#91c5c0" strokeWidth="2" />
        </g>
      );
    case 'major-15':
      return (
        <g>
          <path d="M0 246 47 213l37 28 43-60 93 65v52H0Z" fill="#776c82" opacity=".72" />
          <path d="M52 237c4-34 23-53 58-53s54 19 58 53Z" fill="#73566f" />
          <path d="M70 196c13-20 25-30 41-30s31 10 44 30l-24 20H94Z" fill="#c18d82" />
          <path d="M86 126c-6-31 42-38 49-5l-8 50-18 15-19-16Z" fill="#bd8c70" />
          <path d="M93 121c-2-31 37-34 40-5l-10-9-9 5-8-8-7 13Z" fill="#4c4457" />
          <path d="m90 117-13-21 23 10m31 10 14-21-24 10" fill="#a67672" stroke="#6d5268" strokeWidth="4" />
          <path d="M105 100c5-5 16-5 21 0" stroke="#f1d896" strokeWidth="3" />
          <path d="M105 139h3m12 0h3m-12 12 5 3" stroke="#60495b" strokeLinecap="round" strokeWidth="3" />
          <path d="M56 258c13-22 29-27 47-12m16 0c18-15 34-10 47 12" fill="none" stroke="#58495f" strokeWidth="7" />
          <path d="M72 248c7 12 17 18 31 17m43-17c-7 12-17 18-31 17" fill="none" stroke="#d4a37e" strokeWidth="5" />
          <path d="M95 251h-3m37 0h-3" stroke="#e6cd91" strokeWidth="2" />
          <path d="M109 183v-20m-16 18 16 12 17-12" fill="none" stroke="#f0d58f" strokeWidth="3" />
          <path d="M39 234c8-22 24-29 39-18 9 8 8 24-1 34Zm104 16c-5-23 2-36 19-37 15 1 23 14 23 35Z" fill="#c89578" />
          <circle cx="61" cy="220" r="9" fill="#d3a17e" />
          <circle cx="164" cy="221" r="9" fill="#d3a17e" />
          <path d="M53 218c-2-13 17-15 18-2m85 0c-2-13 17-15 18-2" fill="none" stroke="#665363" strokeWidth="3" />
          <path d="M75 235c13-7 19-8 27-6m26 0c8-2 14-1 27 6M62 233l49 15 50-15" fill="none" stroke="#dfbf89" strokeWidth="2.5" />
        </g>
      );
    case 'major-16':
      return (
        <g>
          <path d="M0 220 49 186l43 37 44-64 84 68v71H0Z" fill="#8a94a8" />
          <path d="M66 183V85l45-27 45 27v98l-45 34Z" fill="#b77e78" />
          <path d="m66 85 45-27 45 27-45 28Z" fill="#e0b783" />
          <path d="M111 113v104m-38-83 38 25 37-25m-74 47 37 25 37-25" fill="none" stroke="#e8c28c" strokeWidth="4" />
          <path d="m111 26 8 37 28 16-27 8 1 39-12-30-27 16 18-28-24-16 31 3Z" fill="#f8e4a6" stroke="#fff5cf" strokeWidth="3" />
          <path d="M102 105 85 139m41-28 20 34m-39-22-27 42m51-25 22 35" stroke="#f1c486" strokeWidth="4" />
          <circle cx="91" cy="188" r="8" fill="#d6a17f" />
          <path d="M84 195 73 224m20-26 13 20" stroke="#e8d9cb" strokeWidth="7" />
          <circle cx="141" cy="181" r="8" fill="#c99576" />
          <path d="m135 188 3 34m8-34 18 25" stroke="#d9c9b9" strokeWidth="7" />
          <path d="m76 72 8 6m59-8 8 6m-76 21 8 6m60-6 8 6" stroke="#f5d9a1" strokeWidth="4" />
        </g>
      );
    case 'major-18':
      return (
        <g>
          <path d="M0 225 48 174l34 40 32-54 42 55 29-42 35 49v75H0Z" fill="#71809a" />
          <path d="M24 173h25v71H24zm147 0h25v71h-25z" fill="#b7a9a7" />
          <path d="M18 167h37v10H18zm147 0h37v10h-37z" fill="#e5d6bd" />
          <path d="M79 173c-5-46 17-76 34-88 17 12 39 42 34 88-19-17-49-17-68 0Z" fill="#e9e4dc" />
          <path d="M92 130c9-13 22-18 39-15-9 11-23 17-39 15Z" fill="#8589a4" />
          <circle cx="119" cy="126" r="7" fill="#68708c" />
          <path d="M0 251c35-13 72-12 109 1s75 13 111-1v49H0Z" fill="#9bb6ba" />
          <path d="M29 247c9-22 25-31 40-23 11 8 10 27-1 37Zm165 0c-9-22-25-31-40-23-11 8-10 27 1 37Z" fill="#d7c6bb" />
          <path d="M40 232c9 8 17 8 25 0m119 0c-9 8-17 8-25 0" stroke="#76666a" strokeWidth="3" />
          <path d="M100 248c1-19 16-25 25-14 6 10 0 22-13 30-11-2-16-7-12-16Z" fill="#c48877" />
          <path d="M19 273c21-7 40-6 59 1m67 0c20-7 39-8 58-1" stroke="#e8f0e4" strokeWidth="3" />
          <path d="M67 66c4-15 14-23 27-23m48 0c12 5 19 14 21 26" fill="none" stroke="#fffdf4" strokeWidth="4" />
        </g>
      );
    case 'major-19':
      return (
        <g>
          <circle cx="111" cy="91" r="47" fill="#f3d878" opacity=".92" />
          <path d="M110 26v14m0 101v14M45 91h14m101 0h14M65 45l10 10m72 72 10 10m0-92-10 10m-72 72-10 10" stroke="#e8bd68" strokeWidth="5" />
          <path d="M0 248c42-20 76-13 111 2s74 16 109-1v51H0Z" fill="#b6ce9c" />
          <path d="M61 252c6-33 21-50 50-50s45 17 51 50Z" fill="#e7a5a0" />
          <circle cx="111" cy="183" r="15" fill="#d6a27c" />
          <path d="M97 184c-1-23 28-26 30-2l-9-7-8 4-8-6-4 11Z" fill="#a0775d" />
          <path d="M86 226c16 9 35 9 51 0m-48 18c15 8 30 8 45 0" fill="none" stroke="#f4e3c9" strokeWidth="5" />
          <path d="M64 253h95" stroke="#d4a56e" strokeWidth="4" />
          <path d="M171 251c-14-13-17-27-9-40 14 7 20 22 9 40Zm10-17c0-16 9-26 22-28 2 15-6 26-22 28Z" fill="#719b6f" />
          <circle cx="40" cy="235" r="9" fill="#e7c26e" />
          <path d="m40 223-3 12 3 12 3-12zM28 235h24" stroke="#fff3c9" strokeWidth="2" />
          <path d="M41 249c10-19 27-25 44-18l20 18-12 21H50Z" fill="#f4eee0" />
          <path d="M81 234c-3-16 5-24 17-23 12 2 16 12 11 25m-29-4c-10-8-15-19-11-28 11 4 18 13 18 26" fill="#f4eee0" stroke="#a98c77" strokeWidth="2" />
          <path d="M54 263v19m25-18v19m31-18v19" stroke="#8c7869" strokeWidth="4" />
          <path d="M87 238c7 3 13 3 19 0" fill="none" stroke="#ad8674" strokeWidth="2" />
          <path d="M105 232v18" stroke="#d6b87d" strokeWidth="3" />
        </g>
      );
    case 'major-20':
      return (
        <g>
          <rect x="44" y="244" width="132" height="35" rx="8" fill="#8e9ba8" />
          <path d="M54 239h112v12H54z" fill="#c4a797" />
          <path d="M69 245c0-15 10-22 20-22s20 7 20 22m6 0c0-15 10-22 20-22s20 7 20 22" fill="#d9b8a5" stroke="#f3e6d6" strokeWidth="4" />
          <path d="M53 210c8-26 27-37 54-32 27-5 46 6 54 32-18-12-36-16-54-12-18-4-36 0-54 12Z" fill="#d69c88" />
          <path d="M111 39c22 8 34 23 32 47-3 23-20 35-32 46-13-11-30-23-33-46-3-24 11-40 33-47Z" fill="#f4d893" />
          <path d="m111 61 4 14 15 1-12 9 4 14-11-8-12 8 5-14-12-9 15-1z" fill="#fff9dc" />
          <path d="M111 126v31m-15-13 15 13 15-13m-29 1-11 13m50-13 11 13" fill="none" stroke="#e3c278" strokeWidth="4" />
          <path d="M86 153c-19-11-39-5-45 13m96-13c19-11 39-5 45 13" fill="none" stroke="#f6e5c3" strokeWidth="4" />
          <path d="M34 170c14-12 27-12 40 0m74 0c14-12 27-12 40 0" fill="none" stroke="#d9b494" strokeWidth="3" />
          <circle cx="69" cy="195" r="10" fill="#c7967a" />
          <circle cx="153" cy="195" r="10" fill="#c7967a" />
          <path d="M62 208c10-9 20-9 30 0m44 0c10-9 20-9 30 0" fill="none" stroke="#dfb69b" strokeWidth="7" />
          <path d="M129 91 169 68l-13 22 17-5-35 24 12-22Z" fill="#d8ad78" stroke="#9f8169" strokeWidth="2" />
          <path d="M164 69v-20" stroke="#9f8169" strokeWidth="4" />
          <path d="M111 66c-15-14-34-16-51-7-13 7-20 19-20 36 15-12 32-17 51-13Z" fill="#ead6c3" />
          <path d="M52 79c15-8 30-7 44 2m17-12c15-14 34-16 51-7 13 7 20 19 20 36-15-12-32-17-51-13" fill="none" stroke="#fff5e4" strokeLinecap="round" strokeWidth="4" />
          <circle cx="111" cy="81" r="12" fill="#d2a27e" />
          <path d="M98 81c-2-19 26-21 27-3l-8-6-7 4-7-4Z" fill="#796866" />
        </g>
      );
    case 'major-21':
      return (
        <g>
          <ellipse cx="111" cy="157" rx="57" ry="99" fill="none" stroke="#85a784" strokeWidth="12" />
          <path d="M72 88c13-17 26-26 39-27m-37 56c15-13 28-19 38-17m-36 72c15-9 27-13 38-11m-34 63c11-12 22-19 34-19m56-57c-14-13-27-19-38-17m36 74c-14-9-26-13-37-11m33 63c-12-12-22-19-34-19" fill="none" stroke="#c1cc9a" strokeLinecap="round" strokeWidth="5" />
          <path d="M79 143c4-21 18-33 32-33s28 12 32 33l-5 44c-7 17-17 27-27 27-11 0-21-10-28-27Z" fill="#9b8bb1" />
          <path d="M90 128c7-10 15-15 21-15s15 5 21 15m-42 64 21 12 20-12" fill="none" stroke="#f4dfc2" strokeWidth="5" />
          <circle cx="111" cy="95" r="13" fill="#d5a584" />
          <path d="M97 96c-2-22 28-25 29-2l-8-6-8 4-8-5Z" fill="#6a5a63" />
          <path d="M89 136 65 124m69 0 24 12M93 194l-19 20m55-20 19 20" fill="none" stroke="#d7b39c" strokeLinecap="round" strokeWidth="5" />
          <path d="M54 148 42 126m12 22 12-22m93 22-12-22m12 22 12-22" stroke="#c49c71" strokeWidth="4" />
          <path d="M105 153c4-9 9-9 13 0l-7 9Z" fill="#f2d68c" />
          <path d="M73 80c-14-13-28-12-38-1m112 1c14-13 28-12 38-1m-118 136c-14 13-28 12-38 1m118-1c14 13 28 12 38 1" fill="none" stroke="#fffdf1" strokeWidth="4" />
          <path d="M15 66c10-14 28-14 38 0-10 14-28 14-38 0Z" fill="#e1c595" />
          <circle cx="34" cy="61" r="9" fill="#c99776" />
          <path d="M20 60c4-10 20-11 27-1m-11 7 4 2" fill="none" stroke="#756268" strokeWidth="2" />
          <path d="M167 66c9-14 27-14 38 0-11 14-29 14-38 0Z" fill="#c6d1de" />
          <path d="M178 68c3-10 11-15 19-15m-17 20 13-5" fill="none" stroke="#7b8294" strokeWidth="3" />
          <path d="M14 246c11-14 29-14 40 0-11 14-29 14-40 0Z" fill="#c99776" />
          <path d="m18 240 8 7 8-7 8 7 8-7" fill="none" stroke="#725c5c" strokeWidth="2" />
          <path d="M167 246c10-14 28-14 39 0-11 14-29 14-39 0Z" fill="#d5aa8b" />
          <path d="M179 241c-5 6-5 12 0 17m6-17c-5 6-5 12 0 17m6-17c-5 6-5 12 0 17" fill="none" stroke="#76666a" strokeWidth="2" />
        </g>
      );
    default:
      return null;
  }
}

export function MajorArcanaArtwork({
  cardId,
  cardName,
  reversed,
}: {
  cardId: string;
  cardName: string;
  reversed: boolean;
}) {
  const index = Number(cardId.slice('major-'.length));
  const skyGradientId = `major-sky-wash-${cardId}`;
  const paperFilterId = `major-paper-wash-${cardId}`;

  return (
    <svg
      viewBox="0 0 220 300"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label={`Minh họa watercolor riêng cho ${cardName}`}
    >
      <defs>
        <linearGradient id={skyGradientId} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor={SKY_WASHES[cardId] ?? '#e9e3ef'} />
          <stop offset="100%" stopColor="#fff7e8" />
        </linearGradient>
        <filter id={paperFilterId}>
          <feTurbulence baseFrequency=".025" numOctaves="2" seed={index + 2} type="fractalNoise" />
          <feDisplacementMap in="SourceGraphic" scale="2" />
        </filter>
      </defs>
      <rect width="220" height="300" fill={`url(#${skyGradientId})`} />
      <path d="M0 108c38-23 68-14 103-3s73 17 117-7v96H0Z" fill="#fffdf4" filter={`url(#${paperFilterId})`} opacity=".22" />
      <path d="M0 269c47-12 88-12 128-1s63 12 92 2v30H0Z" fill="#e9e1d4" opacity=".34" />
      <g transform={reversed ? 'rotate(180 110 150)' : undefined}>
        {getScene(cardId)}
      </g>
    </svg>
  );
}
