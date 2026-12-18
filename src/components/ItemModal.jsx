import React, { useState } from 'react';
import '../styles/components/modals/ItemModal.css';
import ItemLibraryModal from './ItemLibraryModal';

const ItemModal = ({ isOpen, onClose, onAccept, inventoryType, defaultContainer = 'carried' }) => {
  const [isLibraryModalOpen, setIsLibraryModalOpen] = useState(false);
  const [itemData, setItemData] = useState({
    type: inventoryType || 'gear',
    name: '',
    quantity: 1,
    encumbrance: 1,
    notes: '',
    container: defaultContainer
  });

  const resetForm = () => {
    setItemData({
      type: inventoryType || 'gear',
      name: '',
      quantity: 1,
      encumbrance: 1,
      notes: '',
      container: defaultContainer
    });
  };

  const handleLibrarySelect = (libraryItemData) => {
    setItemData({
      type: libraryItemData.category || inventoryType || 'gear',
      name: libraryItemData.name,
      quantity: libraryItemData.quantity || 1,
      encumbrance: libraryItemData.encumbrance || 1,
      notes: libraryItemData.notes || '',
      container: defaultContainer,
      ...libraryItemData.properties
    });
    setIsLibraryModalOpen(false);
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
      const newItem = {
        id: Date.now().toString(),
        ...itemData
      };
      onAccept(newItem);
      resetForm();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-panel item-modal">
        <h3>Add Item</h3>
        <form onSubmit={handleSubmit}>
          <div className="library-section">
            <button
              type="button"
              className="library-browse-btn"
              onClick={() => setIsLibraryModalOpen(true)}
            >
              Browse Item Library
            </button>
          </div>

          <div className="form-group">
            <label htmlFor="item-name">Item Name*</label>
            <input
              type="text"
              id="item-name"
              value={itemData.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="item-quantity">Quantity</label>
              <input
                type="number"
                id="item-quantity"
                value={itemData.quantity}
                onChange={(e) => handleFieldChange('quantity', parseInt(e.target.value) || 1)}
                min="1"
              />
            </div>
            <div className="form-group">
              <label htmlFor="item-encumbrance">Encumbrance</label>
              <input
                type="number"
                id="item-encumbrance"
                value={itemData.encumbrance}
                onChange={(e) => handleFieldChange('encumbrance', parseInt(e.target.value) || 0)}
                min="0"
                step="0.1"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="item-notes">Notes</label>
            <textarea
              id="item-notes"
              value={itemData.notes}
              onChange={(e) => handleFieldChange('notes', e.target.value)}
              rows="3"
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Add Item
            </button>
          </div>
        </form>
      </div>

      {isLibraryModalOpen && (
        <ItemLibraryModal
          isOpen={isLibraryModalOpen}
          onClose={() => setIsLibraryModalOpen(false)}
          onSelectItem={handleLibrarySelect}
        />
      )}
    </div>
  );
};

export default ItemModal;
