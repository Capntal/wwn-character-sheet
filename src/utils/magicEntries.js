export function updateMagicEntry(magic, { collection, entry }, changes, spellLimits) {
  const entries = [...magic[collection]];
  // Older saves can have multiple entries without IDs. Match those by identity.
  const index = entry
    ? entries.findIndex(item => entry.id == null ? item === entry : item.id === entry.id)
    : entries.length;
  if (index === -1) {
    return { success: false, message: 'This entry is no longer on the character sheet.' };
  }

  const current = entries[index];
  const updated = { ...current, ...changes, id: current?.id ?? Date.now().toString() };
  entries[index] = updated;
  const next = { ...magic, [collection]: entries };

  if (collection === 'spells') {
    const prepared = magic.preparedSpells || [];
    const wasPrepared = prepared.includes(updated.id);
    updated.prepared = changes.prepared ?? wasPrepared;
    if (updated.prepared && (!wasPrepared || updated.level !== current?.level)) {
      if (!spellLimits) {
        return { success: false, message: 'Select a spellcasting tradition before preparing spells.' };
      }
      if (updated.level > spellLimits.maxLevel) {
        return { success: false, message: `Cannot prepare level ${updated.level} spells. Your maximum spell level is ${spellLimits.maxLevel}.` };
      }
      if (!wasPrepared && prepared.length >= spellLimits.prepared) {
        return { success: false, message: `Cannot prepare more than ${spellLimits.prepared} spells at a time.` };
      }
    }
    if (updated.prepared && !wasPrepared) {
      next.preparedSpells = [...prepared, updated.id];
    } else if (!updated.prepared && wasPrepared) {
      next.preparedSpells = prepared.filter(id => id !== updated.id);
    }
  }

  return { success: true, magic: next };
}
