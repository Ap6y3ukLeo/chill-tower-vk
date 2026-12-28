import { CharacterDef, CharacterId } from '../types';

export type SkinCatalogItem = Omit<CharacterDef, 'name' | 'description' | 'accessory'>;

export const SKIN_CATALOG: SkinCatalogItem[] = [
  { id: 'cat', price: 0, unlocked: true, avatarIcon: '', color: '#F472B6', jumpSoundPitch: 1.0 },
  { id: 'fox', price: 80, unlocked: false, avatarIcon: '', color: '#FB923C', jumpSoundPitch: 1.2 },
  { id: 'panda', price: 180, unlocked: false, avatarIcon: '', color: '#38BDF8', jumpSoundPitch: 0.9 },
  { id: 'owl', price: 320, unlocked: false, avatarIcon: '', color: '#34D399', jumpSoundPitch: 1.4 },
  { id: 'spirit', price: 500, unlocked: false, avatarIcon: '', color: '#7DD3FC', jumpSoundPitch: 1.25 },
  { id: 'chibi', price: 750, unlocked: false, avatarIcon: '', color: '#C084FC', jumpSoundPitch: 1.5 },
  { id: 'bunny', price: 1100, unlocked: false, avatarIcon: '', color: '#FFBE2E', jumpSoundPitch: 1.75 },
  { id: 'penguin', price: 1550, unlocked: false, avatarIcon: '', color: '#38BDF8', jumpSoundPitch: 1.3 },
  { id: 'raccoon', price: 2100, unlocked: false, avatarIcon: '', color: '#94A3B8', jumpSoundPitch: 1.1 },
  { id: 'shiba', price: 2800, unlocked: false, avatarIcon: '', color: '#F59E0B', jumpSoundPitch: 1.35 },
  { id: 'dragon', price: 3800, unlocked: false, avatarIcon: '', color: '#818CF8', jumpSoundPitch: 1.6 },
  { id: 'capybara', price: 5000, unlocked: false, avatarIcon: '', color: '#D97706', jumpSoundPitch: 0.8 },
];

export function getNextLockedSkin(unlockedIds: CharacterId[]): SkinCatalogItem | null {
  for (const skin of SKIN_CATALOG) {
    if (!unlockedIds.includes(skin.id)) {
      return skin;
    }
  }
  return null;
}
