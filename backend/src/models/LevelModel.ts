import { REALM_CODES } from '../../../shared/levelCatalog';
import type { Difficulty, LevelId, RealmId } from '../../../shared/levelTypes';

export interface AdventureLevelDefinition {
  id: LevelId;
  realmId: RealmId;
  difficulty: Difficulty;
  chestCombination: [number, number, number];
}

const ADVENTURE_LEVELS: AdventureLevelDefinition[] = [
  ...Object.entries(REALM_CODES),
].flatMap(([realmId, chestCombination]) => (['easy', 'medium', 'hard'] as const).map((difficulty) => ({
  id: `${realmId}-${difficulty}` as LevelId,
  realmId,
  difficulty,
  chestCombination: [...chestCombination] as [number, number, number],
})));

export const LevelModel = {
  getAll(): AdventureLevelDefinition[] { return ADVENTURE_LEVELS; },
  getById(id: LevelId): AdventureLevelDefinition | undefined { return ADVENTURE_LEVELS.find((level) => level.id === id); },
};
