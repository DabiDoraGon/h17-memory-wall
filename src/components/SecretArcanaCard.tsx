import { useId } from 'react';
import { getSecretArcanaDesign } from '../data/secretArcana';
import type { SecretArcanaId, SecretArcanaOrientation } from '../types/secretArcana';
import { SecretArcanaArtwork } from './SecretArcanaArtwork';

function SecretArcanaFrame({ cardId }: { cardId: SecretArcanaId }) {
  const instanceId = useId().replace(/:/g, '');
  const goldGradientId = `secret-frame-gold-${cardId}-${instanceId}`;
  const gemGradientId = `secret-frame-gem-${cardId}-${instanceId}`;
  const roseGradientId = `secret-frame-rose-${cardId}-${instanceId}`;
  const lessonGradientId = `secret-frame-lesson-${cardId}-${instanceId}`;
  const growthGradientId = `secret-frame-growth-${cardId}-${instanceId}`;
  const biasGradientId = `secret-frame-bias-${cardId}-${instanceId}`;

  return (
    <svg
      className="secret-arcana-frame"
      viewBox="0 0 220 300"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        {cardId !== 'parents' && cardId !== 'lesson' && cardId !== 'growth' && cardId !== 'bias' && (
          <linearGradient id={goldGradientId} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#f8e6a5" />
            <stop offset="22%" stopColor="#a77c36" />
            <stop offset="43%" stopColor="#fff4c9" />
            <stop offset="67%" stopColor="#bd9650" />
            <stop offset="84%" stopColor="#fff0b7" />
            <stop offset="100%" stopColor="#8c672d" />
          </linearGradient>
        )}
        {cardId !== 'bias' && (
          <linearGradient id={gemGradientId} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#f6f1dc" />
            <stop offset="48%" stopColor="#c7bbd9" />
            <stop offset="100%" stopColor="#73859d" />
          </linearGradient>
        )}
        {cardId === 'parents' && (
          <linearGradient id={roseGradientId} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#e6bbb3" />
            <stop offset="28%" stopColor="#9b685f" />
            <stop offset="52%" stopColor="#f3d1c5" />
            <stop offset="78%" stopColor="#b97868" />
            <stop offset="100%" stopColor="#7e5a55" />
          </linearGradient>
        )}
        {cardId === 'lesson' && (
          <linearGradient id={lessonGradientId} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#a8c6d6" />
            <stop offset="24%" stopColor="#263b5a" />
            <stop offset="48%" stopColor="#b88c62" />
            <stop offset="72%" stopColor="#6684a9" />
            <stop offset="100%" stopColor="#d8e8ef" />
          </linearGradient>
        )}
        {cardId === 'growth' && (
          <linearGradient id={growthGradientId} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#d6e7b8" />
            <stop offset="24%" stopColor="#285c45" />
            <stop offset="48%" stopColor="#629b78" />
            <stop offset="72%" stopColor="#e9d5a4" />
            <stop offset="100%" stopColor="#285c45" />
          </linearGradient>
        )}
        {cardId === 'bias' && (
          <linearGradient id={biasGradientId} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#7e6a43" />
            <stop offset="35%" stopColor="#e6d09a" />
            <stop offset="70%" stopColor="#a98d55" />
            <stop offset="100%" stopColor="#5f553d" />
          </linearGradient>
        )}
      </defs>
      <rect x="3" y="3" width="214" height="294" rx="17" fill="none" stroke={`url(#${cardId === 'parents' ? roseGradientId : cardId === 'lesson' ? lessonGradientId : cardId === 'growth' ? growthGradientId : cardId === 'bias' ? biasGradientId : goldGradientId})`} strokeWidth={cardId === 'bias' ? 1.6 : 5} />
      <rect x="10" y="10" width="200" height="280" rx="13" fill="none" stroke={`url(#${cardId === 'parents' ? roseGradientId : cardId === 'lesson' ? lessonGradientId : cardId === 'growth' ? growthGradientId : cardId === 'bias' ? biasGradientId : goldGradientId})`} strokeWidth={cardId === 'bias' ? 0.8 : 1.5} />
      <rect x="14" y="14" width="192" height="272" rx="11" fill="none" stroke="#fff3c5" strokeWidth=".8" opacity=".9" />

      {cardId !== 'bias' && <g fill="#e6cc83" stroke="#99763a" strokeWidth=".7">
        <path d="m25 24 2.5 6.5 7 .5-5.3 4.2 1.8 6.8-6-4-6 4 1.8-6.8-5.3-4.2 7-.5z" />
        <path d="m195 24 2.5 6.5 7 .5-5.3 4.2 1.8 6.8-6-4-6 4 1.8-6.8-5.3-4.2 7-.5z" />
        <path d="m25 276 2.5 6.5 7 .5-5.3 4.2 1.8 6.8-6-4-6 4 1.8-6.8-5.3-4.2 7-.5z" />
        <path d="m195 276 2.5 6.5 7 .5-5.3 4.2 1.8 6.8-6-4-6 4 1.8-6.8-5.3-4.2 7-.5z" />
      </g>}
      {cardId !== 'bias' && <path d="M35 17c10 6 14 13 14 22m136-22c-10 6-14 13-14 22M35 283c10-6 14-13 14-22m136 22c-10-6-14-13-14-22" fill="none" stroke="#c6a85e" strokeWidth="1" opacity=".8" />}
      {cardId === 'memories' && (
        <g className="secret-memory-frame-ornaments" aria-hidden="true">
          <g fill="#bc9a6c" stroke="#fff0b7" strokeWidth=".7">
            <path d="M19 40c5-7 10-7 14 0-3 7-8 9-14 0Z" />
            <path d="M187 40c5-7 10-7 14 0-3 7-8 9-14 0Z" />
            <path d="M19 260c5-7 10-7 14 0-3 7-8 9-14 0Z" />
            <path d="M187 260c5-7 10-7 14 0-3 7-8 9-14 0Z" />
          </g>
          <g fill="none" stroke="#c8a765" strokeWidth=".8" opacity=".9">
            <rect x="95" y="12" width="30" height="12" rx="5" />
            <path d="M101 18h18m-9-5v10M94 285h32m-16-5v10" />
          </g>
        </g>
      )}
      {cardId === 'lesson' && (
        <g className="secret-lesson-frame-ornaments" fill="none" stroke="#a8c6d6" strokeWidth=".8" aria-hidden="true">
          <path d="M25 31c11 5 16 12 16 21M195 31c-11 5-16 12-16 21M25 269c11-5 16-12 16-21M195 269c-11-5-16-12-16-21" />
          <path d="M106 11l4 7 8 1-6 5 2 8-8-4-8 4 2-8-6-5 8-1Zm0 4v11" />
          <path d="M86 287h48" />
        </g>
      )}
      {cardId === 'growth' && (
        <g className="secret-growth-frame-ornaments" fill="none" stroke="#629b78" strokeWidth=".9" aria-hidden="true">
          <path d="M20 48c8-8 15-6 17 2-8 5-13 4-17-2Zm183 0c-8-8-15-6-17 2 8 5 13 4 17-2Z" />
          <path d="M20 252c8-8 15-6 17 2-8 5-13 4-17-2Zm183 0c-8-8-15-6-17 2 8 5 13 4 17-2Z" />
          <path d="M110 6c-7 7-7 13 0 20 7-7 7-13 0-20Z" fill="#d6e7b8" />
          <path d="M84 286c16-8 36-8 52 0-16 6-36 6-52 0Z" />
        </g>
      )}
      {cardId === 'parents' && (
        <g className="secret-parents-frame-ornaments" fill="#789c8b" stroke="#d8a3a5" strokeWidth=".7" aria-hidden="true">
          <path d="M20 48c8-8 15-6 17 2-8 5-13 4-17-2Zm183 0c-8-8-15-6-17 2 8 5 13 4 17-2Z" />
          <path d="M20 252c8-8 15-6 17 2-8 5-13 4-17-2Zm183 0c-8-8-15-6-17 2 8 5 13 4 17-2Z" />
          <path d="M94 285c7-7 15-7 32 0-8 5-24 5-32 0Z" fill="none" />
        </g>
      )}
      {cardId !== 'bias' && (
        <>
          <path d="M110 2 118 10 110 19 102 10Z" fill={`url(#${gemGradientId})`} stroke="#fff0b7" strokeWidth="1.4" />
          <path d="m110 4 0 12m-5-6h10" stroke="#fffdf3" strokeWidth=".8" opacity=".9" />
          <circle cx="110" cy="10" r="11" fill="none" stroke="#f4dc93" strokeWidth=".8" />
        </>
      )}
    </svg>
  );
}

export function SecretArcanaCard({
  cardId,
  orientation = 'upright',
  className = '',
}: {
  cardId: SecretArcanaId;
  orientation?: SecretArcanaOrientation;
  className?: string;
}) {
  const design = getSecretArcanaDesign(cardId);

  return (
    <article
      className={`secret-arcana-card ${className}`}
      data-secret-id={cardId}
      data-effects={design.effects.join(' ')}
      aria-label={cardId === 'bias' ? design.title : `${design.title}, ${orientation.toUpperCase()}`}
    >
      {cardId === 'bias' ? (
        <div className="secret-bias-front" aria-label="I LOVE H17">
          <span>
            <span className="secret-bias-line">I LOVE</span>
            <strong className="secret-bias-emphasis">H17</strong>
          </span>
        </div>
      ) : (
        <>
          <div className="secret-arcana-paper" aria-hidden="true" />
          <div className="secret-arcana-art-window">
            <SecretArcanaArtwork cardId={cardId} reversed={orientation === 'reversed'} />
            <div className="secret-arcana-art-glaze" aria-hidden="true" />
          </div>
          <div className="secret-arcana-caption">
            <span className="secret-arcana-title">{design.title}</span>
            <span className="secret-arcana-subtitle">{design.subtitle}</span>
            <span className="secret-arcana-orientation">{orientation.toUpperCase()}</span>
          </div>
        </>
      )}
      <SecretArcanaFrame cardId={cardId} />
    </article>
  );
}
