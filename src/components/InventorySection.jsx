import { useState } from 'react';
import '../styles/components/sections/InventorySection.css';
import ItemModal from './ItemModal';

const InventorySection = ({ inventory, onInventoryChange }) => {
  const [customCurrency, setCustomCurrency] = useState('');
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [defaultContainer, setDefaultContainer] = useState('readied');

  const addCustomCurrency = () => {
    if (!customCurrency.trim()) return;
    const newInventory = {
      ...inventory,
      currency: {
        ...inventory.currency,
        other: [...inventory.currency.other, { name: customCurrency, amount: 0 }]
      }
    };
    onInventoryChange(newInventory);
    setCustomCurrency('');
  };

  const updateCurrency = (type, value) => {
    let newCurrency;
    if (type === 'silver' || type === 'gold') {
      newCurrency = {
        ...inventory.currency,
        [type]: parseInt(value) || 0
      };
    } else {
      newCurrency = {
        ...inventory.currency,
        other: inventory.currency.other.map(c => 
          c.name === type ? { ...c, amount: parseInt(value) || 0 } : c
        )
      };
    }
    
    const newInventory = {
      ...inventory,
      currency: newCurrency
    };
    onInventoryChange(newInventory);
  };

  const removeCustomCurrency = (currencyName) => {
    const newInventory = {
      ...inventory,
      currency: {
        ...inventory.currency,
        other: inventory.currency.other.filter(c => c.name !== currencyName)
      }
    };
    onInventoryChange(newInventory);
  };

  const addContainer = () => {
    const newContainer = {
      id: Date.now().toString(),
      name: 'New Container',
      description: 'Description...',
      items: []
    };
    const newInventory = {
      ...inventory,
      containers: [...inventory.containers, newContainer]
    };
    onInventoryChange(newInventory);
  };

  const updateContainer = (containerId, field, value) => {
    const newInventory = {
      ...inventory,
      containers: inventory.containers.map(container => 
        container.id === containerId
          ? { ...container, [field]: value }
          : container
      )
    };
    onInventoryChange(newInventory);
  };

  const removeContainer = (containerId) => {
    if (containerId === 'readied' || containerId === 'stowed' || containerId === 'property') return;
    const newInventory = {
      ...inventory,
      containers: inventory.containers.filter(c => c.id !== containerId)
    };
    onInventoryChange(newInventory);
  };

  const addItem = (containerId) => {
    setDefaultContainer(containerId);
    setIsItemModalOpen(true);
  };

  const handleItemAdd = (newItem) => {
    const newInventory = {
      ...inventory,
      containers: inventory.containers.map(container =>
        container.id === newItem.container
          ? { ...container, items: [...container.items, newItem] }
          : container
      )
    };
    onInventoryChange(newInventory);
    updateEncumbrance(newInventory);
    setIsItemModalOpen(false);
  };

  const moveItem = (itemId, fromContainer, toContainer) => {
    if (fromContainer === toContainer) return;
    
    // Find the item to move
    const sourceContainer = inventory.containers.find(c => c.id === fromContainer);
    const itemToMove = sourceContainer?.items.find(item => item.id === itemId);
    
    if (!itemToMove) return;

    const newInventory = {
      ...inventory,
      containers: inventory.containers.map(container => {
        if (container.id === fromContainer) {
          // Remove item from source container
          return {
            ...container,
            items: container.items.filter(item => item.id !== itemId)
          };
        } else if (container.id === toContainer) {
          // Add item to destination container
          return {
            ...container,
            items: [...container.items, itemToMove]
          };
        }
        return container;
      })
    };
    
    onInventoryChange(newInventory);
    updateEncumbrance(newInventory);
  };

  const updateItem = (containerId, itemId, field, value) => {
    const newInventory = {
      ...inventory,
      containers: inventory.containers.map(container =>
        container.id === containerId
          ? {
              ...container,
              items: container.items.map(item =>
                item.id === itemId
                  ? { ...item, [field]: field === 'quantity' || field === 'encumbrance' ? parseInt(value) || 0 : value }
                  : item
              )
            }
          : container
      )
    };
    onInventoryChange(newInventory);
    updateEncumbrance(newInventory);
  };

  const removeItem = (containerId, itemId) => {
    const newInventory = {
      ...inventory,
      containers: inventory.containers.map(container =>
        container.id === containerId
          ? { ...container, items: container.items.filter(item => item.id !== itemId) }
          : container
      )
    };
    onInventoryChange(newInventory);
    updateEncumbrance(newInventory);
  };

  const updateEncumbrance = (inventoryData = inventory) => {
    const readiedContainer = inventoryData.containers.find(c => c.id === 'readied');
    const stowedContainer = inventoryData.containers.find(c => c.id === 'stowed');

    const readiedTotal = readiedContainer?.items.reduce((sum, item) => 
      sum + (item.encumbrance * item.quantity), 0) || 0;

    const stowedTotal = stowedContainer?.items.reduce((sum, item) => 
      sum + (item.encumbrance * item.quantity), 0) || 0;

    const newInventory = {
      ...inventoryData,
      encumbrance: {
        ...inventoryData.encumbrance,
        readiedItems: readiedTotal,
        stowedItems: stowedTotal
      }
    };
    onInventoryChange(newInventory);
  };

  const updateEncumbranceMax = (type, value) => {
    const newInventory = {
      ...inventory,
      encumbrance: {
        ...inventory.encumbrance,
        [type]: parseInt(value) || 0
      }
    };
    onInventoryChange(newInventory);
  };

  return (
    <div className="inventory-section">
      <section className="currency">
        <h3>Currency</h3>
        <div className="currency-grid">
          <div className="currency-item">
            <label>Silver Pieces:</label>
            <input
              type="number"
              value={inventory.currency.silver}
              onChange={(e) => updateCurrency('silver', e.target.value)}
            />
          </div>
          <div className="currency-item">
            <label>Gold Pieces:</label>
            <input
              type="number"
              value={inventory.currency.gold}
              onChange={(e) => updateCurrency('gold', e.target.value)}
            />
          </div>
          {inventory.currency.other.map((c) => (
            <div key={c.name} className="currency-item">
              <div className="custom-currency-header">
                <label>{c.name}:</label>
                <button 
                  type="button" 
                  onClick={() => removeCustomCurrency(c.name)}
                  className="remove-currency"
                  aria-label="Remove currency"
                >
                  ×
                </button>
              </div>
              <input
                type="number"
                value={c.amount}
                onChange={(e) => updateCurrency(c.name, e.target.value)}
              />
            </div>
          ))}
        </div>
        <div className="add-currency">
          <input
            type="text"
            value={customCurrency}
            onChange={(e) => setCustomCurrency(e.target.value)}
            placeholder="New currency type..."
          />
          <button type="button" onClick={addCustomCurrency}>Add Currency</button>
        </div>
      </section>

      <section className="encumbrance">
        <h3>Encumbrance</h3>
        <div className="encumbrance-grid">
          <div className="encumbrance-item">
            <label>Readied Items:</label>
            <div className="encumbrance-tracker">
              <span className={inventory.encumbrance.readiedItems > inventory.encumbrance.readiedMax ? 'exceeded' : ''}>
                {inventory.encumbrance.readiedItems}
              </span>
              <span>/</span>
              <input
                type="number"
                value={inventory.encumbrance.readiedMax}
                onChange={(e) => updateEncumbranceMax('readiedMax', e.target.value)}
              />
            </div>
          </div>
          <div className="encumbrance-item">
            <label>Stowed Items:</label>
            <div className="encumbrance-tracker">
              <span className={inventory.encumbrance.stowedItems > inventory.encumbrance.stowedMax ? 'exceeded' : ''}>
                {inventory.encumbrance.stowedItems}
              </span>
              <span>/</span>
              <input
                type="number"
                value={inventory.encumbrance.stowedMax}
                onChange={(e) => updateEncumbranceMax('stowedMax', e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="containers">
        <h3>Containers & Items</h3>
        {inventory.containers.map((container) => (
          <div key={container.id} className="container-box">
            <div className="container-header">
              {container.id === 'readied' || container.id === 'stowed' || container.id === 'property' ? (
                <h4>{container.name}</h4>
              ) : (
                <input
                  type="text"
                  value={container.name}
                  onChange={(e) => updateContainer(container.id, 'name', e.target.value)}
                  className="container-name"
                />
              )}
              {container.id !== 'readied' && container.id !== 'stowed' && container.id !== 'property' && (
                <button
                  type="button"
                  onClick={() => removeContainer(container.id)}
                  className="remove-container"
                  aria-label="Remove container"
                >
                  ×
                </button>
              )}
            </div>
            
            {container.id !== 'readied' && container.id !== 'stowed' && (
              <input
                type="text"
                value={container.description}
                onChange={(e) => updateContainer(container.id, 'description', e.target.value)}
                className="container-description"
                placeholder="Container description..."
              />
            )}

            <div className="inventory-items-list">
              {container.items.map((item) => (
                <div key={item.id} className="item-entry">
                  <div className="item-header">
                    <div className="item-main-info">
                      <div className="item-name-type">
                        <span className="item-name">{item.name || 'Unnamed Item'}</span>
                        {item.type && (
                          <span className={`item-type-badge ${item.type}`}>
                            {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                          </span>
                        )}
                      </div>
                      <div className="item-stats">
                        <span className="item-quantity">×{item.quantity}</span>
                        {item.encumbrance > 0 && (
                          <span className="item-encumbrance">
                            {item.encumbrance * item.quantity} enc
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="item-actions">
                      {(container.id === 'readied' || container.id === 'stowed') && (
                        <button
                          type="button"
                          onClick={() => moveItem(
                            item.id, 
                            container.id, 
                            container.id === 'readied' ? 'stowed' : 'readied'
                          )}
                          className="move-item"
                          title={`Move to ${container.id === 'readied' ? 'Stowed' : 'Readied'}`}
                        >
                          {container.id === 'readied' ? '📦' : '⚡'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => removeItem(container.id, item.id)}
                        className="remove-item"
                        aria-label="Remove item"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                  
                  {/* Additional item details */}
                  {(item.damage || item.shock || item.armorClass || item.value || item.notes) && (
                    <div className="item-details">
                      {item.damage && (
                        <span className="item-detail">Damage: {item.damage}</span>
                      )}
                      {item.shock && (item.shock.damage || item.shock.ac) && (
                        <span className="item-detail">
                          Shock: {item.shock.damage || '0'}/{item.shock.ac || '15'}
                        </span>
                      )}
                      {item.armorClass && (
                        <span className="item-detail">
                          AC: {item.armorClass.toString().startsWith('+') ? item.armorClass : `+${item.armorClass}`}
                        </span>
                      )}
                      {item.value && (
                        <span className="item-detail">Value: {item.value} SP</span>
                      )}
                      {item.notes && (
                        <span className="item-notes">{item.notes}</span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <button
              type="button"
              onClick={() => addItem(container.id)}
              className="add-item"
            >
              + Add Item
            </button>
          </div>
        ))}
        
        <button
          type="button"
          onClick={addContainer}
          className="add-container"
        >
          Add Container
        </button>
      </section>

      <ItemModal
        isOpen={isItemModalOpen}
        onClose={() => setIsItemModalOpen(false)}
        onAccept={handleItemAdd}
        defaultContainer={defaultContainer}
      />
    </div>
  );
};

export default InventorySection;
