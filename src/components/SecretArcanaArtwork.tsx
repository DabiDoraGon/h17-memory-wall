import { useId } from 'react';
import type { SecretArcanaId } from '../types/secretArcana';

export const SECRET_KNOWLEDGE_STAR_PATH =
  'M20 1.5 25.1 14.2 38.8 15.2 28.1 23.8 31.7 37 20 29.5 8.3 37 11.9 23.8 1.2 15.2 14.9 14.2Z';

function KnowledgeStar({
  x,
  y,
  size,
  glowId,
  className,
}: {
  x: number;
  y: number;
  size: number;
  glowId: string;
  className?: string;
}) {
  return (
    <g
      className={className}
      transform={`translate(${x} ${y}) scale(${size / 40})`}
      filter={`url(#${glowId})`}
    >
      <circle cx="20" cy="20" r="18" fill="#f3cf69" opacity=".2" />
      <path
        d={SECRET_KNOWLEDGE_STAR_PATH}
        fill="#f3cf69"
        stroke="#fff4c2"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
      <path d="M20 8v22" stroke="#fff9df" strokeLinecap="round" strokeWidth="1" opacity=".75" />
    </g>
  );
}

function TeacherScene({ glowId }: { glowId: string }) {
  return (
    <g>
      <rect x="18" y="23" width="184" height="111" rx="5" fill="#344153" />
      <rect x="22" y="27" width="176" height="103" rx="3" fill="#425064" />
      <path d="M34 43c22-5 41-5 59 0m-59 9c15-3 27-3 39 0m36-8c14-4 28-4 42 0" fill="none" stroke="#eee9d9" strokeLinecap="round" strokeWidth="2" opacity=".45" />
      <path d="M55 77c18-14 40-15 57-3m5 1c16-12 33-11 49 1" fill="none" stroke="#d8c99e" strokeLinecap="round" strokeWidth="2" opacity=".55" />
      <path d="m151 42 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#f5db8c" opacity=".8" />
      <path d="M24 134h172" stroke="#9a805e" strokeWidth="5" />

      <path d="M24 223h172v12H24z" fill="#b38e69" />
      <path d="M31 235v50m156-50v50" stroke="#907256" strokeLinecap="round" strokeWidth="7" />
      <path d="M155 188h31v35h-31zm-5-5h41v6h-41zm5 6-4 30m29-30 4 30" fill="#d2bd98" />
      <path d="M15 219c15-9 28-9 40 0m110 0c13-8 26-8 39 0" fill="none" stroke="#8fa084" strokeWidth="3" />

      <path className="secret-book-rays" d="M108 169c-31 13-57 29-78 48m80-47c-6 21-5 35 0 52m2-52c28 13 55 29 82 48" fill="none" stroke="#f4d57d" strokeLinecap="round" strokeWidth="3" />
      <path d="M102 233c-11-34-12-79-2-113l10-17 10 0 10 17c10 35 9 79-2 113Z" fill="#eee7d8" stroke="#c4aa7e" strokeWidth="2" />
      <path d="M108 117c-19 6-26 28-27 53l-17 63h46l7-80m7-36c19 7 25 30 26 54l15 62h-44l-5-80" fill="#eee6d5" />
      <path d="M108 130h8v101h-8zm-20 23c-7 16-10 42-11 65m47-65c7 16 10 42 11 65" fill="none" stroke="#353d57" strokeLinecap="round" strokeWidth="7" />
      <path d="M103 134c4 7 9 11 15 13l-6 12-15-9Z" fill="#d7bb79" />

      <circle cx="110" cy="91" r="15" fill="#d7a984" />
      <path d="M95 91c-2-22 31-25 32-2l-8-8-10 4-8-3-6 9Z" fill="#62575a" />
      <path d="M104 94h2m10 0h2m-11 8c3 3 7 3 10 0" fill="none" stroke="#70544e" strokeLinecap="round" strokeWidth="1.7" />

      <path d="M95 137c-13 9-21 20-27 34l18 11 23-25m20-20c13 8 21 17 26 30l-16 11-22-21" fill="none" stroke="#eee6d5" strokeLinecap="round" strokeWidth="12" />
      <path d="M85 169c-4 2-6 5-6 9m72-8c7-4 13-11 18-20" fill="none" stroke="#d6a57d" strokeLinecap="round" strokeWidth="7" />

      <path d="M78 164 93 151l20 8v34l-20 8-15-8Z" fill="#fbf4df" stroke="#b48b55" strokeWidth="2" />
      <path d="m93 151 20 8m-20 0v42m0-42-10 8v24l10 10m20-34-10 8v24l10-10" fill="none" stroke="#bd9964" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      <path className="secret-book-glow" d="M93 159c-7 3-10 8-10 15v9c4 5 7 8 10 10m20-34c7 3 10 8 10 15v9c-4 5-7 8-10 10" fill="#ffe8a0" opacity=".2" />
      <KnowledgeStar x={94} y={163} size={20} glowId={glowId} className="secret-book-star" />

      <path d="M139 135c10-9 19-17 27-27l8 3m-7-4 5-8m-5 8 9-1" fill="none" stroke="#d6a57d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" />
      <path d="M172 104c4-5 8-8 13-10" fill="none" stroke="#d6a57d" strokeLinecap="round" strokeWidth="4" />
      <KnowledgeStar x={171} y={80} size={19} glowId={glowId} className="secret-pointed-star" />
    </g>
  );
}

function StudentScene({ glowId }: { glowId: string }) {
  return (
    <g>
      <rect x="15" y="24" width="97" height="104" rx="5" fill="#3c4659" />
      <rect x="19" y="28" width="89" height="96" rx="3" fill="#4b566b" />
      <path d="M28 43c22-4 42-4 68 0m-68 9c17-3 31-3 47 0" fill="none" stroke="#eee9d9" strokeLinecap="round" strokeWidth="2" opacity=".45" />
      <path d="M28 79c15-8 29-8 42-2m-40 9c13-2 24-2 35 0" fill="none" stroke="#d9c99a" strokeLinecap="round" strokeWidth="2" opacity=".5" />
      <path d="M111 128h4" stroke="#a78b63" strokeWidth="5" />

      <rect x="132" y="24" width="73" height="112" rx="4" fill="#ab9d91" />
      <rect x="137" y="29" width="63" height="101" rx="2" fill="#222b43" />
      <path d="M168 29v101m-31-50h63" stroke="#d7c8a9" strokeWidth="3" />
      <path d="M145 42c18-10 35-10 51 0m-49 14c10-5 19-6 28-3" fill="none" stroke="#b8c5e0" strokeLinecap="round" strokeWidth="2" opacity=".65" />
      <circle cx="151" cy="76" r="1.8" fill="#fff2c2" />
      <circle cx="187" cy="50" r="1.7" fill="#fff2c2" />
      <circle cx="181" cy="96" r="1.6" fill="#fff2c2" />
      <path d="M201 63v32l-18 25V85Z" fill="#e1c98d" opacity=".24" />

      <circle cx="192" cy="157" r="14" fill="#f0e2c4" stroke="#a88859" strokeWidth="2" />
      <path d="M192 147v10l6 4m-6-24v4m-10 6h4m16 0h4" fill="none" stroke="#7d6b59" strokeLinecap="round" strokeWidth="1.8" />
      <path d="M160 207c1-21 9-34 25-35 15 1 22 14 23 35l-8 14h-32Z" fill="#59647b" />
      <path d="M165 175c8-14 16-21 23-21 8 0 15 7 20 21" fill="none" stroke="#6b5b58" strokeLinecap="round" strokeWidth="8" />
      <path d="M170 201c7-9 13-12 20-10" fill="none" stroke="#d2a27d" strokeLinecap="round" strokeWidth="5" />

      <path d="M18 219h184v12H18z" fill="#b28e6b" />
      <path d="M28 231v51m163-51v51" stroke="#907357" strokeLinecap="round" strokeWidth="7" />
      <path d="M73 198c9-7 20-8 31-4m11 1c12-4 23-3 33 4l-3 13H77Z" fill="#fff9e9" stroke="#c6a674" strokeWidth="1.5" />
      <path d="M105 194v19m0-18-22 15m22-15 28 15" fill="none" stroke="#d1bb94" strokeWidth="1.5" />

      <path d="M29 193h30v24H29z" fill="#8794ad" />
      <path d="M25 189h38v5H25zm4-6h30v6H29z" fill="#c6af8a" />
      <path d="M39 192v18" stroke="#f2d47c" strokeWidth="1" />
      <path d="M143 213c7-15 17-22 30-22 9 0 16 3 22 9l-3 16h-48Z" fill="#8b6d59" />
      <path d="M148 207c8-7 17-10 27-10" fill="none" stroke="#d8bf98" strokeWidth="2" />

      <path d="M80 168c-9 7-13 17-14 29l14 3 16-20m37-15c8 6 13 14 16 24l-13 7-16-18" fill="none" stroke="#8a94a9" strokeLinecap="round" strokeWidth="11" />
      <circle cx="108" cy="134" r="15" fill="#d7a984" />
      <path d="M93 134c-2-22 30-25 32-2l-8-8-9 4-8-3-6 9Z" fill="#554d53" />
      <path d="M102 137h2m10 0h2m-11 8c3 2 6 2 9 0" fill="none" stroke="#70544e" strokeLinecap="round" strokeWidth="1.7" />
      <path d="M93 153c-12 8-18 24-19 43l15 12 41-2c-2-28-9-46-22-53Z" fill="#eee3d2" />
      <path d="M105 160h8v43h-8zm-10 9c8 7 18 7 27 0" fill="none" stroke="#59617a" strokeLinecap="round" strokeWidth="5" />
      <path d="M82 187c-2 4-3 8-3 12m53-14c8-3 14-9 18-17" fill="none" stroke="#d7a984" strokeLinecap="round" strokeWidth="6" />
      <path d="m147 167 20-25" stroke="#bd8f62" strokeLinecap="round" strokeWidth="3" />
      <path d="m165 141 4-5" stroke="#e9d8b8" strokeLinecap="round" strokeWidth="2" />

      <KnowledgeStar x={96} y={187} size={19} glowId={glowId} className="secret-student-page-star" />
      <path className="secret-student-page-sparkle" d="m84 193 2-4 2 4 4 2-4 2-2 4-2-4-4-2zm41 0 1.5-3 1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5z" fill="#f5d77f" style={{ animationDelay: '180ms' }} />
      <path className="secret-student-star-trail" d="m129 164 2-6 2 6 6 2-6 2-2 6-2-6-6-2zm18-19 2-5 2 5 5 2-5 2-2 5-2-5-5-2z" fill="#f5d77f" style={{ animationDelay: '360ms' }} />
      <path className="secret-student-star-trail" d="m157 128 2-5 2 5 5 2-5 2-2 5-2-5-5-2z" fill="#fff1bc" style={{ animationDelay: '540ms' }} />
    </g>
  );
}

function MemoriesScene({
  glowId,
  sunsetGradientId,
}: {
  glowId: string;
  sunsetGradientId: string;
}) {
  return (
    <g>
      <rect x="13" y="20" width="194" height="260" rx="8" fill="#eadbbd" />
      <path d="M13 174c38-24 71-18 98-5 34 16 64 17 96-3v114H13Z" fill="#e9bd7a" opacity=".42" />
      <path d="M13 20h194v260H13z" fill={`url(#${sunsetGradientId})`} opacity=".18" />

      <g className="secret-memory-petals" fill="#c99a73" opacity=".72">
        <path d="M31 58c7-8 13-7 15 0-3 7-8 9-15 0Z" />
        <path d="M184 73c7-7 13-5 14 2-4 6-9 8-14-2Z" />
        <path d="M26 204c6-6 12-4 13 3-4 6-9 7-13-3Z" />
        <path d="M188 232c7-8 13-6 15 1-5 7-10 8-15-1Z" />
      </g>

      <g transform="rotate(-2 110 157)">
        <path d="M44 71c28-9 48-3 66 12v157c-20-13-43-19-66-11Z" fill="#a97d61" />
        <path d="M176 71c-28-9-48-3-66 12v157c20-13 43-19 66-11Z" fill="#a97d61" />
        <path d="M48 64c26-8 45-3 62 13v156c-19-12-40-17-62-10Z" fill="#f4e7ca" stroke="#b58b67" strokeWidth="2" />
        <path d="M172 64c-26-8-45-3-62 13v156c19-12 40-17 62-10Z" fill="#f7edd8" stroke="#b58b67" strokeWidth="2" />
        <path d="M110 77v156" stroke="#9f7b62" strokeWidth="2" opacity=".8" />
        <path d="M55 82c15-3 31 1 45 10M120 92c14-9 30-13 45-10" fill="none" stroke="#d1b89a" strokeWidth="1" />

        <g className="secret-memory-photo secret-memory-photo-one" transform="rotate(-5 74 115)">
          <rect x="54" y="88" width="43" height="54" rx="3" fill="#f9f4e7" stroke="#d5c4a5" strokeWidth="2" />
          <rect x="58" y="92" width="35" height="38" fill="#b9c6ae" />
          <circle cx="68" cy="104" r="5" fill="#e5c4a3" />
          <circle cx="79" cy="103" r="5" fill="#d9aa92" />
          <circle cx="74" cy="111" r="8" fill="#6f7d69" />
          <path d="M58 130h35v-9c-8-7-16-7-24 0Z" fill="#a99d76" />
        </g>

        <g className="secret-memory-photo secret-memory-photo-two" transform="rotate(4 143 116)">
          <rect x="124" y="91" width="42" height="52" rx="3" fill="#fffaf0" stroke="#d7c29e" strokeWidth="2" />
          <rect x="128" y="95" width="34" height="36" fill="#9eb7c4" />
          <path d="M128 117c8-10 16-10 24-2l10 16h-34Z" fill="#7a8d75" />
          <path d="M128 131h34v-7" fill="#b7ad86" />
        </g>

        <g className="secret-memory-photo secret-memory-photo-three" transform="rotate(-3 76 177)">
          <rect x="58" y="151" width="46" height="43" rx="3" fill="#fdf7e8" stroke="#d5bca0" strokeWidth="2" />
          <rect x="62" y="155" width="38" height="29" fill="#b8c8ba" />
          <path d="M62 184c10-10 19-11 38-1v1H62Z" fill="#d49a78" />
        </g>

        <g className="secret-memory-photo secret-memory-photo-four" transform="rotate(5 143 181)">
          <path d="M125 153h39v40h-39z" fill="#f9efd8" stroke="#cbb18c" strokeWidth="2" />
          <path d="M132 163c9-7 17-7 25 0m-25 8c7-4 14-4 21 0m-21 8c9-4 15-3 20 1" fill="none" stroke="#8f806f" strokeLinecap="round" strokeWidth="1.4" />
          <path d="M128 150c7 4 14 5 21 1m-18 1 2-5m18 4-1-5" fill="none" stroke="#cfaa74" strokeWidth="2" />
        </g>

        <path d="M84 72c9-5 18-5 27 0" fill="none" stroke="#d8bd8d" strokeWidth="5" strokeLinecap="round" opacity=".8" />
        <path d="M109 72c9-5 18-5 27 0" fill="none" stroke="#d8bd8d" strokeWidth="5" strokeLinecap="round" opacity=".8" />
      </g>

      <g className="secret-memory-dust" fill="#fff2b4" filter={`url(#${glowId})`}>
        <circle cx="38" cy="132" r="1.8" />
        <circle cx="62" cy="48" r="1.4" />
        <circle cx="153" cy="55" r="1.6" />
        <circle cx="190" cy="125" r="1.8" />
        <circle cx="102" cy="35" r="1.2" />
        <circle cx="177" cy="196" r="1.3" />
        <circle cx="48" cy="232" r="1.5" />
      </g>

      <path d="M19 239c41 12 70 12 91 2m0 0c31 12 61 11 91-2" fill="none" stroke="#fff3c8" strokeWidth="2" opacity=".65" />
    </g>
  );
}

function ParentsScene({ glowId }: { glowId: string }) {
  return (
    <g>
      <rect x="13" y="20" width="194" height="260" rx="8" fill="#e8d9bd" />
      <circle cx="110" cy="157" r="91" fill="#b9d9c9" opacity=".24" />
      <path d="M34 211h152v69H34z" fill="#789c8b" opacity=".16" />

      <g className="secret-parents-house">
        <path d="M39 151V79l71-43 71 43v72Z" fill="#eadfc6" stroke="#789c8b" strokeWidth="3" />
        <path d="m29 82 81-53 81 53-10 15-71-46-71 46Z" fill="#789c8b" />
        <path d="M83 151v-50h54v50Z" fill="#c18e72" />
        <rect x="91" y="106" width="38" height="45" rx="2" fill="#d8a3a5" />
        <rect x="97" y="112" width="26" height="31" rx="2" fill="#f4d79c" className="secret-parents-window" />
        <path d="M110 112v31m-13-16h26" stroke="#fff4cb" strokeWidth="2" />
        <path d="M48 105h25v31H48zm99 0h25v31h-25z" fill="#b9d9c9" stroke="#789c8b" strokeWidth="2" />
        <path d="M60 105v31m-12-16h25m86-15v31m-12-16h25" stroke="#fff4cb" strokeWidth="2" />
        <path d="M37 151h146" stroke="#789c8b" strokeWidth="5" />
        <ellipse cx="110" cy="151" rx="48" ry="24" fill="#fff3be" opacity=".7" filter={`url(#${glowId})`} />
      </g>

      <g className="secret-parents-family">
        <circle cx="82" cy="122" r="13" fill="#b98569" />
        <path d="M68 122c0-18 27-20 29-2l-8-6-9 3-8-3Z" fill="#59645d" />
        <path d="M69 137c-12 9-18 24-18 42l18 10h29l-4-46Z" fill="#789c8b" />
        <path d="M138 122c0-17-24-19-27-3l7-6 8 3 8-3Z" fill="#514d48" />
        <circle cx="138" cy="122" r="13" fill="#c18e72" />
        <path d="M151 137c12 9 18 24 18 42l-18 10h-29l4-46Z" fill="#d8a3a5" />
        <path d="M82 144c-8 11-10 22-8 34m64-34c8 11 10 22 8 34" fill="none" stroke="#b98569" strokeLinecap="round" strokeWidth="7" />

        <circle cx="110" cy="150" r="14" fill="#c18e72" />
        <path d="M96 150c0-18 28-20 29-2l-8-7-10 3-7-3Z" fill="#4f5a53" />
        <path d="M96 164c-10 7-13 18-11 30l25 12 25-12c2-12-1-23-11-30Z" fill="#f0dfc2" />
        <path d="M97 170c-10 2-17 10-20 18m46-18c10 2 17 10 20 18" fill="none" stroke="#789c8b" strokeLinecap="round" strokeWidth="8" />
      </g>

      <g className="secret-parents-dining" fill="#c18e72" stroke="#789c8b" strokeWidth="1.5">
        <rect x="73" y="194" width="74" height="34" rx="5" />
        <path d="M69 228h82m-65 0v34m48-34v34" fill="none" />
        <rect x="53" y="210" width="20" height="26" rx="8" />
        <rect x="147" y="210" width="20" height="26" rx="8" />
      </g>

      <g className="secret-parents-petals" fill="#d8a3a5" opacity=".78">
        <path d="M27 76c7-7 13-5 14 2-5 6-10 7-14-2Z" />
        <path d="M184 94c7-7 13-5 14 2-5 6-10 7-14-2Z" />
        <path d="M39 188c6-6 11-4 12 2-4 5-8 7-12-2Z" />
      </g>

      <g fill="#789c8b">
        <path d="M27 242c-3-14 2-27 12-35 8 12 7 25-2 35Z" />
        <path d="M190 242c3-14-2-27-12-35-8 12-7 25 2 35Z" />
        <rect x="24" y="238" width="19" height="24" rx="4" fill="#c18e72" />
        <rect x="177" y="238" width="19" height="24" rx="4" fill="#c18e72" />
      </g>
    </g>
  );
}

function LessonScene({ glowId }: { glowId: string }) {
  return (
    <g>
      <rect x="13" y="20" width="194" height="260" rx="7" fill="#263b5a" />
      <rect x="13" y="20" width="194" height="260" rx="7" fill="#6684a9" opacity=".16" />

      <g fill="#6684a9" stroke="#a8c6d6" strokeWidth="1" opacity=".82">
        <rect x="24" y="48" width="42" height="92" rx="3" />
        <rect x="154" y="48" width="42" height="92" rx="3" />
        <path d="M29 58h32v12H29zm0 18h32v12H29zm0 18h32v12H29zm0 18h32v12H29zm132-66h30v12h-30zm0 18h30v12h-30zm0 18h30v12h-30zm0 18h30v12h-30z" fill="#263b5a" />
      </g>

      <path d="M43 143h134v11H43zm-12 30h158v10H31z" fill="#b88c62" opacity=".72" />
      <path d="M46 153v30m128-30v30M31 183v97m158-97v97" stroke="#6684a9" strokeWidth="5" opacity=".55" />

      <g className="secret-lesson-stairs" fill="#d8c9a6" stroke="#6684a9" strokeWidth="1.2">
        <path d="m88 230 44-28 25 0-44 28Z" />
        <path d="m132 202 44-28 25 0-44 28Z" opacity=".92" />
        <path d="m176 174 21-14 10 0-21 14Z" opacity=".84" />
      </g>

      <g className="secret-lesson-symbols" fill="#d8c9a6" stroke="#a8c6d6" strokeWidth=".8">
        <path d="M100 209l7-4 7 4-7 4Zm2 3v6m10-6v6" />
        <circle cx="144" cy="181" r="7" fill="#263b5a" />
        <path d="M144 174v7l5 3" fill="none" stroke="#d8c9a6" />
        <path d="M181 153c8-8 13-3 10 5-6 5-11 3-10-5Z" />
        <path d="M191 92l3 8 9 1-7 6 2 9-7-5-7 5 2-9-7-6 9-1Z" />
      </g>

      <ellipse cx="110" cy="163" rx="61" ry="46" fill="#a8c6d6" opacity=".18" filter={`url(#${glowId})`} />
      <g className="secret-lesson-book">
        <path d="M48 190c17-13 42-17 62-5v54c-21-10-43-8-62 4Z" fill="#d8c9a6" stroke="#6684a9" strokeWidth="2" />
        <path d="M172 190c-17-13-42-17-62-5v54c21-10 43-8 62 4Z" fill="#d8e0c7" stroke="#6684a9" strokeWidth="2" />
        <path d="M110 185v54" stroke="#6684a9" strokeWidth="2" />
        <path d="M56 198c18-8 35-7 48 1m60-1c-18-8-35-7-48 1" fill="none" stroke="#a8c6d6" strokeWidth="1.5" />
        <g className="secret-lesson-book-glow" fill="#b9daf0" stroke="#e9f5f7" strokeWidth=".8">
          <circle cx="110" cy="196" r="3" />
          <path d="M110 206v18" />
          <path d="M72 218l7-5 7 5m56-0 7-5 7 5" fill="none" />
        </g>
      </g>

      <g className="secret-lesson-student">
        <circle cx="48" cy="131" r="10" fill="#c18e72" />
        <path d="M38 131c-1-13 19-16 20-2l-6-4-7 2Z" fill="#263b5a" />
        <path d="M37 142c-10 10-12 29-8 43l20 7 17-17-6-29Z" fill="#263b5a" />
        <path d="M50 155c7 5 11 11 13 19l-10 7-10-14m-5-12c-5 7-7 14-6 22" fill="none" stroke="#c18e72" strokeLinecap="round" strokeWidth="5" />
        <path d="M58 177h12v22H58z" fill="#d8c9a6" stroke="#6684a9" strokeWidth="1.5" />
        <path d="M68 177l6-10" stroke="#6684a9" strokeWidth="2" />
      </g>

      <g className="secret-lesson-stardust" fill="#dceaf2">
        <circle cx="34" cy="70" r="1.3" />
        <circle cx="181" cy="61" r="1.5" />
        <circle cx="66" cy="94" r="1.2" />
        <circle cx="152" cy="125" r="1.4" />
        <circle cx="191" cy="126" r="1.2" />
      </g>
    </g>
  );
}

function GrowthScene({ glowId }: { glowId: string }) {
  return (
    <g>
      <rect x="13" y="20" width="194" height="260" rx="8" fill="#d9e6c8" />
      <path d="M13 215c32-17 62-12 97 2 35 14 65 12 97-2v65H13Z" fill="#285c45" opacity=".16" />
      <path d="M13 20h194v93c-40 14-70 7-97-6-36-17-66-12-97 4Z" fill="#629b78" opacity=".18" />

      <g className="secret-growth-roots" fill="none" stroke="#a9ce9b" strokeLinecap="round" strokeWidth="4" filter={`url(#${glowId})`}>
        <path d="M110 212c-4 20-12 34-31 53m31-53c5 21 16 34 34 53m-34-53c0 25 0 38-8 62m8-62c7 19 8 36 7 60" />
        <path d="M79 265c-14 2-25 8-35 17m66-20c-13 8-22 15-29 27m29-27c14 8 24 16 32 27m-32-27c9 15 13 24 14 34" stroke="#e9d5a4" strokeWidth="2" opacity=".62" />
      </g>

      <g className="secret-growth-tree">
        <path d="M103 220c-3-50-2-95 7-146h10c-6 52-3 98 3 146Z" fill="#285c45" />
        <path d="M112 211c-18-35-37-49-57-62m60 50c18-36 35-50 54-64m-55 34c-10-27-22-42-39-55m40 38c13-25 26-39 44-51" fill="none" stroke="#285c45" strokeLinecap="round" strokeWidth="8" />

        <g fill="#629b78" stroke="#285c45" strokeWidth="1">
          <ellipse cx="74" cy="112" rx="34" ry="24" />
          <ellipse cx="110" cy="82" rx="40" ry="30" />
          <ellipse cx="147" cy="112" rx="36" ry="27" />
          <ellipse cx="91" cy="137" rx="34" ry="24" />
          <ellipse cx="130" cy="139" rx="38" ry="25" />
          <ellipse cx="55" cy="145" rx="24" ry="18" />
          <ellipse cx="164" cy="145" rx="25" ry="18" />
        </g>
        <g fill="#a9ce9b" opacity=".92">
          <ellipse cx="96" cy="77" rx="21" ry="13" />
          <ellipse cx="137" cy="99" rx="25" ry="15" />
          <ellipse cx="68" cy="128" rx="21" ry="13" />
          <ellipse cx="121" cy="137" rx="24" ry="14" />
          <ellipse cx="54" cy="152" rx="15" ry="9" />
          <ellipse cx="154" cy="151" rx="18" ry="11" />
        </g>

        <g fill="#d6e7b8" stroke="#629b78" strokeWidth=".7">
          <path d="M52 95c8-8 15-6 17 2-7 7-14 7-17-2Z" />
          <path d="M164 73c8-8 15-6 17 2-7 7-14 7-17-2Z" />
          <path d="M78 55c7-7 13-5 15 2-6 6-12 6-15-2Z" />
          <path d="M145 55c7-7 13-5 15 2-6 6-12 6-15-2Z" />
        </g>

        <g className="secret-growth-flowers" fill="#f4efca" stroke="#e9d5a4" strokeWidth=".8">
          <circle cx="61" cy="126" r="3" />
          <circle cx="72" cy="119" r="2.5" />
          <circle cx="151" cy="87" r="3" />
          <circle cx="160" cy="94" r="2.5" />
        </g>
      </g>

      <g fill="#629b78" opacity=".72">
        <path d="M39 220c-5-14 1-26 12-31 6 11 3 23-12 31Zm142 0c5-14-1-26-12-31-6 11-3 23 12 31Z" />
        <circle cx="47" cy="207" r="3" fill="#e9d5a4" />
        <circle cx="173" cy="207" r="3" fill="#e9d5a4" />
      </g>

      <g className="secret-growth-sunlight" fill="#e9d5a4" opacity=".45">
        <circle cx="52" cy="58" r="1.5" />
        <circle cx="182" cy="66" r="1.4" />
        <circle cx="72" cy="31" r="1.2" />
        <circle cx="170" cy="34" r="1.2" />
      </g>

      <g className="secret-growth-dust" fill="#f7efbd" filter={`url(#${glowId})`}>
        <circle cx="36" cy="83" r="1.4" />
        <circle cx="185" cy="113" r="1.5" />
        <circle cx="92" cy="48" r="1.2" />
        <circle cx="145" cy="42" r="1.3" />
      </g>

      <g fill="#629b78" stroke="#285c45" strokeWidth=".7" className="secret-growth-butterflies">
        <path d="M43 177c-9-7-12 3-5 7 6-1 8-4 5-7Zm0 0c9-7 12 3 5 7-6-1-8-4-5-7Z" />
        <path d="M178 128c-7-6-10 2-4 6 5-1 7-3 4-6Zm0 0c7-6 10 2 4 6-5-1-7-3-4-6Z" />
      </g>
    </g>
  );
}

export function SecretArcanaArtwork({
  cardId,
  reversed,
}: {
  cardId: SecretArcanaId;
  reversed: boolean;
}) {
  const instanceId = useId().replace(/:/g, '');
  const skyGradientId = `secret-sky-${cardId}-${instanceId}`;
  const starGlowId = `secret-star-glow-${cardId}-${instanceId}`;
  const washFilterId = `secret-wash-${cardId}-${instanceId}`;
  const memorySunsetId = `secret-memory-sunset-${cardId}-${instanceId}`;

  return (
    <svg
      viewBox="0 0 220 300"
      className="secret-arcana-artwork"
      role="img"
      aria-label={
        cardId === 'teacher'
          ? 'THE TEACHER illustration'
          : cardId === 'student'
            ? 'THE STUDENT illustration'
            : cardId === 'memories'
              ? 'THE MEMORIES illustration'
              : cardId === 'parents'
                ? 'THE PARENTS illustration'
                : cardId === 'lesson'
                  ? 'THE LESSON illustration'
                  : 'THE GROWTH illustration'
      }
    >
      <defs>
        <linearGradient id={skyGradientId} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor={cardId === 'growth' ? '#285c45' : cardId === 'lesson' ? '#263b5a' : cardId === 'memories' ? '#ead8bc' : cardId === 'teacher' ? '#e5e3eb' : '#dfe5f5'} />
          <stop offset="55%" stopColor={cardId === 'growth' ? '#629b78' : cardId === 'lesson' ? '#6684a9' : cardId === 'memories' ? '#f3d39d' : cardId === 'teacher' ? '#f5ead5' : '#e8e4f3'} />
          <stop offset="100%" stopColor={cardId === 'growth' ? '#d6e7b8' : cardId === 'lesson' ? '#d8c9a6' : '#f4e8d5'} />
        </linearGradient>
        {cardId === 'memories' && (
          <linearGradient id={memorySunsetId} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#fff4c4" />
            <stop offset="48%" stopColor="#f1b76f" />
            <stop offset="100%" stopColor="#c98c65" />
          </linearGradient>
        )}
        <filter id={starGlowId} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3" result="soft-glow" />
          <feMerge>
            <feMergeNode in="soft-glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={washFilterId} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence baseFrequency=".035" numOctaves="2" seed={cardId === 'teacher' ? 17 : 19} type="fractalNoise" />
          <feDisplacementMap in="SourceGraphic" scale="1.2" />
        </filter>
      </defs>
      <rect width="220" height="300" fill={`url(#${skyGradientId})`} />
      <path d="M0 151c43-18 78-7 114 4s69 5 106-8v153H0Z" fill="#f8f2e7" opacity=".42" filter={`url(#${washFilterId})`} />
      <g transform={reversed ? 'rotate(180 110 150)' : undefined}>
        {cardId === 'teacher' ? (
          <TeacherScene glowId={starGlowId} />
        ) : cardId === 'student' ? (
          <StudentScene glowId={starGlowId} />
        ) : cardId === 'memories' ? (
          <MemoriesScene glowId={starGlowId} sunsetGradientId={memorySunsetId} />
        ) : cardId === 'parents' ? (
          <ParentsScene glowId={starGlowId} />
        ) : cardId === 'lesson' ? (
          <LessonScene glowId={starGlowId} />
        ) : (
          <GrowthScene glowId={starGlowId} />
        )}
      </g>
    </svg>
  );
}
