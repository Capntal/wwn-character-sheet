# Coding Standards & Conventions

## File Naming
- **Components**: PascalCase (e.g., `CharacterSheet.jsx`)
- **Utilities**: camelCase (e.g., `characterHelpers.js`)
- **Constants**: camelCase (e.g., `gameConstants.js`)
- **Hooks**: camelCase starting with 'use' (e.g., `useCharacterCalculations.js`)
- **Types**: camelCase (e.g., `characterTypes.js`)

## Variable Naming
- **React State**: Descriptive camelCase (e.g., `isModalOpen`, `characterData`)
- **Functions**: Verb-first camelCase (e.g., `handleSubmit`, `calculateBonus`)
- **Constants**: SCREAMING_SNAKE_CASE (e.g., `MAX_LEVEL`, `DEFAULT_AC`)
- **Props**: camelCase (e.g., `onCharacterChange`, `selectedClass`)

## Function Naming Patterns
- **Handlers**: `handle[Action]` (e.g., `handleWeaponChange`)
- **Calculators**: `calculate[Thing]` (e.g., `calculateAttributeModifier`)
- **Validators**: `validate[Thing]` (e.g., `validateCharacter`)
- **Formatters**: `format[Thing]` (e.g., `formatCurrency`)
- **Getters**: `get[Thing]` (e.g., `getSkillBonus`)
- **State Updaters**: `update[Thing]` (e.g., `updateCharacter`)

## Component Structure Order
1. Imports (React, libraries, local components, utils, types)
2. Component documentation comment
3. Component function declaration
4. Prop destructuring with defaults
5. State declarations
6. Computed values (useMemo)
7. Event handlers (useCallback)
8. Effects (useEffect)
9. Helper functions
10. Render helpers
11. Main render return

## Comment Standards
```jsx
/**
 * Component/Function description
 * @param {Type} paramName - Parameter description
 * @returns {Type} Return value description
 */

// Single line comments for inline explanations

/* Multi-line comments for
   complex logic blocks */
```

## Import Organization
```jsx
// 1. React imports
import React, { useState, useEffect } from 'react';

// 2. External libraries
import someLibrary from 'some-library';

// 3. Internal components
import CharacterSheet from './CharacterSheet';
import SkillsSection from './SkillsSection';

// 4. Hooks and utilities
import { useCharacterCalculations } from '../hooks/useWWNCalculations';
import { calculateAttributeModifier } from '../utils/characterHelpers';

// 5. Constants and types
import { COMBAT_SKILLS } from '../data/constants';
import { DEFAULT_CHARACTER } from '../types/character';

// 6. Styles (last)
import './ComponentName.css';
```

## State Management Patterns
```jsx
// Prefer descriptive state names
const [isLoading, setIsLoading] = useState(false);
const [characterData, setCharacterData] = useState(DEFAULT_CHARACTER);
const [validationErrors, setValidationErrors] = useState([]);

// Use consistent update patterns
const updateCharacterProperty = useCallback((path, value) => {
  setCharacterData(prev => updateCharacterProperty(prev, path, value));
}, []);

// Group related state
const [formState, setFormState] = useState({
  isSubmitting: false,
  errors: [],
  hasChanges: false
});
```

## Error Handling Patterns
```jsx
// Consistent error state management
const [error, setError] = useState(null);

// Standard error handling in async functions
const handleAsyncAction = async () => {
  try {
    setError(null);
    const result = await someAsyncOperation();
    return result;
  } catch (err) {
    setError(err.message);
    console.error('Action failed:', err);
  }
};
```