import React, { useState } from 'react';
import './ItemLibraryModal.css';
import { itemLibrary } from '../data/itemLibrary';

const ItemLibraryModal = ({ isOpen, onClose, onSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Get all available items
  const getAllItems = () => {
    const allItems = [];
    
    Object.entries(itemLibrary).forEach(([category, items]) => {
      items.forEach(item => {
        allItems.push({
          ...item,
          category: category
        });
      });
    });
    
    return allItems;
  };

  const getFilteredItems = () => {
    let items = getAllItems();
    
    // Filter by category
    if (selectedCategory !== 'all') {
      items = items.filter(item => item.category === selectedCategory);
    }
    
    // Filter by search term
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      items = items.filter(item =>
        item.name.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        (item.properties?.description && item.properties.description.toLowerCase().includes(term))
      );
    }
    
    return items;
  };

  const handleItemSelect = (item) => {
    // Convert library item to our item format
    const itemData = {
      name: item.name,
      encumbrance: item.encumbrance || 0,
      quantity: 1,
      properties: item.properties || {},
      notes: item.pageRef ? `Reference: ${item.pageRef}` : '',
      category: item.category,
      description: item.properties?.description || ''
    };
    
    onSelect(itemData);
  };

  // Get available categories for filtering
  const getAvailableCategories = () => {
    return Object.keys(itemLibrary);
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

  if (!isOpen) return null;

  const filteredItems = getFilteredItems();
  const availableCategories = getAvailableCategories();

  return (
    <div className="modal-overlay item-library-overlay">
      <div className="modal-content item-library-modal">
        <div className="modal-header">
          <h3>Item Library</h3>
          <button type="button" className="modal-close" onClick={onClose}>&times;</button>
        </div>
        
        <div className="library-controls">
          <div className="search-group">
            <input
              type="text"
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-group">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              {availableCategories.map(category => (
                <option key={category} value={category}>
                  {formatCategoryName(category)}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="library-content">
          {filteredItems.length === 0 ? (
            <div className="no-results">
              <p>No items found matching your criteria.</p>
            </div>
          ) : (
            <div className="item-grid">
              {filteredItems.map((item, index) => (
                <div
                  key={`${item.category}-${item.name}-${index}`}
                  className="item-card"
                  onClick={() => handleItemSelect(item)}
                >
                  <div className="item-header">
                    <h4 className="item-name">{item.name}</h4>
                    <div className="item-meta">
                      <span className="item-category">{formatCategoryName(item.category)}</span>
                      {item.encumbrance !== undefined && (
                        <span className="item-encumbrance">Enc: {item.encumbrance}</span>
                      )}
                    </div>
                  </div>
                  
                  {item.properties && Object.keys(item.properties).length > 0 && (
                    <div className="item-properties">
                      {Object.entries(item.properties).map(([key, value]) => (
                        <div key={key} className="property">
                          <strong>{key}:</strong> {formatPropertyValue(key, value)}
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {item.pageRef && (
                    <div className="item-reference">
                      <small>Reference: {item.pageRef}</small>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="modal-footer">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemLibraryModal;