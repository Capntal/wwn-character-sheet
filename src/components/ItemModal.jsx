import React, { useState } from 'react';
import './ItemModal.css';
import { itemLibrary, getItemsByType, searchItems } from '../data/itemLibrary';
import { ATTRIBUTES, COMBAT_SKILLS } from '../data/constants';

// Item types and their configurations
const ITEM_TYPES = {
  gear: {
    name: 'Gear',
    usesEncumbrance: true,
    defaultEncumbrance: 1,
    fields: {
      name: { label: 'Name', type: 'text', required: true },
      quantity: { label: 'Quantity', type: 'number', default: 1, min: 1 },
      encumbrance: { label: 'Encumbrance (each)', type: 'number', default: 1, min: 0 },
      notes: { label: 'Notes', type: 'textarea' }
    }
  },
  armor: {
    name: 'Armor',
    usesEncumbrance: true,
    defaultEncumbrance: 2,
    fields: {
      name: { label: 'Name', type: 'text', required: true },
      quantity: { label: 'Quantity', type: 'number', default: 1, min: 1 },
      armorClass: { label: 'AC Bonus', type: 'number', default: 0, min: 0 },
      encumbrance: { label: 'Encumbrance (each)', type: 'number', default: 2, min: 0 },
      notes: { label: 'Notes', type: 'textarea' }
    }
  },
  weapons: {
    name: 'Weapons',
    usesEncumbrance: true,
    defaultEncumbrance: 1,
    fields: {
      name: { label: 'Name', type: 'text', required: true },
      quantity: { label: 'Quantity', type: 'number', default: 1, min: 1 },
      damage: { label: 'Damage', type: 'text', placeholder: 'e.g., 1d6' },
      attribute: { 
        label: 'Attribute', 
        type: 'select', 
        options: ATTRIBUTES.slice(0, 2).map(attr => attr.toLowerCase()), 
        default: 'strength' 
      },
      combatSkill: { 
        label: 'Combat Skill', 
        type: 'select', 
        options: ['Magic', ...COMBAT_SKILLS.map(skill => skill.name)], 
        default: 'Punch' 
      },
      range: { label: 'Range', type: 'text', placeholder: 'e.g., Melee, 100\'' },
      encumbrance: { label: 'Encumbrance (each)', type: 'number', default: 1, min: 0 },
      notes: { label: 'Notes', type: 'textarea' }
    }
  },
  property: {
    name: 'Property',
    usesEncumbrance: false,
    defaultEncumbrance: 0,
    fields: {
      name: { label: 'Name', type: 'text', required: true },
      value: { label: 'Value (SP)', type: 'number', default: 0, min: 0 },
      location: { label: 'Location', type: 'text', placeholder: 'Where is this located?' },
      notes: { label: 'Notes', type: 'textarea' }
    }
  }
};

const ItemModal = ({ isOpen, onClose, onAccept, defaultContainer = 'readied' }) => {
  const [itemMode, setItemMode] = useState('custom'); // 'custom' or 'library'
  const [selectedLibraryItem, setSelectedLibraryItem] = useState(null);
  const [librarySearch, setLibrarySearch] = useState('');
  const [itemData, setItemData] = useState({
    type: 'gear',
    name: '',
    quantity: 1,
    encumbrance: 1,
    notes: '',
    container: defaultContainer
  });

  const resetForm = () => {
    const typeConfig = ITEM_TYPES.gear;
    setItemData({
      type: 'gear',
      name: '',
      quantity: 1,
      encumbrance: typeConfig.defaultEncumbrance,
      notes: '',
      container: defaultContainer
    });
    setItemMode('custom');
    setSelectedLibraryItem(null);
    setLibrarySearch('');
  };

  const handleModeChange = (mode) => {
    setItemMode(mode);
    setSelectedLibraryItem(null);
    setLibrarySearch('');
    if (mode === 'custom') {
      resetForm();
    }
  };

  const handleLibraryItemSelect = (libraryItem) => {
    setSelectedLibraryItem(libraryItem);
    // Map library types to our form types
    const typeMapping = {
      'weapons': 'weapons',
      'armor': 'armor',
      'gear': 'gear',
      'property': 'property'
    };
    const formType = typeMapping[libraryItem.type] || 'gear';
    
    // Set appropriate default container based on item type
    const defaultContainerForType = formType === 'property' ? 'property' : defaultContainer;
    
    // Convert library item to our item format
    const baseItemData = {
      type: formType,
      name: libraryItem.name,
      quantity: 1,
      encumbrance: libraryItem.encumbrance,
      notes: libraryItem.pageRef ? `See ${libraryItem.pageRef}` : '',
      container: defaultContainerForType
    };

    // Handle type-specific property mapping
    if (formType === 'armor' && libraryItem.properties) {
      // For armor items, map 'ac' to 'armorClass'
      const armorData = { ...baseItemData };
      if (libraryItem.properties.ac) {
        armorData.armorClass = libraryItem.properties.ac;
      }
      // Copy other properties except 'ac' since we mapped it to 'armorClass'
      Object.entries(libraryItem.properties).forEach(([key, value]) => {
        if (key !== 'ac') {
          armorData[key] = value;
        }
      });
      setItemData(armorData);
    } else if (formType === 'weapons' && libraryItem.properties) {
      // For weapon items, handle shock and other properties
      const weaponData = { ...baseItemData };
      
      // Map weapon properties
      Object.entries(libraryItem.properties).forEach(([key, value]) => {
        if (key === 'shock' && typeof value === 'object') {
          // Ensure shock is properly structured
          weaponData.shock = {
            damage: value.damage || '',
            ac: value.ac || ''
          };
        } else {
          weaponData[key] = value;
        }
      });
      
      setItemData(weaponData);
    } else {
      // For non-armor, non-weapon items, copy properties directly
      setItemData({
        ...baseItemData,
        ...libraryItem.properties
      });
    }
  };

  const getFilteredLibraryItems = () => {
    if (librarySearch.trim()) {
      return searchItems(librarySearch);
    }
    // Map our item types to library types
    const typeMapping = {
      'weapons': 'weapons',
      'armor': 'armor', 
      'gear': 'gear',
      'property': 'property'
    };
    const libraryType = typeMapping[itemData.type] || 'gear';
    return getItemsByType(libraryType);
  };

  const handleTypeChange = (newType) => {
    const typeConfig = ITEM_TYPES[newType];
    // Set default container based on item type
    const defaultContainerForType = newType === 'property' ? 'property' : defaultContainer;
    
    setItemData(prev => ({
      ...prev,
      type: newType,
      encumbrance: typeConfig.defaultEncumbrance,
      container: defaultContainerForType,
      // Reset type-specific fields to defaults
      ...Object.entries(typeConfig.fields).reduce((acc, [key, config]) => {
        if (config.default !== undefined) {
          acc[key] = config.default;
        }
        return acc;
      }, {})
    }));
  };

  const handleFieldChange = (field, value) => {
    setItemData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (itemData.name.trim()) {
      // Create item with ID and proper structure
      const newItem = {
        id: Date.now().toString(),
        type: itemData.type,
        ...itemData
      };
      onAccept(newItem);
      resetForm();
    }
  };

  if (!isOpen) return null;

  const currentTypeConfig = ITEM_TYPES[itemData.type];

  return (
    <div className="modal-overlay">
      <div className="item-modal">
        <h3>Add Item</h3>
        <form onSubmit={handleSubmit}>
          {/* Mode Selection */}
          <div className="form-group">
            <label>Item Source</label>
            <div className="mode-toggle">
              <button
                type="button"
                className={itemMode === 'custom' ? 'active' : ''}
                onClick={() => handleModeChange('custom')}
              >
                Custom Item
              </button>
              <button
                type="button"
                className={itemMode === 'library' ? 'active' : ''}
                onClick={() => handleModeChange('library')}
              >
                Item Library
              </button>
            </div>
          </div>

          {/* Library Item Selection */}
          {itemMode === 'library' && (
            <div className="library-section">
              <div className="form-group">
                <label htmlFor="librarySearch">Search Items</label>
                <input
                  id="librarySearch"
                  type="text"
                  value={librarySearch}
                  onChange={(e) => setLibrarySearch(e.target.value)}
                  placeholder="Search by name..."
                  className="library-search"
                />
              </div>
              
              <div className="library-items">
                {getFilteredLibraryItems().map((item, index) => (
                  <div
                    key={index}
                    className={`library-item ${selectedLibraryItem === item ? 'selected' : ''}`}
                    onClick={() => handleLibraryItemSelect(item)}
                  >
                    <div className="library-item-header">
                      <span className="library-item-name">{item.name}</span>
                      <span className="library-item-enc">Enc: {item.encumbrance}</span>
                    </div>
                    {item.properties && (
                      <div className="library-item-properties">
                        {Object.entries(item.properties).map(([key, value]) => (
                          <span key={key} className="property">
                            {key}: {
                              key === 'shock' && typeof value === 'object' 
                                ? `${value.damage || '0'}/${value.ac || '15'}`
                                : value
                            }
                          </span>
                        ))}
                      </div>
                    )}
                    {item.pageRef && (
                      <div className="library-item-ref">{item.pageRef}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Item Type Selection */}
          <div className="form-group">
            <label htmlFor="itemType">Item Type</label>
            <select
              id="itemType"
              value={itemData.type}
              onChange={(e) => handleTypeChange(e.target.value)}
              className="item-type-select"
              disabled={itemMode === 'library' && selectedLibraryItem}
            >
              {Object.entries(ITEM_TYPES).map(([key, config]) => (
                <option key={key} value={key}>
                  {config.name}
                </option>
              ))}
            </select>
          </div>

          {/* Container Selection */}
          <div className="form-group">
            <label htmlFor="container">Add to Container</label>
            <select
              id="container"
              value={itemData.container}
              onChange={(e) => handleFieldChange('container', e.target.value)}
              className="container-select"
            >
              <option value="readied">Readied Items</option>
              <option value="stowed">Stowed Items</option>
              <option value="property">Other Property</option>
            </select>
          </div>

          {/* Dynamic Fields Based on Item Type */}
          {Object.entries(currentTypeConfig.fields).map(([fieldKey, fieldConfig]) => (
            <div key={fieldKey} className="form-group">
              <label htmlFor={fieldKey}>
                {fieldConfig.label}
                {fieldConfig.required && <span className="required">*</span>}
              </label>
              
              {fieldConfig.type === 'text' && (
                <input
                  type="text"
                  id={fieldKey}
                  value={itemData[fieldKey] || ''}
                  onChange={(e) => handleFieldChange(fieldKey, e.target.value)}
                  placeholder={fieldConfig.placeholder}
                  required={fieldConfig.required}
                />
              )}

              {fieldConfig.type === 'number' && (
                <input
                  type="number"
                  id={fieldKey}
                  value={itemData[fieldKey] || fieldConfig.default || 0}
                  onChange={(e) => handleFieldChange(fieldKey, parseInt(e.target.value) || 0)}
                  min={fieldConfig.min}
                  required={fieldConfig.required}
                />
              )}

              {fieldConfig.type === 'select' && (
                <select
                  id={fieldKey}
                  value={itemData[fieldKey] || fieldConfig.default || ''}
                  onChange={(e) => handleFieldChange(fieldKey, e.target.value)}
                >
                  {fieldConfig.options.map(option => (
                    <option key={option} value={option}>
                      {option.charAt(0).toUpperCase() + option.slice(1)}
                    </option>
                  ))}
                </select>
              )}

              {fieldConfig.type === 'textarea' && (
                <textarea
                  id={fieldKey}
                  value={itemData[fieldKey] || ''}
                  onChange={(e) => handleFieldChange(fieldKey, e.target.value)}
                  placeholder={fieldConfig.placeholder}
                  rows="3"
                />
              )}
            </div>
          ))}

          <div className="modal-buttons">
            <button type="submit" className="save-button">
              Add Item
            </button>
            <button 
              type="button" 
              className="cancel-button"
              onClick={() => {
                resetForm();
                onClose();
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ItemModal;
