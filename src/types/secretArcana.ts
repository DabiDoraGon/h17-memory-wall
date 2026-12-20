export type SecretArcanaId = 'teacher' | 'student' | 'memories' | 'parents' | 'lesson' | 'growth' | 'bias';
export type SecretArcanaOrientation = 'upright' | 'reversed';

export type SecretArcanaEffect =
  | 'antique-gold-foil'
  | 'golden-emboss'
  | 'golden-radiance'
  | 'stardust'
  | 'soft-shimmer'
  | 'iridescent-silver'
  | 'lavender-foil'
  | 'soft-golden-glow'
  | 'glitter'
  | 'holographic-shimmer'
  | 'vintage-paper'
  | 'silver-glitter'
  | 'golden-shimmer'
  | 'memory-stardust'
  | 'photo-glow'
  | 'falling-petals'
  | 'rose-gold-foil'
  | 'sage-emboss'
  | 'rose-gold-halo'
  | 'gentle-petals'
  | 'home-glow'
  | 'emerald-shimmer'
  | 'soft-golden-radiance'
  | 'blue-holographic'
  | 'bronze-foil'
  | 'knowledge-glow'
  | 'blue-radiance'
  | 'starlight'
  | 'mystic-shimmer'
  | 'emerald-foil'
  | 'botanical-emboss'
  | 'botanical-shimmer'
  | 'golden-radiance'
  | 'floral-stardust'
  | 'living-roots'
  | 'nature-glow'
  | 'midnight-velvet'
  | 'champagne-emboss'
  | 'champagne-shimmer';

export interface SecretArcanaDesign {
  id: SecretArcanaId;
  title: string;
  subtitle: string;
  message?: string;
  revealProbability?: number;
  effects: readonly SecretArcanaEffect[];
}
