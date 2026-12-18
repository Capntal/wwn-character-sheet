import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import SaveLoadManager from '../src/utils/SaveLoadManager.js';
import { updateMagicEntry } from '../src/utils/magicEntries.js';
import { calculateAttackBonus, calculateSavingThrow, calculateSkillPoints } from '../src/hooks/useWWNCalculations.js';

class MemoryStorage {
  data = new Map();
  getItem(key) { return this.data.get(key) ?? null; }
  setItem(key, value) { this.data.set(key, String(value)); }
  removeItem(key) { this.data.delete(key); }
}

beforeEach(() => {
  globalThis.localStorage = new MemoryStorage();
});

test('loading and re-saving a slot updates it instead of creating a duplicate', () => {
  const settings = { selectedClass: 'mage', characterLevel: 3 };
  const id = SaveLoadManager.saveCharacter({ name: 'A' }, settings, 'A');
  const loaded = SaveLoadManager.loadCharacter(id);
  assert.equal(loaded.id, id);
  loaded.character.name = 'B';
  assert.equal(SaveLoadManager.saveCharacter(loaded.character, settings, 'B', loaded.id), id);
  assert.deepEqual(SaveLoadManager.getSavedCharacters().map(save => save.metadata.name), ['B']);
});

test('older nested saves receive defaults without losing saved values or arrays', () => {
  const saved = {
    character: {
      name: 'Old',
      inventory: { currency: { gold: 7 }, containers: [], encumbrance: { stowedMax: 12 } },
      magic: { effort: { committed: { day: 2 } }, spells: [{ name: 'Spell' }] },
      advancement: { skillPointsSpent: 2 }
    },
    gameSettings: { characterLevel: 4 }
  };
  const migrated = SaveLoadManager.validateAndMigrateCharacter(saved);
  assert.equal(migrated.character.inventory.currency.gold, 7);
  assert.equal(migrated.character.inventory.currency.silver, 0);
  assert.deepEqual(migrated.character.inventory.containers, []);
  assert.equal(migrated.character.inventory.encumbrance.stowedMax, 12);
  assert.equal(migrated.character.inventory.encumbrance.readiedMax, 5);
  assert.equal(migrated.character.magic.effort.committed.day, 2);
  assert.equal(migrated.character.magic.effort.committed.scene, 0);
  assert.deepEqual(migrated.character.magic.spells, [{ name: 'Spell' }]);
  assert.deepEqual(migrated.character.magic.preparedSpells, []);
  assert.equal(migrated.character.advancement.skillPointsSpent, 2);
  assert.equal(migrated.character.advancement.skillPointsAvailable, 0);
  assert.equal(migrated.gameSettings.characterLevel, 4);
  assert.equal(migrated.gameSettings.selectedClass, '');
});

test('invalid nested save data is rejected instead of silently discarded', () => {
  assert.throws(() => SaveLoadManager.validateAndMigrateCharacter({
    character: { inventory: { containers: 'invalid' } },
    gameSettings: {}
  }), /character\.inventory\.containers must be an array/);
});

test('older inventory containers receive missing item arrays', () => {
  const migrated = SaveLoadManager.validateAndMigrateCharacter({
    character: { inventory: { containers: [{ id: 'pack', name: 'Pack' }] } },
    gameSettings: {}
  });
  assert.equal(migrated.character.inventory.containers[0].name, 'Pack');
  assert.deepEqual(migrated.character.inventory.containers[0].items, []);
  assert.throws(() => SaveLoadManager.validateAndMigrateCharacter({
    character: { inventory: { containers: [{ items: 'invalid' }] } },
    gameSettings: {}
  }), /character\.inventory\.containers\[0\]\.items must be an array/);
});

test('importing an older character fills nested defaults', async (t) => {
  class TestFileReader {
    readAsText(file) {
      this.onload({ target: { result: file.contents } });
    }
  }
  const previousFileReader = globalThis.FileReader;
  globalThis.FileReader = TestFileReader;
  t.after(() => {
    if (previousFileReader === undefined) delete globalThis.FileReader;
    else globalThis.FileReader = previousFileReader;
  });
  const imported = await SaveLoadManager.importCharacter({
    contents: JSON.stringify({ character: { name: 'Imported', inventory: { currency: { gold: 4 } } }, gameSettings: {} })
  });
  assert.equal(imported.character.inventory.currency.gold, 4);
  assert.equal(imported.character.inventory.currency.silver, 0);
  assert.equal(imported.character.name, 'Imported');
});

test('corrupt saved storage is not overwritten by saving', (t) => {
  t.mock.method(console, 'error', () => {});
  localStorage.setItem('wwn_characters', '{invalid');
  assert.equal(SaveLoadManager.saveCharacter({ name: 'New' }, {}, 'New'), null);
  assert.equal(localStorage.getItem('wwn_characters'), '{invalid');
});

test('corrupt autosave reports an error without deleting the data', (t) => {
  t.mock.method(console, 'error', () => {});
  localStorage.setItem('wwn_auto_save', '{invalid');
  assert.throws(() => SaveLoadManager.loadAutoSave(), SyntaxError);
  assert.equal(localStorage.getItem('wwn_auto_save'), '{invalid');
});

test('autosave restoration uses migration and retains the saved slot identity', () => {
  SaveLoadManager.autoSave({ name: 'A', magic: { effort: { committed: { day: 1 } } } }, {}, 'slot-1');
  const restored = SaveLoadManager.loadAutoSave();
  assert.equal(restored.id, 'slot-1');
  assert.equal(restored.character.magic.effort.committed.day, 1);
  assert.equal(restored.character.magic.effort.committed.scene, 0);
  assert.ok(Array.isArray(restored.character.inventory.containers));
});

test('skill points and saving throws follow advancement and combat calculations', () => {
  assert.deepEqual([1, 2, 10].map(calculateSkillPoints), [0, 3, 27]);
  assert.equal(calculateSavingThrow(18, 3), 11);
  assert.equal(calculateSavingThrow(6, 3), 14);
});

test('weapon attack calculation uses the supplied attribute score', () => {
  const skills = [{ name: 'Magic', level: 1 }];
  assert.equal(calculateAttackBonus(2, 10, skills, 'Magic'), 3);
  assert.equal(calculateAttackBonus(2, 18, skills, 'Magic'), 5);
});

test('editing a prepared spell at capacity keeps its ID, preparation and non-form data', () => {
  const entry = { id: 'a', name: 'Old', level: 1, prepared: false, effortCost: { cost: 1 } };
  const other = { id: 'b', name: 'Other', level: 1 };
  const magic = { spells: [entry, other], preparedSpells: ['a'], dailyCasts: 1 };
  const target = { collection: 'spells', entry };
  const result = updateMagicEntry(magic, target, { name: 'New' }, { prepared: 1, maxLevel: 1 });
  assert.deepEqual(result.magic, {
    ...magic,
    spells: [{ ...entry, name: 'New', prepared: true }, other]
  });
  assert.equal(magic.spells[0].name, 'Old');
});

test('the editor enforces spell limits and releases a slot when a spell is unchecked', () => {
  const first = { id: 'a', level: 1, prepared: true };
  const second = { id: 'b', level: 1 };
  const magic = { spells: [first, second], preparedSpells: ['a'] };
  const limits = { prepared: 1, maxLevel: 1 };
  const a = { collection: 'spells', entry: first };
  const b = { collection: 'spells', entry: second };
  assert.equal(updateMagicEntry(magic, a, { level: 2 }, limits).success, false);
  assert.equal(updateMagicEntry(magic, b, { prepared: true }, limits).success, false);
  const released = updateMagicEntry(magic, a, { prepared: false }, limits);
  const prepared = updateMagicEntry(released.magic, b, { prepared: true }, limits);
  assert.deepEqual(prepared.magic.preparedSpells, ['b']);
  assert.deepEqual(prepared.magic.spells.map(spell => spell.prepared), [false, true]);
});

test('editing a legacy art without an ID updates just that art and preserves library details', () => {
  const other = { name: 'Other' };
  const entry = { name: 'Legacy', commitment: 'none', activation: 'Main', notes: 'Reference' };
  const magic = { arts: [other, entry] };
  const result = updateMagicEntry(magic, { collection: 'arts', entry }, { name: 'Updated' });
  const updated = result.magic.arts[1];
  assert.ok(updated.id);
  assert.deepEqual(result.magic.arts, [other, { ...entry, id: updated.id, name: 'Updated' }]);
});
