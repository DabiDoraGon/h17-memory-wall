import type { SecretArcanaDesign, SecretArcanaId } from '../types/secretArcana';

export const SECRET_ARCANA_DESIGNS: Readonly<Record<SecretArcanaId, SecretArcanaDesign>> = {
  teacher: {
    id: 'teacher',
    title: 'THE TEACHER',
    subtitle: 'THE GUIDING LIGHT',
    revealProbability: 0.01,
    effects: [
      'antique-gold-foil',
      'golden-emboss',
      'golden-radiance',
      'stardust',
      'soft-shimmer',
    ],
  },
  student: {
    id: 'student',
    title: 'THE STUDENT',
    subtitle: 'THE ENDLESS JOURNEY',
    revealProbability: 0.01,
    effects: [
      'iridescent-silver',
      'lavender-foil',
      'soft-golden-glow',
      'glitter',
      'holographic-shimmer',
    ],
  },
  memories: {
    id: 'memories',
    title: 'THE MEMORIES',
    subtitle: 'THE MOMENTS WE KEEP',
    message: 'Every moment becomes a memory.',
    revealProbability: 0.001,
    effects: [
      'antique-gold-foil',
      'vintage-paper',
      'silver-glitter',
      'golden-shimmer',
      'memory-stardust',
      'photo-glow',
      'falling-petals',
    ],
  },
  parents: {
    id: 'parents',
    title: 'THE PARENTS',
    subtitle: 'THE FIRST HOME',
    message: 'A HOME THAT NEVER FORGETS YOU.',
    revealProbability: 0.001,
    effects: [
      'rose-gold-foil',
      'sage-emboss',
      'rose-gold-halo',
      'gentle-petals',
      'home-glow',
      'emerald-shimmer',
      'soft-golden-radiance',
    ],
  },
  lesson: {
    id: 'lesson',
    title: 'THE LESSON',
    subtitle: 'WHAT LIFE TEACHES',
    message: 'EVERY EXPERIENCE TEACHES US SOMETHING.',
    revealProbability: 0.001,
    effects: [
      'blue-holographic',
      'bronze-foil',
      'knowledge-glow',
      'blue-radiance',
      'starlight',
      'mystic-shimmer',
    ],
  },
  growth: {
    id: 'growth',
    title: 'THE GROWTH',
    subtitle: 'BECOMING YOURSELF',
    message: 'GROW AT YOUR OWN PACE.',
    revealProbability: 0.001,
    effects: [
      'emerald-foil',
      'botanical-emboss',
      'botanical-shimmer',
      'golden-radiance',
      'floral-stardust',
      'living-roots',
      'nature-glow',
    ],
  },
  bias: {
    id: 'bias',
    title: 'THE BIAS',
    subtitle: 'A LITTLE EXCEPTION.',
    message: 'I LOVE H17',
    revealProbability: 0.00001,
    effects: [
      'midnight-velvet',
      'champagne-emboss',
      'champagne-shimmer',
    ],
  },
};

export function getSecretArcanaDesign(id: SecretArcanaId): SecretArcanaDesign {
  return SECRET_ARCANA_DESIGNS[id];
}
