# CSS Reorganization Plan

## ✅ Phase 1: Quick Wins (COMPLETED)

### Created Files:
- ✅ `src/styles/shared/modals.css` - All modal patterns
- ✅ `src/styles/shared/buttons.css` - All button patterns  
- ✅ `src/styles/shared/forms.css` - All form input patterns
- ✅ `src/styles/index.css` - Central import hub

### Updated Files:
- ✅ `src/index.css` - Now imports from styles/index.css

---

## 🚀 Phase 2: Full Restructure (IN PROGRESS)

### New Directory Structure:

```
src/styles/
├── index.css                    ✅ Done - Central import hub
├── core/
│   ├── reset.css                📝 To create
│   ├── variables.css            📝 To move from styles/
│   └── utilities.css            📝 To extract from base.css
├── shared/
│   ├── modals.css               ✅ Done
│   ├── buttons.css              ✅ Done
│   ├── forms.css                ✅ Done
│   ├── tables.css               📝 To create
│   └── layout.css               📝 To create
└── components/
    ├── character-sheet.css      📝 To move
    ├── sections/
    │   ├── main-tab.css
    │   ├── skills-section.css
    │   ├── combat-section.css
    │   ├── spells-section.css
    │   ├── inventory-section.css
    │   ├── advancement-section.css
    │   ├── class-section.css
    │   └── details-section.css
    ├── modals/
    │   ├── attribute-roll.css
    │   ├── character-selector.css
    │   ├── focus-modal.css
    │   ├── focus-library.css
    │   ├── focus-skill-selection.css
    │   ├── spell-modal.css
    │   ├── spell-library.css
    │   ├── art-modal.css
    │   ├── art-library.css
    │   ├── item-modal.css
    │   └── item-library.css
    └── ui/
        └── tab-system.css
```

---

## 📋 Step-by-Step Execution Plan

### Step 1: Create Core Directory
- [ ] Create `src/styles/core/`
- [ ] Move `variables.css` → `src/styles/core/variables.css`
- [ ] Extract reset styles from `base.css` → `src/styles/core/reset.css`
- [ ] Extract utilities from `base.css` → `src/styles/core/utilities.css`
- [ ] Update imports in `styles/index.css`

### Step 2: Enhance Shared Patterns
- [ ] Create `src/styles/shared/tables.css` (for inventory, spell lists)
- [ ] Create `src/styles/shared/layout.css` (grid patterns, containers)

### Step 3: Create Component Directories
- [ ] Create `src/styles/components/`
- [ ] Create `src/styles/components/sections/`
- [ ] Create `src/styles/components/modals/`
- [ ] Create `src/styles/components/ui/`

### Step 4: Move Component CSS Files
- [ ] Move `CharacterSheet.css` → `components/character-sheet.css`
- [ ] Move all section CSS to `components/sections/`
- [ ] Move all modal CSS to `components/modals/`
- [ ] Move `TabSystem.css` → `components/ui/tab-system.css`

### Step 5: Update Component Imports
- [ ] Update all `.jsx` files to import from new locations
- [ ] Update `@import` statements in CSS files

### Step 6: Clean Up Duplicates
- [ ] Remove modal overlay duplicates from component files
- [ ] Remove button duplicates from component files
- [ ] Remove form duplicates from component files
- [ ] Use shared classes instead

---

## 🎯 Benefits of Full Restructure

### For Developer Experience:
✅ **Clear Organization** - Know exactly where to find/add styles
✅ **Predictable Structure** - Consistent naming and location patterns
✅ **Easy Navigation** - Grouped by purpose (sections, modals, ui)
✅ **Scalability** - Easy to add new components
✅ **Maintainability** - Shared patterns in one place

### For Future Customization:
✅ **Modular** - Customize specific parts without affecting others
✅ **Override Friendly** - Clear cascade order
✅ **Theme Ready** - All design tokens in one place (variables)
✅ **Component Isolation** - Each component's styles clearly separated

### For Bundle Size:
✅ **~15-20 KB Reduction** - Eliminated duplicates
✅ **Better Tree Shaking** - Unused patterns won't be included
✅ **Optimized Imports** - Only load what you need

---

## 📝 Notes

- **Import Order Matters**: Variables → Reset → Base → Shared → Components
- **Backward Compatible**: During transition, both old and new imports work
- **No Functionality Changes**: Only reorganization, no style changes
- **Safe Rollback**: Can revert by restoring old import paths

---

## 🔄 Migration Strategy

1. **Create new structure** alongside old files
2. **Copy files** to new locations (don't delete old ones yet)
3. **Update imports** in components one by one
4. **Test** each component after updating
5. **Delete old files** only after all imports updated and tested

This approach ensures zero downtime and easy rollback if needed.
