export const TAROT_VISUAL_EFFECTS = [
  'glitter',
  'holographic',
  'gold-foil',
  'silver-foil',
  'shimmer',
  'vintage',
  'stardust',
  'radiance',
  'electric',
  'floral',
] as const;

export type TarotVisualEffect = (typeof TAROT_VISUAL_EFFECTS)[number];
export type MajorArcanaEffectIntensity = 'subtle' | 'medium' | 'strong';

export interface MajorArcanaVisualStyle {
  primaryEffect: TarotVisualEffect;
  secondaryEffects: readonly TarotVisualEffect[];
  intensity: MajorArcanaEffectIntensity;
}

export const MAJOR_ARCANA_VISUAL_STYLES: Readonly<Record<string, MajorArcanaVisualStyle>> = {
  'major-0': { primaryEffect: 'glitter', secondaryEffects: ['floral'], intensity: 'subtle' },
  'major-1': {
    primaryEffect: 'electric',
    secondaryEffects: ['holographic', 'gold-foil'],
    intensity: 'strong',
  },
  'major-2': {
    primaryEffect: 'silver-foil',
    secondaryEffects: ['holographic', 'shimmer'],
    intensity: 'medium',
  },
  'major-3': {
    primaryEffect: 'floral',
    secondaryEffects: ['gold-foil', 'radiance'],
    intensity: 'medium',
  },
  'major-4': { primaryEffect: 'gold-foil', secondaryEffects: ['vintage'], intensity: 'medium' },
  'major-5': { primaryEffect: 'vintage', secondaryEffects: ['gold-foil'], intensity: 'subtle' },
  'major-6': {
    primaryEffect: 'floral',
    secondaryEffects: ['radiance', 'holographic'],
    intensity: 'medium',
  },
  'major-7': { primaryEffect: 'electric', secondaryEffects: ['silver-foil'], intensity: 'strong' },
  'major-8': { primaryEffect: 'floral', secondaryEffects: ['radiance'], intensity: 'medium' },
  'major-9': { primaryEffect: 'silver-foil', secondaryEffects: ['stardust'], intensity: 'subtle' },
  'major-10': {
    primaryEffect: 'holographic',
    secondaryEffects: ['shimmer', 'gold-foil'],
    intensity: 'medium',
  },
  'major-11': { primaryEffect: 'silver-foil', secondaryEffects: ['electric'], intensity: 'medium' },
  'major-12': { primaryEffect: 'shimmer', secondaryEffects: ['holographic'], intensity: 'subtle' },
  'major-13': { primaryEffect: 'vintage', secondaryEffects: ['silver-foil'], intensity: 'medium' },
  'major-14': {
    primaryEffect: 'holographic',
    secondaryEffects: ['shimmer', 'radiance'],
    intensity: 'medium',
  },
  'major-15': {
    primaryEffect: 'gold-foil',
    secondaryEffects: ['electric', 'vintage'],
    intensity: 'medium',
  },
  'major-16': { primaryEffect: 'electric', secondaryEffects: ['silver-foil'], intensity: 'strong' },
  'major-17': {
    primaryEffect: 'silver-foil',
    secondaryEffects: ['glitter', 'stardust'],
    intensity: 'medium',
  },
  'major-18': {
    primaryEffect: 'holographic',
    secondaryEffects: ['shimmer'],
    intensity: 'medium',
  },
  'major-19': { primaryEffect: 'gold-foil', secondaryEffects: ['radiance'], intensity: 'strong' },
  'major-20': {
    primaryEffect: 'radiance',
    secondaryEffects: ['silver-foil', 'glitter'],
    intensity: 'medium',
  },
  'major-21': {
    primaryEffect: 'holographic',
    secondaryEffects: ['floral', 'gold-foil'],
    intensity: 'strong',
  },
};

export function getMajorArcanaVisualStyle(cardId: string): MajorArcanaVisualStyle | undefined {
  return MAJOR_ARCANA_VISUAL_STYLES[cardId];
}
