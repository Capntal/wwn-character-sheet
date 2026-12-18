import React, { useState } from 'react';
import '../styles/components/modals/ItemLibraryModal.css';
import { itemLibrary } from '../data/itemLibrary';

const ItemLibraryModal = ({ isOpen, onClose, onSelectItem }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);

  // Get all available items
  const getAvailableItems = () => {
    const availableItems = [];
    
    Object.entries(itemLibrary).forEach(([category, items]) => {
      items.forEach(item => {
        availableItems.push({
          ...item,
          category: category,
          categoryDisplay: formatCategoryName(category)
        });
      });
    });
    
    return availableItems;
  };

  // Get unique categories for filtering
  const getAvailableCategories = () => {
    const items = getAvailableItems();
    // First get unique category IDs, then map to objects
    const uniqueCategoryIds = [...new Set(items.map(item => item.category))];
    const categories = uniqueCategoryIds.map(id => {
      const item = items.find(i => i.category === id);
      return { id: id, name: item.categoryDisplay };
    });
    return categories;
  };

  // Filter items based on search and category
  const getFilteredItems = () => {
    let items = getAvailableItems();
    
    // Filter by category
    if (selectedCategory !== 'all') {
      items = items.filter(item => item.category === selectedCategory);
    }
    
    // Filter by search
    if (search.trim()) {
      const searchTerm = search.toLowerCase();
      items = items.filter(item => 
        item.name.toLowerCase().includes(searchTerm) ||
        item.category.toLowerCase().includes(searchTerm) ||
        (item.properties?.description && item.properties.description.toLowerCase().includes(searchTerm))
      );
    }
    
    return items;
  };

  const formatCategoryName = (category) => {
    return category.charAt(0).toUpperCase() + category.slice(1).replace(/([A-Z])/g, ' $1');
  };

  const formatPropertyValue = (key, value) => {
    if (typeof value === 'object' && value !== null) {
      if (key === 'shock') {
        return `${value.damage}/${value.ac}`;
      }
      return JSON.stringify(value);
    }
    return value;
  };

  const handleItemSelect = (item) => {
    setSelectedItem(item);
  };

  const handleConfirmSelection = () => {
    if (selectedItem) {
      const itemData = {
        name: selectedItem.name,
        encumbrance: selectedItem.encumbrance || 0,
        quantity: 1,
        properties: selectedItem.properties || {},
        notes: selectedItem.pageRef ? `Reference: ${selectedItem.pageRef}` : '',
        category: selectedItem.category,
        description: selectedItem.properties?.description || ''
      };
      onSelectItem(itemData);
      onClose();
    }
  };

  const resetAndClose = () => {
    setSearch('');
    setSelectedCategory('all');
    setSelectedItem(null);
    onClose();
  };

  if (!isOpen) return null;

  const filteredItems = getFilteredItems();
  const availableCategories = getAvailableCategories();

  return (
    <div className="library-modal-overlay">
      <div className="modal-panel library-modal item-library-modal">
        <div className="library-header">
          <h2>Item Library</h2>
          <button className="close-button" aria-label="Close" onClick={resetAndClose}>&times;</button>
        </div>
        
        <div className="library-controls">
          <div className="search-section">
            <label htmlFor="itemSearch">Search Items</label>
            <input
              type="text"
              id="itemSearch"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, category, or description..."
            />
          </div>
          
          <div className="filter-section">
            <label htmlFor="categoryFilter">Filter by Category</label>
            <select
              id="categoryFilter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories ({getAvailableItems().length})</option>
              {availableCategories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name} ({getAvailableItems().filter(item => item.category === category.id).length})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="library-content">
          <div className="items-grid">
            <div className="items-count">
              {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''} found
            </div>
            
            <div className="items-list">
              {filteredItems.map((item, index) => (
                <div 
                  key={`${item.category}-${item.name}-${index}`}
                  className={`library-item-card ${selectedItem?.name === item.name ? 'selected' : ''}`}
                  onClick={() => handleItemSelect(item)}
                >
                  <div className="item-card-header">
                    <h4 className="item-name">{item.name}</h4>
                    <span className="item-category-badge">{item.categoryDisplay}</span>
                  </div>
                  
                  <div className="item-card-meta">
                    {item.encumbrance !== undefined && (
                      <span className="item-encumbrance">
                        <strong>Encumbrance:</strong> {item.encumbrance}
                      </span>
                    )}
                  </div>
                  
                  {item.properties && Object.keys(item.properties).length > 0 && (
                    <div className="item-card-properties">
                      {Object.entries(item.properties).map(([key, value]) => (
                        <div key={key} className="property">
                          <strong>{key}:</strong> {formatPropertyValue(key, value)}
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {item.pageRef && (
                    <div className="item-card-reference">
                      {item.pageRef}
                    </div>
                  )}
                </div>
              ))}
              
              {filteredItems.length === 0 && (
                <div className="no-items-message">
                  No items found matching your search criteria.
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="library-footer">
          <div className="selection-info">
            {selectedItem ? (
              <span>Selected: <strong>{selectedItem.name}</strong></span>
            ) : (
              <span>Select an item to add to your character</span>
            )}
          </div>
          
          <div className="library-buttons">
            <button 
              className="confirm-button" 
              onClick={handleConfirmSelection}
              disabled={!selectedItem}
            >
              Add Selected Item
            </button>
            <button className="cancel-button" onClick={resetAndClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemLibraryModal;
